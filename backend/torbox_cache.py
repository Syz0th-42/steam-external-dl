"""
Steam External DL - TorBox Instant Cache Checker (Python stdlib only)

Provides:
- extract_btih(magnet_or_hash) -> Optional[str]:
    Extracts a 40-character lowercase hex BitTorrent info hash (BTIH) from
    either a raw hash (40-char hex or 32-char base32) or a magnet:? URI.
- check_torbox_cached(hashes, api_key) -> Dict[str, bool]:
    Batches requests (100 hashes/request) to TorBox's checkcached endpoint
    with a 45-minute thread-safe in-memory TTL cache and graceful error handling.
"""

from __future__ import annotations

import base64
import json
import logging
import re
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Dict, Iterable, List, Optional, Tuple

logger = logging.getLogger("steam-external-dl.torbox_cache")

TORBOX_CHECKCACHED_URL = "https://api.torbox.app/v1/api/torrents/checkcached?format=object"
USER_AGENT = "steam-external-dl/1.0 (Millennium Plugin)"
BATCH_SIZE = 100
CACHE_TTL_SECONDS = 45 * 60  # 45 minutes
REQUEST_TIMEOUT_SECONDS = 12.0

_HEX_HASH_RE = re.compile(r"^[0-9a-fA-F]{40}$")
_BASE32_HASH_RE = re.compile(r"^[A-Za-z2-7]{32}$")
_MAGNET_BTIH_RE = re.compile(r"urn:btih:([0-9a-fA-F]{40}|[A-Za-z2-7]{32})", re.IGNORECASE)

# Thread-safe in-memory cache: (api_key_hash, info_hash) -> (is_cached: bool, expires_at: float)
_cache_lock = threading.Lock()
_cache_store: Dict[Tuple[str, str], Tuple[bool, float]] = {}


def extract_btih(magnet_or_hash: str) -> Optional[str]:
    """
    Extract a 40-character lowercase hex info hash from either a raw hash
    (40-char hex or 32-char base32) or a `magnet:?xt=urn:btih:...` URI.
    Returns None if no valid BTIH can be extracted.
    """
    if not magnet_or_hash or not isinstance(magnet_or_hash, str):
        return None

    raw = magnet_or_hash.strip()
    if not raw:
        return None

    # 1. Raw 40-character hex hash
    if _HEX_HASH_RE.match(raw):
        return raw.lower()

    # 2. Raw 32-character base32 BTIH -> decode to 40-char lowercase hex
    if _BASE32_HASH_RE.match(raw):
        try:
            decoded = base64.b32decode(raw.upper())
            if len(decoded) == 20:
                return decoded.hex().lower()
        except Exception:
            return None

    # 3. Magnet URI (try both raw and URL-decoded)
    candidate = raw
    if "%" in candidate:
        try:
            candidate = urllib.parse.unquote(candidate)
        except Exception:
            pass

    match = _MAGNET_BTIH_RE.search(candidate)
    if not match:
        return None

    token = match.group(1).strip()
    if _HEX_HASH_RE.match(token):
        return token.lower()
    if _BASE32_HASH_RE.match(token):
        try:
            decoded = base64.b32decode(token.upper())
            if len(decoded) == 20:
                return decoded.hex().lower()
        except Exception:
            return None

    return None


def _prune_expired_locked(now: float) -> None:
    if len(_cache_store) < 512:
        return
    expired = [k for k, (_, exp) in _cache_store.items() if exp <= now]
    for k in expired:
        _cache_store.pop(k, None)


def clear_cache() -> None:
    """Clear the in-memory TorBox cache table (useful for testing)."""
    with _cache_lock:
        _cache_store.clear()


