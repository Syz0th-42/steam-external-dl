"""
Steam External DL - Free Download Manager (FDM) File Progress Tracker
Monitors active `.fdmdownload` partial files and completed target files on disk
in a background daemon thread, exposing thread-safe JSON-serializable snapshots.
"""

from __future__ import annotations

import hashlib
import logging
import os
import threading
import time
import urllib.error
import urllib.request
from typing import Any, Dict, List, Optional, Sequence

try:
    import requests  # type: ignore
except ImportError:
    requests = None  # type: ignore

logger = logging.getLogger("steam-external-dl")

DEFAULT_USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/131.0.0.0 Safari/537.36"
)
HEAD_TIMEOUT_SECONDS = 8
POLL_INTERVAL_SECONDS = 1.0


def _probe_content_length(url: str, timeout: int = HEAD_TIMEOUT_SECONDS) -> int:
    """Issue an HTTP HEAD request to fetch Content-Length (returns 0 on failure)."""
    cleaned = str(url or "").strip()
    if not cleaned:
        return 0
    lowered = cleaned.lower()
    if not (lowered.startswith("http://") or lowered.startswith("https://")):
        return 0

    headers = {
        "User-Agent": DEFAULT_USER_AGENT,
        "Accept": "*/*",
    }

    if requests is not None:
        try:
            resp = requests.head(
                cleaned,
                headers=headers,
                allow_redirects=True,
                timeout=timeout,
            )
            try:
                raw_len = resp.headers.get("Content-Length") or resp.headers.get("content-length")
                if raw_len:
                    parsed = int(str(raw_len).strip())
                    return parsed if parsed > 0 else 0
            finally:
                resp.close()
        except Exception as exc:
            logger.debug("HEAD Content-Length lookup failed for '%s': %s", cleaned, exc)
        return 0

    req = urllib.request.Request(cleaned, headers=headers, method="HEAD")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw_len = resp.headers.get("Content-Length") or resp.headers.get("content-length")
            if raw_len:
                parsed = int(str(raw_len).strip())
                return parsed if parsed > 0 else 0
    except (urllib.error.URLError, OSError, ValueError) as exc:
        logger.debug("urllib HEAD Content-Length lookup failed for '%s': %s", cleaned, exc)

    return 0