def _query_torbox_batch(batch: List[str], api_key: str) -> Optional[Dict[str, bool]]:
    """
    POST a single batch (<= 100 hashes) to TorBox checkcached endpoint.
    Returns a {hash: bool} map on success, or None on network/API failure.
    """
    payload = json.dumps({"hashes": batch}).encode("utf-8")
    req = urllib.request.Request(
        TORBOX_CHECKCACHED_URL,
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": USER_AGENT,
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=REQUEST_TIMEOUT_SECONDS) as resp:
            status = getattr(resp, "status", 200)
            raw_body = resp.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as exc:
        logger.warning("TorBox checkcached HTTP %s for batch of %d hash(es)", exc.code, len(batch))
        return None
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        logger.warning("TorBox checkcached network error: %s", exc)
        return None
    except Exception as exc:
        logger.warning("TorBox checkcached unexpected error: %s", exc)
        return None

    if status >= 400:
        logger.warning("TorBox checkcached returned HTTP %s", status)
        return None

    try:
        parsed = json.loads(raw_body)
    except ValueError:
        logger.warning("TorBox checkcached returned invalid JSON")
        return None

    if not isinstance(parsed, dict) or parsed.get("success") is False:
        logger.warning(
            "TorBox checkcached unsuccessful response: %s",
            parsed.get("detail") if isinstance(parsed, dict) else "invalid payload",
        )
        return None

    data: Any = parsed.get("data")
    batch_result: Dict[str, bool] = {h: False for h in batch}

    if isinstance(data, dict):
        # format=object returns { "<hash>": { name, size, hash, ... } | null | false }
        for k, v in data.items():
            norm_k = str(k or "").strip().lower()
            if norm_k in batch_result:
                batch_result[norm_k] = bool(v)
    elif isinstance(data, list):
        # Defensive support if TorBox ever returns a list of cached objects/hashes
        for entry in data:
            if isinstance(entry, dict) and entry.get("hash"):
                norm_k = str(entry["hash"]).strip().lower()
                if norm_k in batch_result:
                    batch_result[norm_k] = True
            elif isinstance(entry, str):
                norm_k = entry.strip().lower()
                if norm_k in batch_result:
                    batch_result[norm_k] = True
    # Note: TorBox returns data=null / data=false when none of the hashes are cached -> all False.

    return batch_result


def check_torbox_cached(
    hashes: Iterable[str],
    api_key: str,
    ttl_seconds: int = CACHE_TTL_SECONDS,
) -> Dict[str, bool]:
    """
    Check whether each BitTorrent info hash is instantly cached on TorBox.
    - Accepts raw 40-char hex hashes, 32-char base32 hashes, or magnet:? URIs.
    - Returns `{lowercase_40_hex_hash: True|False}`.
    - Silently returns `{}` if api_key is empty/missing or on network/API errors.
    - Caches results in memory for `ttl_seconds` (default 45 minutes).
    """
    clean_key = str(api_key or "").strip()
    if not clean_key:
        return {}

    unique_hashes: List[str] = []
    seen = set()
    for raw_item in hashes or []:
        h = extract_btih(str(raw_item))
        if h and h not in seen:
            seen.add(h)
            unique_hashes.append(h)

    if not unique_hashes:
        return {}

    # Scope memory cache by last 8 chars of key (prevents stale entries if user changes API key)
    key_tag = clean_key[-8:]
    now = time.time()
    result: Dict[str, bool] = {}
    to_fetch: List[str] = []

    with _cache_lock:
        _prune_expired_locked(now)
        for h in unique_hashes:
            cached_entry = _cache_store.get((key_tag, h))
            if cached_entry is not None and cached_entry[1] > now:
                result[h] = cached_entry[0]
            else:
                to_fetch.append(h)

    if not to_fetch:
        return result

    for start in range(0, len(to_fetch), BATCH_SIZE):
        batch = to_fetch[start : start + BATCH_SIZE]
        batch_res = _query_torbox_batch(batch, clean_key)
        if batch_res is None:
            # Graceful failure: do not crash plugin; return whatever succeeded (or {})
            return result

        expires_at = time.time() + max(60, int(ttl_seconds))
        with _cache_lock:
            for h, is_cached in batch_res.items():
                _cache_store[(key_tag, h)] = (is_cached, expires_at)
                result[h] = is_cached

    return result