class FDMDownloadTracker:
    """Thread-safe tracker for Free Download Manager downloads on disk."""

    def __init__(
        self,
        poll_interval: float = POLL_INTERVAL_SECONDS,
        watch_dirs: Optional[Sequence[str]] = None,
    ) -> None:
        self._lock = threading.RLock()
        self.active_downloads: Dict[str, Dict[str, Any]] = {}
        self.watch_dirs: List[str] = []
        if watch_dirs:
            self.set_watch_dirs(watch_dirs)
        self._poll_interval = max(0.25, float(poll_interval))
        self._stop_event = threading.Event()
        self._thread = threading.Thread(
            target=self._poll_loop,
            name="FDMDownloadTracker",
            daemon=True,
        )
        self._thread.start()

    def set_watch_dirs(self, dirs: Sequence[str]) -> None:
        """Configure directories to scan for active .fdmdownload partial files."""
        normalized: List[str] = []
        seen: set[str] = set()
        for raw in dirs:
            cleaned = str(raw or "").strip()
            if not cleaned:
                continue
            resolved = os.path.normpath(os.path.expandvars(os.path.expanduser(cleaned)))
            key = os.path.normcase(resolved)
            if key not in seen:
                seen.add(key)
                normalized.append(resolved)
        with self._lock:
            self.watch_dirs = normalized

    def register_download(
        self,
        dl_id: str,
        name: str,
        file_path: str,
        total_bytes: int = 0,
        url: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Register a new FDM download to monitor on disk."""
        clean_id = str(dl_id or "").strip()
        clean_path = os.path.normpath(str(file_path or "").strip())
        clean_name = str(name or "").strip() or os.path.basename(clean_path) or clean_id
        resolved_total = max(0, int(total_bytes or 0))

        if resolved_total == 0 and url:
            resolved_total = _probe_content_length(url, timeout=HEAD_TIMEOUT_SECONDS)

        now = time.time()
        temp_path = f"{clean_path}.fdmdownload"
        initial_downloaded = 0
        initial_status = "queued"
        initial_progress = 0.0

        try:
            if clean_path and os.path.isfile(clean_path):
                initial_downloaded = os.path.getsize(clean_path)
                if resolved_total == 0 and initial_downloaded > 0:
                    resolved_total = initial_downloaded
                initial_status = "completed"
                initial_progress = 100.0
            elif temp_path and os.path.isfile(temp_path):
                initial_downloaded = os.path.getsize(temp_path)
                initial_status = "downloading"
                if resolved_total > 0:
                    initial_progress = min(99.9, round((initial_downloaded / resolved_total) * 100.0, 2))
        except OSError:
            pass

        entry: Dict[str, Any] = {
            "dl_id": clean_id,
            "name": clean_name,
            "file_path": clean_path,
            "url": str(url or ""),
            "total_bytes": resolved_total,
            "downloaded_bytes": initial_downloaded,
            "progress": initial_progress,
            "speed_bps": 0.0,
            "status": initial_status,
            "started_at": now,
            "updated_at": now,
            # Internal tracking fields (stripped from get_snapshot)
            "_temp_path": temp_path,
            "_last_bytes": initial_downloaded,
            "_last_ts": now,
        }

        with self._lock:
            self.active_downloads[clean_id] = entry

        logger.info(
            "Registered FDM download '%s' (id=%s, path=%s, total_bytes=%d)",
            clean_name,
            clean_id,
            clean_path,
            resolved_total,
        )
        return self._strip_internal(entry)

    def remove_download(self, dl_id: str) -> bool:
        """Remove a tracked download by ID."""
        with self._lock:
            return self.active_downloads.pop(str(dl_id or "").strip(), None) is not None

    def clear_completed(self) -> int:
        """Remove all completed entries from the tracker."""
        with self._lock:
            to_remove = [
                k for k, v in self.active_downloads.items() if v.get("status") == "completed"
            ]
            for k in to_remove:
                self.active_downloads.pop(k, None)
            return len(to_remove)

    def stop(self) -> None:
        """Signal the background polling thread to exit."""
        self._stop_event.set()

    def _scan_watch_dirs(self, now: float) -> None:
        """Discover active *.fdmdownload files in watched directories (and 1 level of subfolders)."""
        with self._lock:
            dirs_to_scan = list(self.watch_dirs)

        for root_dir in dirs_to_scan:
            if not root_dir or not os.path.isdir(root_dir):
                continue
            scan_targets = [root_dir]
            try:
                with os.scandir(root_dir) as it:
                    for entry in it:
                        if entry.is_dir(follow_symlinks=False):
                            scan_targets.append(entry.path)
            except OSError:
                continue

            for folder in scan_targets:
                try:
                    with os.scandir(folder) as it:
                        for entry in it:
                            if not entry.is_file(follow_symlinks=False):
                                continue
                            if not entry.name.lower().endswith(".fdmdownload"):
                                continue
                            target_name = entry.name[:-12]
                            if not target_name:
                                continue
                            target_path = os.path.normpath(os.path.join(folder, target_name))
                            auto_id = "fdm_" + hashlib.sha1(
                                os.path.normcase(target_path).encode("utf-8", errors="ignore")
                            ).hexdigest()[:12]
                            with self._lock:
                                already = auto_id in self.active_downloads or any(
                                    os.path.normcase(str(v.get("file_path") or "")) == os.path.normcase(target_path)
                                    for v in self.active_downloads.values()
                                )
                                if not already:
                                    size = entry.stat().st_size
                                    self.active_downloads[auto_id] = {
                                        "dl_id": auto_id,
                                        "name": target_name,
                                        "file_path": target_path,
                                        "url": "",
                                        "total_bytes": 0,
                                        "downloaded_bytes": size,
                                        "progress": 0.0,
                                        "speed_bps": 0.0,
                                        "status": "downloading",
                                        "started_at": now,
                                        "updated_at": now,
                                        "_temp_path": entry.path,
                                        "_last_bytes": size,
                                        "_last_ts": now,
                                    }
                except OSError:
                    continue

    def _poll_once(self) -> None:
        now = time.time()
        self._scan_watch_dirs(now)
        with self._lock:
            for entry in self.active_downloads.values():
                if entry.get("status") == "completed":
                    continue

                file_path = str(entry.get("file_path") or "")
                temp_path = str(entry.get("_temp_path") or f"{file_path}.fdmdownload")

                try:
                    if file_path and os.path.isfile(file_path):
                        final_size = os.path.getsize(file_path)
                        entry["downloaded_bytes"] = final_size
                        if int(entry.get("total_bytes") or 0) <= 0 and final_size > 0:
                            entry["total_bytes"] = final_size
                        entry["progress"] = 100.0
                        entry["speed_bps"] = 0.0
                        entry["status"] = "completed"
                        entry["updated_at"] = now
                        entry["_last_bytes"] = final_size
                        entry["_last_ts"] = now
                    elif temp_path and os.path.isfile(temp_path):
                        current_size = os.path.getsize(temp_path)
                        prev_bytes = int(entry.get("_last_bytes") or 0)
                        prev_ts = float(entry.get("_last_ts") or now)
                        dt = max(now - prev_ts, 0.001)
                        delta = max(0, current_size - prev_bytes)
                        speed_bps = round(delta / dt, 2)

                        total_bytes = int(entry.get("total_bytes") or 0)
                        if total_bytes > 0:
                            progress = min(99.9, round((current_size / total_bytes) * 100.0, 2))
                        else:
                            progress = 0.0

                        entry["downloaded_bytes"] = current_size
                        entry["speed_bps"] = speed_bps
                        entry["progress"] = progress
                        entry["status"] = "downloading"
                        entry["updated_at"] = now
                        entry["_last_bytes"] = current_size
                        entry["_last_ts"] = now
                    else:
                        # Neither partial nor final file exists yet (or waiting on FDM dialog)
                        entry["speed_bps"] = 0.0
                        entry["_last_ts"] = now
                except OSError as exc:
                    logger.debug("FDM poll error for '%s': %s", file_path, exc)

    def _poll_loop(self) -> None:
        while not self._stop_event.wait(self._poll_interval):
            try:
                self._poll_once()
            except Exception as exc:
                logger.warning("Unexpected error in FDMDownloadTracker poll loop: %s", exc)

    @staticmethod
    def _strip_internal(entry: Dict[str, Any]) -> Dict[str, Any]:
        return {k: v for k, v in entry.items() if not k.startswith("_")}

    def get_snapshot(self) -> List[Dict[str, Any]]:
        """Return a JSON-serializable list of tracked downloads (excluding internal keys)."""
        with self._lock:
            items = [self._strip_internal(entry) for entry in self.active_downloads.values()]
        # Sort active downloads first, then newest started_at first
        items.sort(
            key=lambda item: (
                0 if item.get("status") == "downloading" else (1 if item.get("status") == "queued" else 2),
                -float(item.get("started_at") or 0.0),
            )
        )
        return items
