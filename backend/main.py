"""
Steam External DL - Millennium Python Backend
Handles configuration persistence, multi-download-manager auto-detection
(FDM, IDM, JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet,
aria2c, qBittorrent, or custom executables), native Windows file pickers,
Hydra-format JSON download source management, fuzzy game title matching,
and direct download handoff.
"""

from __future__ import annotations

import difflib
import hashlib
import json
import logging
import os
import re
import shlex
import shutil
import subprocess
import sys
import threading
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from logging.handlers import RotatingFileHandler
from typing import Any, Callable, Dict, List, Optional, Tuple, Union

_BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
if _BACKEND_DIR not in sys.path:
    sys.path.insert(0, _BACKEND_DIR)

try:
    from backend.fdm_tracker import FDMDownloadTracker  # type: ignore
    from backend.aria2_manager import Aria2Manager  # type: ignore
    from backend.torbox_cache import (  # type: ignore
        check_torbox_cached,
        extract_btih,
    )
except ImportError:
    from fdm_tracker import FDMDownloadTracker  # type: ignore
    from aria2_manager import Aria2Manager  # type: ignore
    from torbox_cache import (  # type: ignore
        check_torbox_cached,
        extract_btih,
    )

try:
    import requests  # type: ignore
except ImportError:
    requests = None  # type: ignore

try:
    import Millennium  # type: ignore
except ImportError:
    class _MillenniumStub:
        """Fallback stub when backend/main.py is imported outside Millennium."""

        @staticmethod
        def ready() -> None:
            pass

    Millennium = _MillenniumStub()  # type: ignore

if sys.platform == "win32":
    try:
        import winreg
    except ImportError:
        winreg = None  # type: ignore
else:
    winreg = None  # type: ignore


# ---------------------------------------------------------------------------
# Constants & Paths
# ---------------------------------------------------------------------------

PLUGIN_NAME = "steam-external-dl"
PLUGIN_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG_PATH = os.path.join(PLUGIN_DIR, "config.json")
SOURCES_DIR = os.path.join(PLUGIN_DIR, "sources")
LOG_PATH = os.path.join(PLUGIN_DIR, "steam-external-dl.log")

VALID_THEMES = ("auto", "vanilla", "spacetheme")
ALLOWED_URI_SCHEMES = ("http://", "https://", "ftp://", "magnet:", "ed2k:")
REMOTE_TIMEOUT_SECONDS = 15
REMOTE_USER_AGENT = "steam-external-dl/1.0 (Millennium Plugin)"
BROWSER_USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/131.0.0.0 Safari/537.36"
)

# Known Windows Download Managers for automatic discovery
KNOWN_DOWNLOAD_MANAGERS: Tuple[Dict[str, Any], ...] = (
    {
        "id": "fdm",
        "name": "Free Download Manager (FDM)",
        "exe_names": ("fdm.exe",),
        "which_names": ("fdm", "fdm.exe"),
        "args_template": "{url}",
        "paths": (
            r"C:\Program Files\Softdeluxe\Free Download Manager\fdm.exe",
            r"C:\Program Files (x86)\Softdeluxe\Free Download Manager\fdm.exe",
            r"%LOCALAPPDATA%\Softdeluxe\Free Download Manager\fdm.exe",
        ),
        "registry_app_paths": ("fdm.exe",),
        "uninstall_keywords": ("free download manager",),
    },
    {
        "id": "idm",
        "name": "Internet Download Manager (IDM)",
        "exe_names": ("IDMan.exe",),
        "which_names": ("IDMan", "IDMan.exe"),
        "args_template": "/d {url} /n",
        "paths": (
            r"C:\Program Files (x86)\Internet Download Manager\IDMan.exe",
            r"C:\Program Files\Internet Download Manager\IDMan.exe",
            r"%LOCALAPPDATA%\Internet Download Manager\IDMan.exe",
        ),
        "registry_app_paths": ("IDMan.exe",),
        "uninstall_keywords": ("internet download manager",),
    },
    {
        "id": "jdownloader",
        "name": "JDownloader 2",
        "exe_names": ("JDownloader2.exe",),
        "which_names": ("JDownloader2", "JDownloader2.exe"),
        "args_template": "{url}",
        "paths": (
            r"%LOCALAPPDATA%\JDownloader 2.0\JDownloader2.exe",
            r"%LOCALAPPDATA%\JDownloader 2\JDownloader2.exe",
            r"C:\Program Files\JDownloader\JDownloader2.exe",
            r"C:\Program Files (x86)\JDownloader\JDownloader2.exe",
            r"C:\JDownloader\JDownloader2.exe",
        ),
        "registry_app_paths": ("JDownloader2.exe",),
        "uninstall_keywords": ("jdownloader",),
    },
    {
        "id": "abdm",
        "name": "AB Download Manager",
        "exe_names": ("ABDownloadManager.exe",),
        "which_names": ("ABDownloadManager", "ABDownloadManager.exe"),
        "args_template": "{url}",
        "paths": (
            r"%LOCALAPPDATA%\ABDownloadManager\ABDownloadManager.exe",
            r"C:\Program Files\ABDownloadManager\ABDownloadManager.exe",
            r"C:\Program Files (x86)\ABDownloadManager\ABDownloadManager.exe",
        ),
        "registry_app_paths": ("ABDownloadManager.exe",),
        "uninstall_keywords": ("ab download manager",),
    },
    {
        "id": "motrix",
        "name": "Motrix",
        "exe_names": ("Motrix.exe",),
        "which_names": ("Motrix", "Motrix.exe"),
        "args_template": "{url}",
        "paths": (
            r"%LOCALAPPDATA%\Programs\Motrix\Motrix.exe",
            r"C:\Program Files\Motrix\Motrix.exe",
            r"C:\Program Files (x86)\Motrix\Motrix.exe",
        ),
        "registry_app_paths": ("Motrix.exe",),
        "uninstall_keywords": ("motrix",),
    },
    {
        "id": "neatdm",
        "name": "Neat Download Manager",
        "exe_names": ("NeatDM.exe",),
        "which_names": ("NeatDM", "NeatDM.exe"),
        "args_template": "{url}",
        "paths": (
            r"C:\Program Files (x86)\Neat Download Manager\NeatDM.exe",
            r"C:\Program Files\Neat Download Manager\NeatDM.exe",
        ),
        "registry_app_paths": ("NeatDM.exe",),
        "uninstall_keywords": ("neat download manager",),
    },
    {
        "id": "xdm",
        "name": "Xtreme Download Manager (XDM)",
        "exe_names": ("xdm-app.exe", "XDM.exe"),
        "which_names": ("xdm-app", "xdm-app.exe", "XDM.exe"),
        "args_template": "{url}",
        "paths": (
            r"C:\Program Files (x86)\XDM\xdm-app.exe",
            r"C:\Program Files\XDM\xdm-app.exe",
            r"%LOCALAPPDATA%\Programs\XDM\xdm-app.exe",
        ),
        "registry_app_paths": ("xdm-app.exe", "XDM.exe"),
        "uninstall_keywords": ("xtreme download manager",),
    },
    {
        "id": "eagleget",
        "name": "EagleGet",
        "exe_names": ("EagleGet.exe",),
        "which_names": ("EagleGet", "EagleGet.exe"),
        "args_template": "{url}",
        "paths": (
            r"C:\Program Files (x86)\EagleGet\EagleGet.exe",
            r"C:\Program Files\EagleGet\EagleGet.exe",
        ),
        "registry_app_paths": ("EagleGet.exe",),
        "uninstall_keywords": ("eagleget",),
    },
    {
        "id": "qbittorrent",
        "name": "qBittorrent",
        "exe_names": ("qbittorrent.exe",),
        "which_names": ("qbittorrent", "qbittorrent.exe"),
        "args_template": "{url}",
        "paths": (
            r"C:\Program Files\qBittorrent\qbittorrent.exe",
            r"C:\Program Files (x86)\qBittorrent\qbittorrent.exe",
            r"%LOCALAPPDATA%\Programs\qBittorrent\qbittorrent.exe",
        ),
        "registry_app_paths": ("qbittorrent.exe",),
        "uninstall_keywords": ("qbittorrent",),
    },
    {
        "id": "aria2c",
        "name": "aria2 (aria2c)",
        "exe_names": ("aria2c.exe",),
        "which_names": ("aria2c", "aria2c.exe"),
        "args_template": "{url}",
        "paths": (
            r"C:\Program Files\aria2\aria2c.exe",
            r"%USERPROFILE%\scoop\shims\aria2c.exe",
        ),
        "registry_app_paths": (),
        "uninstall_keywords": (),
    },
)

# Edition/noise tokens stripped during title normalization
_EDITION_PATTERNS = (
    r"\bgame\s+of\s+the\s+year(?:\s+edition)?\b",
    r"\bgoty(?:\s+edition)?\b",
    r"\bdefinitive(?:\s+edition)?\b",
    r"\bultimate(?:\s+edition)?\b",
    r"\bcomplete(?:\s+edition)?\b",
    r"\bcollector'?s(?:\s+edition)?\b",
    r"\bdigital\s+deluxe(?:\s+edition)?\b",
    r"\bdeluxe(?:\s+edition)?\b",
    r"\bspecial(?:\s+edition)?\b",
    r"\bstandard(?:\s+edition)?\b",
    r"\banniversary(?:\s+edition)?\b",
    r"\benhanced(?:\s+edition)?\b",
    r"\bgold(?:\s+edition)?\b",
    r"\bsilver(?:\s+edition)?\b",
    r"\bplatinum(?:\s+edition)?\b",
    r"\bdirector'?s\s+cut\b",
    r"\bremastered\b",
    r"\bremake\b",
    r"\bhd\s+collection\b",
    r"\bextended\s+cut\b",
    r"\bexpanded(?:\s+edition)?\b",
    r"\broyale\s+edition\b",
    r"\bday\s+one(?:\s+edition)?\b",
    r"\bpre[\s-]*order(?:\s+edition)?\b",
    r"\bpc\s+edition\b",
    r"\bsteam\s+edition\b",
    r"\bfull\s+unlocked\b",
    r"\bportable\b",
    r"\brepack\b",
    r"\bincl\.?\s*(?:all\s*)?dlcs?\b",
    r"\bwith\s+all\s+dlcs?\b",
    r"\ball\s+dlcs?\b",
    r"\bmulti\d+\b",
    r"\bbuild\s*\d+\b",
    r"\bv?\d+\.\d+(?:\.\d+)*(?:[a-z0-9._-]*)?\b",
)
_EDITION_REGEX = re.compile("|".join(_EDITION_PATTERNS), re.IGNORECASE)
_BRACKET_TAG_REGEX = re.compile(r"\[[^\]]*\]|\([^)]*\)|\{[^}]*\}")
_TRADEMARK_REGEX = re.compile(r"[™®©℠]")
_NON_ALNUM_REGEX = re.compile(r"[^a-z0-9\s]+")
_WHITESPACE_REGEX = re.compile(r"\s+")

_ROMAN_MAP = {
    "ii": "2",
    "iii": "3",
    "iv": "4",
    "vi": "6",
    "vii": "7",
    "viii": "8",
    "ix": "9",
    "xi": "11",
    "xii": "12",
    "xiii": "13",
    "xiv": "14",
    "xv": "15",
    "xvi": "16",
}


# ---------------------------------------------------------------------------
# Logging Setup
# ---------------------------------------------------------------------------

def _setup_logger() -> logging.Logger:
    logger = logging.getLogger(PLUGIN_NAME)
    if logger.handlers:
        return logger

    logger.setLevel(logging.INFO)
    formatter = logging.Formatter(
        "[%(asctime)s] [steam-external-dl] [%(levelname)s] %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S",
    )

    stream_handler = logging.StreamHandler(sys.stdout)
    stream_handler.setFormatter(formatter)
    logger.addHandler(stream_handler)

    try:
        file_handler = RotatingFileHandler(
            LOG_PATH,
            maxBytes=1_048_576,
            backupCount=2,
            encoding="utf-8",
        )
        file_handler.setFormatter(formatter)
        logger.addHandler(file_handler)
    except OSError as exc:
        logger.warning("Could not initialize log file at %s: %s", LOG_PATH, exc)

    logger.propagate = False
    return logger


logger = _setup_logger()


# ---------------------------------------------------------------------------
# Utility Helpers
# ---------------------------------------------------------------------------

def _utc_now_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _is_remote_url(path_or_url: str) -> bool:
    lowered = path_or_url.strip().lower()
    return lowered.startswith("http://") or lowered.startswith("https://")


def _canonical_source_key(path_or_url: str) -> str:
    cleaned = path_or_url.strip()
    if _is_remote_url(cleaned):
        return cleaned.rstrip("/")
    resolved = _resolve_local_path(cleaned)
    return os.path.normcase(os.path.abspath(resolved))


def _resolve_local_path(raw_path: str) -> str:
    cleaned = raw_path.strip().strip('"').strip("'")
    expanded = os.path.expandvars(os.path.expanduser(cleaned))
    if os.path.isabs(expanded):
        return os.path.normpath(expanded)

    in_plugin = os.path.normpath(os.path.join(PLUGIN_DIR, expanded))
    if os.path.isfile(in_plugin):
        return in_plugin

    in_sources = os.path.normpath(os.path.join(SOURCES_DIR, expanded))
    if os.path.isfile(in_sources):
        return in_sources

    return in_plugin


def _generate_source_id(path_or_url: str) -> str:
    key = _canonical_source_key(path_or_url)
    digest = hashlib.sha1(key.encode("utf-8", errors="ignore")).hexdigest()[:12]
    return f"src_{digest}"


def _json_response(payload: Dict[str, Any]) -> str:
    return json.dumps(payload, ensure_ascii=False)


def _to_bool(val: Any) -> bool:
    if isinstance(val, bool):
        return val
    if isinstance(val, str):
        return val.strip().lower() in ("1", "true", "yes", "on")
    return bool(val)


def _infer_manager_metadata(exe_path: str) -> Tuple[str, str, str]:
    """Given an executable path, infer (manager_id, display_name, args_template)."""
    base = os.path.basename(exe_path).lower()
    for spec in KNOWN_DOWNLOAD_MANAGERS:
        if any(base == name.lower() for name in spec["exe_names"]):
            return spec["id"], spec["name"], spec["args_template"]

    stem = os.path.splitext(os.path.basename(exe_path))[0] or "Custom Download Manager"
    return "custom", stem, "{url}"


# ---------------------------------------------------------------------------
# Title Normalization & Fuzzy Matching
# ---------------------------------------------------------------------------

def normalize_title(raw: str) -> str:
    """Normalize a game or release title for resilient cross-source matching."""
    if not raw:
        return ""

    text = unicodedata.normalize("NFKD", str(raw))
    text = "".join(ch for ch in text if not unicodedata.combining(ch))

    text = _TRADEMARK_REGEX.sub(" ", text)
    text = _BRACKET_TAG_REGEX.sub(" ", text)
    text = text.lower()

    text = text.replace("&", " and ")
    text = re.sub(r"[_/|\\:+–—-]+", " ", text)
    text = _EDITION_REGEX.sub(" ", text)
    text = _NON_ALNUM_REGEX.sub(" ", text)
    text = _WHITESPACE_REGEX.sub(" ", text).strip()

    if not text:
        return ""

    tokens = text.split(" ")
    normalized_tokens: List[str] = []
    for idx, tok in enumerate(tokens):
        if tok in _ROMAN_MAP:
            normalized_tokens.append(_ROMAN_MAP[tok])
        elif tok == "v" and idx == len(tokens) - 1 and len(tokens) > 1:
            normalized_tokens.append("5")
        else:
            normalized_tokens.append(tok)

    return " ".join(normalized_tokens)


def _extract_numeric_tokens(normalized: str) -> List[str]:
    return [tok for tok in normalized.split(" ") if tok.isdigit()]


def _has_sequel_conflict(norm_game: str, norm_candidate: str) -> bool:
    """Avoid matching e.g. 'Dark Souls 2' against 'Dark Souls 3'."""
    game_nums = set(_extract_numeric_tokens(norm_game))
    cand_nums = set(_extract_numeric_tokens(norm_candidate))
    if not game_nums and not cand_nums:
        return False
    game_seq = {n for n in game_nums if not (len(n) == 4 and n.startswith(("19", "20")))}
    cand_seq = {n for n in cand_nums if not (len(n) == 4 and n.startswith(("19", "20")))}
    if game_seq and cand_seq and game_seq != cand_seq:
        return True
    if not game_seq and cand_seq and len(norm_game.split(" ")) >= 2:
        return True
    if game_seq and not cand_seq:
        return True
    return False


def compute_match_score(norm_game: str, norm_candidate: str) -> float:
    """Compute a normalized relevance score in [0.0, 1.0]."""
    if not norm_game or not norm_candidate:
        return 0.0

    if norm_game == norm_candidate:
        return 1.0

    if _has_sequel_conflict(norm_game, norm_candidate):
        return 0.0

    game_tokens = norm_game.split(" ")
    cand_tokens = norm_candidate.split(" ")
    game_set = set(game_tokens)
    cand_set = set(cand_tokens)

    if norm_candidate.startswith(norm_game + " "):
        return 0.96

    if f" {norm_game} " in f" {norm_candidate} ":
        ratio = len(norm_game) / max(len(norm_candidate), 1)
        return round(0.86 + min(0.09, ratio * 0.09), 4)

    if len(cand_tokens) >= 2 and f" {norm_candidate} " in f" {norm_game} ":
        ratio = len(norm_candidate) / max(len(norm_game), 1)
        if ratio >= 0.6:
            return round(0.80 + min(0.10, ratio * 0.10), 4)

    intersection = game_set & cand_set
    if not intersection:
        return 0.0

    game_coverage = len(intersection) / len(game_set)
    jaccard = len(intersection) / len(game_set | cand_set)
    seq_ratio = difflib.SequenceMatcher(None, norm_game, norm_candidate).ratio()

    if len(game_tokens) == 1:
        if game_tokens[0] == cand_tokens[0] and len(cand_tokens) <= 3:
            return round(0.82 + 0.10 * seq_ratio, 4)
        return round(seq_ratio, 4) if seq_ratio >= 0.88 else 0.0

    if game_coverage == 1.0:
        return round(0.82 + 0.14 * max(jaccard, seq_ratio), 4)

    if game_coverage >= 0.75:
        combined = (0.50 * game_coverage) + (0.25 * jaccard) + (0.25 * seq_ratio)
        return round(combined, 4)

    return round(seq_ratio, 4) if seq_ratio >= 0.85 else 0.0


# ---------------------------------------------------------------------------
# Multi-Download-Manager Discovery (FDM, IDM, JDownloader, etc.)
# ---------------------------------------------------------------------------

def _search_registry_app_path(exe_name: str) -> str:
    if winreg is None:
        return ""
    reg_locations = (
        (winreg.HKEY_LOCAL_MACHINE, rf"SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\{exe_name}"),
        (winreg.HKEY_LOCAL_MACHINE, rf"SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\App Paths\{exe_name}"),
        (winreg.HKEY_CURRENT_USER, rf"SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\{exe_name}"),
    )
    for hive, subkey in reg_locations:
        try:
            with winreg.OpenKey(hive, subkey) as key:
                for value_name in ("", "Path"):
                    try:
                        raw_val, _ = winreg.QueryValueEx(key, value_name)
                    except FileNotFoundError:
                        continue
                    if not isinstance(raw_val, str) or not raw_val.strip():
                        continue
                    val = os.path.expandvars(raw_val.strip().strip('"'))
                    if os.path.isdir(val):
                        val = os.path.join(val, exe_name)
                    if os.path.isfile(val):
                        return os.path.normpath(val)
        except OSError:
            continue
    return ""


def _search_registry_uninstall_dirs(keywords: Tuple[str, ...], exe_names: Tuple[str, ...]) -> str:
    """Scan Windows Uninstall registry keys to find custom install locations."""
    if winreg is None or not keywords:
        return ""

    uninstall_roots = (
        (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall"),
        (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall"),
        (winreg.HKEY_CURRENT_USER, r"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall"),
    )
    lowered_keywords = tuple(k.lower() for k in keywords)

    for hive, root_path in uninstall_roots:
        try:
            with winreg.OpenKey(hive, root_path) as root_key:
                subkey_count = winreg.QueryInfoKey(root_key)[0]
                for idx in range(subkey_count):
                    try:
                        sub_name = winreg.EnumKey(root_key, idx)
                        with winreg.OpenKey(root_key, sub_name) as item_key:
                            try:
                                display_name, _ = winreg.QueryValueEx(item_key, "DisplayName")
                            except FileNotFoundError:
                                continue
                            if not isinstance(display_name, str):
                                continue
                            dn_lower = display_name.lower()
                            if not any(kw in dn_lower for kw in lowered_keywords):
                                continue

                            # Check InstallLocation and DisplayIcon
                            for field in ("InstallLocation", "DisplayIcon"):
                                try:
                                    raw_loc, _ = winreg.QueryValueEx(item_key, field)
                                except FileNotFoundError:
                                    continue
                                if not isinstance(raw_loc, str) or not raw_loc.strip():
                                    continue
                                cleaned = os.path.expandvars(
                                    raw_loc.split(",")[0].strip().strip('"')
                                )
                                if os.path.isfile(cleaned) and cleaned.lower().endswith(".exe"):
                                    base = os.path.basename(cleaned).lower()
                                    if any(base == e.lower() for e in exe_names):
                                        return os.path.normpath(cleaned)
                                    parent = os.path.dirname(cleaned)
                                    for exe_name in exe_names:
                                        candidate = os.path.join(parent, exe_name)
                                        if os.path.isfile(candidate):
                                            return os.path.normpath(candidate)
                                elif os.path.isdir(cleaned):
                                    for exe_name in exe_names:
                                        candidate = os.path.join(cleaned, exe_name)
                                        if os.path.isfile(candidate):
                                            return os.path.normpath(candidate)
                    except OSError:
                        continue
        except OSError:
            continue

    return ""


def _detect_single_manager(spec: Dict[str, Any]) -> Optional[Tuple[str, str]]:
    """Return (exe_path, discovery_source) for a manager spec if installed."""
    # 1. Standard paths
    for raw_path in spec.get("paths", ()):
        expanded = os.path.expandvars(os.path.expanduser(raw_path))
        if expanded and os.path.isfile(expanded):
            return os.path.normpath(expanded), "common_path"

    # 2. Windows Registry App Paths
    for app_exe in spec.get("registry_app_paths", ()):
        found = _search_registry_app_path(app_exe)
        if found:
            return found, "registry_app_paths"

    # 3. Windows Registry Uninstall keys (catches custom D:\, E:\ install drives!)
    found_uninstall = _search_registry_uninstall_dirs(
        tuple(spec.get("uninstall_keywords", ())),
        tuple(spec.get("exe_names", ())),
    )
    if found_uninstall:
        return found_uninstall, "registry_uninstall"

    # 4. PATH lookup
    for bin_name in spec.get("which_names", ()):
        found_which = shutil.which(bin_name)
        if found_which and os.path.isfile(found_which):
            return os.path.normpath(found_which), "system_path"

    return None


def search_installed_download_managers() -> List[Dict[str, Any]]:
    """Scan the system for installed Windows download managers."""
    found_list: List[Dict[str, Any]] = []
    seen_paths: set[str] = set()

    for spec in KNOWN_DOWNLOAD_MANAGERS:
        hit = _detect_single_manager(spec)
        if hit:
            exe_path, source = hit
            norm_key = os.path.normcase(exe_path)
            if norm_key in seen_paths:
                continue
            seen_paths.add(norm_key)
            found_list.append({
                "id": spec["id"],
                "name": spec["name"],
                "exe_path": exe_path,
                "args_template": spec["args_template"],
                "found": True,
                "source": source,
            })

    logger.info("Download manager scan found %d installed manager(s).", len(found_list))
    return found_list


def detect_fdm_executable() -> str:
    """Locate fdm.exe on Windows via standard folders, Registry, and PATH."""
    fdm_spec = KNOWN_DOWNLOAD_MANAGERS[0]
    hit = _detect_single_manager(fdm_spec)
    if hit:
        logger.info("Detected FDM executable (%s): %s", hit[1], hit[0])
        return hit[0]
    logger.warning("Free Download Manager (fdm.exe) was not auto-detected.")
    return ""


# ---------------------------------------------------------------------------
# Native Windows File Pickers (PowerShell WinForms + tkinter fallback)
# ---------------------------------------------------------------------------

def _open_windows_file_dialog(
    title: str,
    file_filter: str,
    initial_dir: str = "",
    multi_select: bool = False,
) -> List[str]:
    """Open a native Windows file chooser dialog and return selected paths."""
    if sys.platform == "win32":
        safe_title = title.replace("'", "''")
        safe_filter = file_filter.replace("'", "''")
        safe_dir = initial_dir.replace("'", "''") if initial_dir and os.path.isdir(initial_dir) else ""
        multi_flag = "$true" if multi_select else "$false"

        ps_script = (
            "Add-Type -AssemblyName System.Windows.Forms; "
            "$dlg = New-Object System.Windows.Forms.OpenFileDialog; "
            f"$dlg.Title = '{safe_title}'; "
            f"$dlg.Filter = '{safe_filter}'; "
            f"$dlg.Multiselect = {multi_flag}; "
            + (f"$dlg.InitialDirectory = '{safe_dir}'; " if safe_dir else "")
            + "$owner = New-Object System.Windows.Forms.Form; "
            "$owner.TopMost = $true; "
            "$owner.StartPosition = 'CenterScreen'; "
            "if ($dlg.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) { "
            "  if ($dlg.Multiselect) { $dlg.FileNames | ConvertTo-Json -Compress } "
            "  else { @($dlg.FileName) | ConvertTo-Json -Compress } "
            "} else { '[]' }; "
            "$owner.Dispose()"
        )

        try:
            creation_flags = getattr(subprocess, "CREATE_NO_WINDOW", 0)
            proc = subprocess.run(
                [
                    "powershell",
                    "-NoProfile",
                    "-NonInteractive",
                    "-STA",
                    "-Command",
                    ps_script,
                ],
                capture_output=True,
                text=True,
                timeout=300,
                creationflags=creation_flags,
            )
            if proc.returncode == 0 and proc.stdout.strip():
                raw_out = proc.stdout.strip().splitlines()[-1].strip()
                parsed = json.loads(raw_out)
                if isinstance(parsed, str):
                    return [parsed] if parsed else []
                if isinstance(parsed, list):
                    return [str(p) for p in parsed if isinstance(p, str) and p.strip()]
                return []
        except Exception as exc:
            logger.warning("PowerShell file dialog failed, trying tkinter fallback: %s", exc)

    # Fallback to tkinter if available
    try:
        import tkinter as tk
        from tkinter import filedialog

        root = tk.Tk()
        root.withdraw()
        root.attributes("-topmost", True)
        try:
            if multi_select:
                chosen = filedialog.askopenfilenames(
                    title=title,
                    initialdir=initial_dir if initial_dir and os.path.isdir(initial_dir) else None,
                )
                return [str(p) for p in chosen if p]
            single = filedialog.askopenfilename(
                title=title,
                initialdir=initial_dir if initial_dir and os.path.isdir(initial_dir) else None,
            )
            return [str(single)] if single else []
        finally:
            root.destroy()
    except Exception as exc:
        logger.error("File dialog failed: %s", exc)
        raise RuntimeError(f"Could not open file picker dialog: {exc}") from exc


# ---------------------------------------------------------------------------
# Hydra JSON Loader & Validator
# ---------------------------------------------------------------------------

def _parse_hydra_payload(data: Any, fallback_name: str) -> Tuple[str, List[Dict[str, Any]]]:
    """Validate and normalize a Hydra-format JSON object."""
    if not isinstance(data, dict):
        raise ValueError("Root JSON value must be an object.")

    downloads = data.get("downloads")
    if not isinstance(downloads, list):
        raise ValueError("Missing or invalid 'downloads' array in Hydra JSON.")

    raw_name = data.get("name")
    source_name = str(raw_name).strip() if isinstance(raw_name, str) and raw_name.strip() else fallback_name

    parsed_entries: List[Dict[str, Any]] = []
    for item in downloads:
        if not isinstance(item, dict):
            continue
        title = str(item.get("title", "")).strip()
        raw_uris = item.get("uris")
        if isinstance(raw_uris, str):
            uris = [raw_uris.strip()] if raw_uris.strip() else []
        elif isinstance(raw_uris, list):
            uris = [str(u).strip() for u in raw_uris if isinstance(u, str) and str(u).strip()]
        else:
            uris = []

        if not title or not uris:
            continue

        file_size = str(item.get("fileSize", "") or item.get("file_size", "") or "").strip()
        upload_date = str(item.get("uploadDate", "") or item.get("upload_date", "") or "").strip()

        parsed_entries.append({
            "title": title,
            "norm_title": normalize_title(title),
            "uris": uris,
            "fileSize": file_size,
            "uploadDate": upload_date,
        })

    return source_name, parsed_entries


def _fetch_hydra_json(path_or_url: str) -> Tuple[str, List[Dict[str, Any]], Optional[float]]:
    """Load Hydra JSON from a local file or remote HTTP/HTTPS URL."""
    cleaned = path_or_url.strip()
    if _is_remote_url(cleaned):
        parsed_url = urllib.parse.urlparse(cleaned)
        fallback_name = os.path.basename(parsed_url.path) or parsed_url.netloc or "Remote Source"
        req = urllib.request.Request(
            cleaned,
            headers={
                "User-Agent": REMOTE_USER_AGENT,
                "Accept": "application/json, text/plain, */*",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=REMOTE_TIMEOUT_SECONDS) as resp:
                raw_bytes = resp.read()
        except urllib.error.HTTPError as exc:
            raise RuntimeError(f"HTTP {exc.code} while fetching {cleaned}") from exc
        except urllib.error.URLError as exc:
            raise RuntimeError(f"Network error while fetching {cleaned}: {exc.reason}") from exc
        except TimeoutError as exc:
            raise RuntimeError(f"Timed out fetching {cleaned}") from exc

        try:
            data = json.loads(raw_bytes.decode("utf-8-sig"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise ValueError(f"Malformed JSON from {cleaned}: {exc}") from exc

        name, entries = _parse_hydra_payload(data, fallback_name)
        return name, entries, None

    resolved = _resolve_local_path(cleaned)
    if not os.path.isfile(resolved):
        raise FileNotFoundError(f"Local source file not found: {resolved}")

    mtime = os.path.getmtime(resolved)
    fallback_name = os.path.splitext(os.path.basename(resolved))[0] or "Local Source"

    try:
        with open(resolved, "r", encoding="utf-8-sig") as handle:
            data = json.load(handle)
    except (OSError, json.JSONDecodeError) as exc:
        raise ValueError(f"Failed to parse local JSON '{resolved}': {exc}") from exc

    name, entries = _parse_hydra_payload(data, fallback_name)
    return name, entries, mtime


# ---------------------------------------------------------------------------
# Domain-Based Public REST API Resolver Registry
# ---------------------------------------------------------------------------

ResolverFn = Callable[[str], Dict[str, Any]]


def _http_json_request(
    method: str,
    url: str,
    headers: Optional[Dict[str, str]] = None,
) -> Tuple[int, Dict[str, Any]]:
    """Perform an HTTP JSON API request using requests (if installed) or urllib.request."""
    req_headers: Dict[str, str] = {
        "User-Agent": BROWSER_USER_AGENT,
        "Accept": "application/json",
    }
    if headers:
        req_headers.update(headers)

    if requests is not None:
        resp = requests.request(
            method.upper(),
            url,
            headers=req_headers,
            timeout=REMOTE_TIMEOUT_SECONDS,
        )
        try:
            payload = resp.json()
        except ValueError as exc:
            raise ValueError(f"Non-JSON response (HTTP {resp.status_code}) from {url}") from exc
        if not isinstance(payload, dict):
            raise ValueError(f"Expected JSON object from {url}")
        return int(resp.status_code), payload

    data_bytes = b"" if method.upper() == "POST" else None
    req = urllib.request.Request(url, data=data_bytes, headers=req_headers, method=method.upper())
    try:
        with urllib.request.urlopen(req, timeout=REMOTE_TIMEOUT_SECONDS) as resp:
            status_code = int(getattr(resp, "status", None) or resp.getcode() or 200)
            raw_bytes = resp.read()
    except urllib.error.HTTPError as exc:
        status_code = int(exc.code)
        raw_bytes = exc.read() if hasattr(exc, "read") else b""

    try:
        payload = json.loads(raw_bytes.decode("utf-8-sig"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise ValueError(f"Non-JSON response (HTTP {status_code}) from {url}") from exc
    if not isinstance(payload, dict):
        raise ValueError(f"Expected JSON object from {url}")
    return status_code, payload


def resolve_pixeldrain(url: str) -> Dict[str, Any]:
    """Resolve pixeldrain.com /u/<id> links to Pixeldrain's public file download API."""
    parsed = urllib.parse.urlparse(url)
    path = parsed.path or ""

    match = re.match(r"^/(?:u|api/file)/([A-Za-z0-9_-]+)/?$", path)
    if not match:
        return {
            "ok": False,
            "resolver": "pixeldrain",
            "final_url": url,
            "requires_browser": True,
            "error": "Unsupported Pixeldrain URL path; expected /u/<id>.",
        }

    file_id = match.group(1)
    direct_url = f"https://pixeldrain.com/api/file/{file_id}?download"
    logger.info("Pixeldrain resolver mapped '%s' -> '%s'", url, direct_url)
    return {
        "ok": True,
        "resolver": "pixeldrain",
        "final_url": direct_url,
        "requires_browser": False,
        "error": None,
    }


def resolve_gofile(url: str, api_token: str = "") -> Dict[str, Any]:
    """
    Resolve gofile.io /d/<id> links via Gofile's documented REST API
    (Authorization: Bearer <token>, using an optional configured gofile_api_token
    or a guest token from POST https://api.gofile.io/accounts).
    """
    parsed = urllib.parse.urlparse(url)
    path = parsed.path or ""

    match = re.match(r"^/d/([A-Za-z0-9_-]+)/?$", path)
    if not match:
        return {
            "ok": False,
            "resolver": "gofile",
            "final_url": url,
            "cookie": "",
            "requires_browser": True,
            "error": "Unsupported Gofile URL path; expected /d/<id>.",
        }

    content_id = match.group(1)
    token = str(api_token or "").strip()

    if not token:
        try:
            acct_status, acct_payload = _http_json_request("POST", "https://api.gofile.io/accounts")
        except Exception as exc:
            logger.warning("Gofile guest account creation failed: %s", exc)
            return {
                "ok": False,
                "resolver": "gofile",
                "final_url": url,
                "cookie": "",
                "requires_browser": True,
                "error": f"Failed to create Gofile guest token: {exc}",
            }

        acct_data = acct_payload.get("data") if isinstance(acct_payload.get("data"), dict) else {}
        token = str(acct_data.get("token") or "").strip()
        if acct_status >= 400 or acct_payload.get("status") != "ok" or not token:
            return {
                "ok": False,
                "resolver": "gofile",
                "final_url": url,
                "cookie": "",
                "requires_browser": True,
                "error": f"Gofile accounts API did not return a guest token (HTTP {acct_status}).",
            }

    contents_url = f"https://api.gofile.io/contents/{urllib.parse.quote(content_id, safe='')}"
    try:
        meta_status, meta_payload = _http_json_request(
            "GET",
            contents_url,
            headers={"Authorization": f"Bearer {token}"},
        )
    except Exception as exc:
        logger.warning("Gofile contents metadata request failed for '%s': %s", content_id, exc)
        return {
            "ok": False,
            "resolver": "gofile",
            "final_url": url,
            "cookie": "",
            "requires_browser": True,
            "error": f"Failed to fetch Gofile metadata: {exc}",
        }

    if meta_status >= 400 or meta_payload.get("status") != "ok":
        api_status = str(meta_payload.get("status") or f"HTTP {meta_status}")
        return {
            "ok": False,
            "resolver": "gofile",
            "final_url": url,
            "cookie": "",
            "requires_browser": True,
            "error": f"Gofile API returned '{api_status}' for content '{content_id}'.",
        }

    data = meta_payload.get("data") if isinstance(meta_payload.get("data"), dict) else {}
    raw_children = data.get("children")
    children: List[Dict[str, Any]] = []
    if isinstance(raw_children, dict):
        children = [v for v in raw_children.values() if isinstance(v, dict)]
    elif isinstance(raw_children, list):
        children = [v for v in raw_children if isinstance(v, dict)]

    first_file: Optional[Dict[str, Any]] = None
    for child in children:
        link = str(child.get("link") or "").strip()
        if child.get("type") == "file" and link:
            first_file = child
            break
    if first_file is None:
        for child in children:
            link = str(child.get("link") or "").strip()
            if link:
                first_file = child
                break

    if first_file is None:
        return {
            "ok": False,
            "resolver": "gofile",
            "final_url": url,
            "cookie": "",
            "requires_browser": True,
            "error": "No downloadable file found in Gofile content metadata.",
        }

    direct_link = str(first_file.get("link")).strip()
    cookie_header = f"accountToken={token}"
    logger.info("Gofile resolver mapped '%s' -> '%s'", url, direct_link)
    return {
        "ok": True,
        "resolver": "gofile",
        "final_url": direct_link,
        "requires_browser": False,
        "error": None,
        "auth_token": token,
        "cookie": cookie_header,
        "headers": {
            "Authorization": f"Bearer {token}",
            "Cookie": cookie_header,
        },
        "filename": str(first_file.get("name") or ""),
    }


def _normalize_domain(url: str) -> str:
    netloc = (urllib.parse.urlparse(url).netloc or "").strip().lower()
    if "@" in netloc:
        netloc = netloc.rsplit("@", 1)[-1]
    host = netloc.split(":", 1)[0]
    if host.startswith("www."):
        host = host[4:]
    return host


DOMAIN_RESOLVERS: Dict[str, ResolverFn] = {
    "pixeldrain.com": resolve_pixeldrain,
    "gofile.io": resolve_gofile,
}


def register_domain_resolver(domain: str, handler: ResolverFn) -> None:
    """Register or override a public API resolver for a hostname."""
    cleaned = domain.strip().lower()
    if cleaned.startswith("www."):
        cleaned = cleaned[4:]
    if cleaned:
        DOMAIN_RESOLVERS[cleaned] = handler


# ---------------------------------------------------------------------------
# Core Manager (Config, Sources Cache, Matching, Download Manager Handoff)
# ---------------------------------------------------------------------------

class ExternalDownloadManager:
    def __init__(self) -> None:
        self._lock = threading.RLock()
        default_dl_dir = os.path.join(os.path.expanduser("~"), "Downloads")
        self._config: Dict[str, Any] = {
            "sources": [],
            "theme": "auto",
            "fdm_path": "",
            "aria2_path": "aria2c.exe",
            "download_dir": default_dl_dir,
            "download_dirs": [default_dl_dir, r"D:\Games", r"E:\Games", r"F:\Games"],
            "gofile_api_token": "",
            "download_manager": {
                "id": "fdm",
                "name": "Free Download Manager (FDM)",
                "exe_path": "",
                "args_template": "{url}",
            },
        }
        self._cache: Dict[str, Dict[str, Any]] = {}
        self._initialized = False

    def initialize(self) -> None:
        with self._lock:
            if self._initialized:
                return

            try:
                os.makedirs(SOURCES_DIR, exist_ok=True)
            except OSError as exc:
                logger.error("Failed to create sources directory %s: %s", SOURCES_DIR, exc)

            self._load_config()
            tracker.set_watch_dirs(self._config.get("download_dirs") or [])

            # Auto-detect download manager on first run (prefer FDM, otherwise first installed manager)
            dm = self._config["download_manager"]
            if not dm.get("exe_path"):
                detected = search_installed_download_managers()
                if detected:
                    first = detected[0]
                    self._config["download_manager"] = {
                        "id": first["id"],
                        "name": first["name"],
                        "exe_path": first["exe_path"],
                        "args_template": first["args_template"],
                    }
                    self._config["fdm_path"] = first["exe_path"]
                    self._save_config()

            self.rescan_local_sources()
            self._initialized = True
            logger.info(
                "Initialized %s (sources=%d, theme=%s, manager='%s', found=%s)",
                PLUGIN_NAME,
                len(self._config.get("sources", [])),
                self._config.get("theme"),
                self._config["download_manager"].get("name"),
                self._is_manager_available(),
            )

    def _get_active_exe_path(self) -> str:
        dm = self._config.get("download_manager") or {}
        exe = str(dm.get("exe_path", "") or "").strip()
        if exe:
            return exe
        return str(self._config.get("fdm_path", "") or "").strip()

    def _is_manager_available(self) -> bool:
        exe = self._get_active_exe_path()
        return bool(exe) and os.path.isfile(exe)

    def _load_config(self) -> None:
        if not os.path.isfile(CONFIG_PATH):
            logger.info("No config.json found; creating default configuration.")
            self._save_config()
            return

        try:
            with open(CONFIG_PATH, "r", encoding="utf-8") as handle:
                loaded = json.load(handle)
            if not isinstance(loaded, dict):
                raise ValueError("config.json root must be a JSON object.")
        except Exception as exc:
            logger.error("Failed to read config.json (%s); resetting to defaults.", exc)
            loaded = {}

        raw_sources = loaded.get("sources")
        sources: List[Dict[str, Any]] = []
        if isinstance(raw_sources, list):
            for src in raw_sources:
                if not isinstance(src, dict):
                    continue
                path_or_url = str(src.get("path_or_url", "")).strip()
                if not path_or_url:
                    continue
                sources.append({
                    "id": str(src.get("id") or _generate_source_id(path_or_url)),
                    "name": str(src.get("name") or "Unnamed Source"),
                    "path_or_url": path_or_url,
                    "enabled": bool(src.get("enabled", True)),
                    "entry_count": int(src.get("entry_count", 0) or 0),
                    "last_updated": str(src.get("last_updated", "")),
                })

        theme = str(loaded.get("theme", "auto")).lower()
        if theme not in VALID_THEMES:
            theme = "auto"

        legacy_fdm_path = str(loaded.get("fdm_path", "") or "").strip()
        raw_dm = loaded.get("download_manager")
        if isinstance(raw_dm, dict) and (raw_dm.get("exe_path") or raw_dm.get("name")):
            exe_path = str(raw_dm.get("exe_path", "") or legacy_fdm_path).strip()
            inferred_id, inferred_name, inferred_args = (
                _infer_manager_metadata(exe_path)
                if exe_path
                else ("fdm", "Free Download Manager (FDM)", "{url}")
            )
            dm_cfg = {
                "id": str(raw_dm.get("id") or inferred_id),
                "name": str(raw_dm.get("name") or inferred_name),
                "exe_path": exe_path,
                "args_template": str(raw_dm.get("args_template") or inferred_args or "{url}"),
            }
        else:
            inferred_id, inferred_name, inferred_args = (
                _infer_manager_metadata(legacy_fdm_path)
                if legacy_fdm_path
                else ("fdm", "Free Download Manager (FDM)", "{url}")
            )
            dm_cfg = {
                "id": inferred_id,
                "name": inferred_name,
                "exe_path": legacy_fdm_path,
                "args_template": inferred_args,
            }

        default_dl_dir = os.path.join(os.path.expanduser("~"), "Downloads")
        raw_dl_dir = str(loaded.get("download_dir", "") or "").strip()
        download_dir = (
            os.path.normpath(os.path.expandvars(os.path.expanduser(raw_dl_dir)))
            if raw_dl_dir
            else default_dl_dir
        )

        raw_dl_dirs = loaded.get("download_dirs")
        download_dirs: List[str] = []
        seen_dirs: set[str] = set()
        seed_dirs: List[str] = []
        if isinstance(raw_dl_dirs, list) and raw_dl_dirs:
            seed_dirs.extend(str(d) for d in raw_dl_dirs if isinstance(d, str))
        seed_dirs.extend([download_dir, default_dl_dir, r"D:\Games", r"E:\Games", r"F:\Games"])
        for d in seed_dirs:
            cleaned_d = d.strip()
            if not cleaned_d:
                continue
            norm_d = os.path.normpath(os.path.expandvars(os.path.expanduser(cleaned_d)))
            key_d = os.path.normcase(norm_d)
            if key_d not in seen_dirs:
                seen_dirs.add(key_d)
                download_dirs.append(norm_d)

        self._config = {
            "sources": sources,
            "theme": theme,
            "fdm_path": dm_cfg["exe_path"],
            "aria2_path": str(loaded.get("aria2_path", "aria2c.exe") or "aria2c.exe").strip(),
            "download_dir": download_dir,
            "download_dirs": download_dirs,
            "download_manager": dm_cfg,
            "gofile_api_token": str(loaded.get("gofile_api_token", "") or "").strip(),
        }

    def _save_config(self) -> None:
        tmp_path = CONFIG_PATH + ".tmp"
        try:
            with open(tmp_path, "w", encoding="utf-8") as handle:
                json.dump(self._config, handle, indent=2, ensure_ascii=False)
            os.replace(tmp_path, CONFIG_PATH)
        except OSError as exc:
            logger.error("Failed to write config.json: %s", exc)
            try:
                if os.path.exists(tmp_path):
                    os.remove(tmp_path)
            except OSError:
                pass

    def _serialize_source(self, src: Dict[str, Any]) -> Dict[str, Any]:
        cached = self._cache.get(src["id"], {})
        return {
            "id": src["id"],
            "name": src["name"],
            "path_or_url": src["path_or_url"],
            "type": "remote" if _is_remote_url(src["path_or_url"]) else "local",
            "enabled": bool(src.get("enabled", True)),
            "entry_count": int(src.get("entry_count", 0) or 0),
            "last_updated": str(src.get("last_updated", "")),
            "error": str(cached.get("error", "")),
        }

    def _serialize_manager(self) -> Dict[str, Any]:
        dm = self._config["download_manager"]
        exe = str(dm.get("exe_path", "") or "").strip()
        return {
            "id": str(dm.get("id", "custom")),
            "name": str(dm.get("name", "Download Manager")),
            "exe_path": exe,
            "args_template": str(dm.get("args_template", "{url}") or "{url}"),
            "found": bool(exe) and os.path.isfile(exe),
        }

    def _load_source_into_cache(self, src: Dict[str, Any], force: bool = False) -> List[Dict[str, Any]]:
        source_id = src["id"]
        path_or_url = src["path_or_url"]
        is_remote = _is_remote_url(path_or_url)

        cached = self._cache.get(source_id)
        if cached and not force:
            if is_remote:
                return cached.get("entries", [])
            resolved = _resolve_local_path(path_or_url)
            try:
                current_mtime = os.path.getmtime(resolved)
                if cached.get("mtime") == current_mtime:
                    return cached.get("entries", [])
            except OSError:
                pass

        try:
            name, entries, mtime = _fetch_hydra_json(path_or_url)
            self._cache[source_id] = {
                "mtime": mtime,
                "name": name,
                "entries": entries,
                "error": "",
            }
            changed = (
                src.get("name") != name
                or src.get("entry_count") != len(entries)
                or not src.get("last_updated")
                or force
            )
            src["name"] = name
            src["entry_count"] = len(entries)
            if changed:
                src["last_updated"] = _utc_now_iso()
            logger.info("Loaded source '%s' (%d entries) from %s", name, len(entries), path_or_url)
            return entries
        except Exception as exc:
            err_msg = str(exc)
            logger.warning("Failed to load source '%s' (%s): %s", src.get("name"), path_or_url, err_msg)
            self._cache[source_id] = {
                "mtime": None,
                "name": src.get("name", ""),
                "entries": cached.get("entries", []) if cached else [],
                "error": err_msg,
            }
            return self._cache[source_id]["entries"]

    # ---- Public API Methods ----

    def _get_download_dirs(self) -> List[str]:
        dirs: List[str] = []
        seen = set()

        def add_dir(raw: Any) -> None:
            val = str(raw or "").strip().strip('"').strip("'")
            if not val:
                return
            norm = os.path.normpath(os.path.expandvars(os.path.expanduser(val)))
            key = norm.lower()
            if key not in seen:
                seen.add(key)
                dirs.append(norm)

        add_dir(self._config.get("download_dir", ""))
        raw_dirs = self._config.get("download_dirs")
        if isinstance(raw_dirs, list):
            for d in raw_dirs:
                add_dir(d)
        add_dir(os.path.join(os.path.expanduser("~"), "Downloads"))
        for drive_dir in (r"D:\Games", r"E:\Games", r"F:\Games"):
            add_dir(drive_dir)
        return dirs

    def _get_active_download_dir(self) -> str:
        explicit = str(self._config.get("download_dir", "") or "").strip().strip('"').strip("'")
        if explicit:
            return os.path.normpath(os.path.expandvars(os.path.expanduser(explicit)))
        dirs = self._get_download_dirs()
        return dirs[0] if dirs else os.path.join(os.path.expanduser("~"), "Downloads")

    def get_config(self) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            dm_info = self._serialize_manager()
            return {
                "ok": True,
                "theme": self._config["theme"],
                "fdm_path": dm_info["exe_path"],
                "fdm_found": dm_info["found"],
                "aria2_path": self._config.get("aria2_path", "aria2c.exe"),
                "download_dir": self._get_active_download_dir(),
                "download_dirs": self._get_download_dirs(),
                "download_manager": dm_info,
                "sources_dir": SOURCES_DIR,
                "sources": [self._serialize_source(s) for s in self._config["sources"]],
            }

    def set_download_dir(self, download_dir: str) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            cleaned = str(download_dir or "").strip().strip('"').strip("'")
            if not cleaned:
                return {"ok": False, "error": "Download folder path cannot be empty."}
            norm = os.path.normpath(os.path.expandvars(os.path.expanduser(cleaned)))
            try:
                os.makedirs(norm, exist_ok=True)
            except OSError:
                pass
            self._config["download_dir"] = norm
            dirs = self._config.setdefault("download_dirs", [])
            if isinstance(dirs, list) and not any(
                os.path.normpath(str(d)).lower() == norm.lower() for d in dirs
            ):
                dirs.append(norm)
            self._save_config()
            return {
                "ok": True,
                "download_dir": self._get_active_download_dir(),
                "download_dirs": self._get_download_dirs(),
                "message": f"Download folder set to {norm}",
            }

    def browse_download_folder(self) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            initial = self._get_active_download_dir()
        try:
            import tkinter as tk
            from tkinter import filedialog

            root = tk.Tk()
            root.withdraw()
            root.attributes("-topmost", True)
            chosen = filedialog.askdirectory(
                title="Select Download Folder for aria2c (Steam Queue)",
                initialdir=initial if os.path.isdir(initial) else os.path.expanduser("~"),
            )
            root.destroy()
        except Exception as exc:
            return {"ok": False, "error": f"Could not open folder picker: {exc}"}

        if not chosen:
            return {
                "ok": True,
                "cancelled": True,
                "download_dir": self._get_active_download_dir(),
                "download_dirs": self._get_download_dirs(),
            }
        res = self.set_download_dir(chosen)
        res["cancelled"] = False
        return res

    def set_theme(self, theme: str) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            normalized = str(theme or "").strip().lower()
            if normalized not in VALID_THEMES:
                return {
                    "ok": False,
                    "error": f"Invalid theme '{theme}'. Must be one of: {', '.join(VALID_THEMES)}.",
                }
            self._config["theme"] = normalized
            self._save_config()
            logger.info("Theme updated to '%s'", normalized)
            return {"ok": True, "theme": normalized}

    def search_download_managers(self) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            detected = search_installed_download_managers()
            return {
                "ok": True,
                "managers": detected,
                "active": self._serialize_manager(),
                "message": (
                    f"Found {len(detected)} installed download manager(s) on your PC."
                    if detected
                    else "No supported download managers were auto-detected. Use Browse to pick any .exe manually."
                ),
            }

    def set_download_manager(
        self,
        exe_path: str,
        name: str = "",
        args_template: str = "",
        manager_id: str = "",
    ) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            cleaned = str(exe_path or "").strip().strip('"').strip("'")
            expanded = os.path.expandvars(os.path.expanduser(cleaned)) if cleaned else ""
            if expanded and os.path.isdir(expanded):
                expanded = os.path.join(expanded, "fdm.exe")
            normalized = os.path.normpath(expanded) if expanded else ""

            inferred_id, inferred_name, inferred_args = (
                _infer_manager_metadata(normalized)
                if normalized
                else ("custom", "Download Manager", "{url}")
            )

            final_id = str(manager_id or "").strip() or inferred_id
            final_name = str(name or "").strip() or inferred_name
            final_args = str(args_template or "").strip() or inferred_args or "{url}"

            self._config["download_manager"] = {
                "id": final_id,
                "name": final_name,
                "exe_path": normalized,
                "args_template": final_args,
            }
            self._config["fdm_path"] = normalized
            self._save_config()

            dm_info = self._serialize_manager()
            logger.info(
                "Download manager set to '%s' (%s, args='%s', found=%s)",
                dm_info["name"],
                dm_info["exe_path"],
                dm_info["args_template"],
                dm_info["found"],
            )
            return {
                "ok": True,
                "download_manager": dm_info,
                "fdm_path": dm_info["exe_path"],
                "fdm_found": dm_info["found"],
                "message": (
                    f"Saved {dm_info['name']} as active download manager."
                    if dm_info["found"]
                    else "Settings saved, but executable was not found at that path."
                ),
            }

    def detect_fdm(self) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            detected_fdm = detect_fdm_executable()
            if detected_fdm:
                return self.set_download_manager(
                    exe_path=detected_fdm,
                    name="Free Download Manager (FDM)",
                    args_template="{url}",
                    manager_id="fdm",
                )
            detected_all = search_installed_download_managers()
            if detected_all:
                first = detected_all[0]
                return self.set_download_manager(
                    exe_path=first["exe_path"],
                    name=first["name"],
                    args_template=first["args_template"],
                    manager_id=first["id"],
                )
            dm_info = self._serialize_manager()
            return {
                "ok": True,
                "download_manager": dm_info,
                "fdm_path": dm_info["exe_path"],
                "fdm_found": dm_info["found"],
                "detected": False,
                "message": "Could not auto-detect any download manager. Use Browse or enter a path manually.",
            }

    def set_fdm_path(self, fdm_path: str) -> Dict[str, Any]:
        return self.set_download_manager(exe_path=fdm_path)

    def browse_source_files(self) -> Dict[str, Any]:
        """Open native Windows file picker for .json source files and register selected ones."""
        try:
            selected = _open_windows_file_dialog(
                title="Select Hydra JSON Download Source File(s)",
                file_filter="Hydra JSON Files (*.json)|*.json|All Files (*.*)|*.*",
                initial_dir=SOURCES_DIR,
                multi_select=True,
            )
        except Exception as exc:
            return {"ok": False, "error": str(exc)}

        if not selected:
            return {"ok": True, "cancelled": True, "added": 0, "errors": []}

        added_sources: List[Dict[str, Any]] = []
        errors: List[str] = []
        for path in selected:
            res = self.add_source(path)
            if res.get("ok") and res.get("source"):
                added_sources.append(res["source"])
            elif res.get("error"):
                errors.append(f"{os.path.basename(path)}: {res['error']}")

        with self._lock:
            all_sources = [self._serialize_source(s) for s in self._config["sources"]]

        return {
            "ok": len(added_sources) > 0 or len(errors) == 0,
            "cancelled": False,
            "added": len(added_sources),
            "errors": errors,
            "sources": all_sources,
            "error": "; ".join(errors) if errors and not added_sources else "",
        }

    def browse_download_manager_exe(self) -> Dict[str, Any]:
        """Open native Windows file picker for a download manager executable."""
        current_exe = self._get_active_exe_path()
        initial_dir = os.path.dirname(current_exe) if current_exe and os.path.isdir(os.path.dirname(current_exe)) else r"C:\Program Files"
        try:
            selected = _open_windows_file_dialog(
                title="Select Download Manager Executable (.exe)",
                file_filter="Executable Files (*.exe)|*.exe|All Files (*.*)|*.*",
                initial_dir=initial_dir,
                multi_select=False,
            )
        except Exception as exc:
            return {"ok": False, "error": str(exc)}

        if not selected:
            return {"ok": True, "cancelled": True}

        chosen_path = os.path.normpath(selected[0])
        inferred_id, inferred_name, inferred_args = _infer_manager_metadata(chosen_path)
        return {
            "ok": True,
            "cancelled": False,
            "id": inferred_id,
            "name": inferred_name,
            "exe_path": chosen_path,
            "args_template": inferred_args,
        }

    def open_sources_folder(self) -> Dict[str, Any]:
        """Open the plugin's sources/ folder in Windows File Explorer."""
        try:
            os.makedirs(SOURCES_DIR, exist_ok=True)
            if sys.platform == "win32":
                os.startfile(SOURCES_DIR)  # type: ignore[attr-defined]
            else:
                subprocess.Popen(["xdg-open", SOURCES_DIR])
            logger.info("Opened sources folder in Explorer: %s", SOURCES_DIR)
            return {"ok": True, "sources_dir": SOURCES_DIR}
        except Exception as exc:
            logger.error("Failed to open sources folder '%s': %s", SOURCES_DIR, exc)
            return {"ok": False, "error": str(exc)}

    def add_source(self, path_or_url: str) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            raw = str(path_or_url or "").strip().strip('"').strip("'")
            if not raw:
                return {"ok": False, "error": "Please provide a local .json file path or a remote URL."}

            canonical = _canonical_source_key(raw)
            for existing in self._config["sources"]:
                if _canonical_source_key(existing["path_or_url"]) == canonical:
                    return {
                        "ok": False,
                        "error": f"Source '{existing['name']}' is already registered.",
                    }

            stored_target = raw if _is_remote_url(raw) else _resolve_local_path(raw)
            try:
                name, entries, mtime = _fetch_hydra_json(stored_target)
            except Exception as exc:
                logger.warning("add_source failed for '%s': %s", raw, exc)
                return {"ok": False, "error": str(exc)}

            source_id = _generate_source_id(stored_target)
            existing_ids = {s["id"] for s in self._config["sources"]}
            suffix = 1
            base_id = source_id
            while source_id in existing_ids:
                source_id = f"{base_id}_{suffix}"
                suffix += 1

            record = {
                "id": source_id,
                "name": name,
                "path_or_url": stored_target,
                "enabled": True,
                "entry_count": len(entries),
                "last_updated": _utc_now_iso(),
            }
            self._config["sources"].append(record)
            self._cache[source_id] = {
                "mtime": mtime,
                "name": name,
                "entries": entries,
                "error": "",
            }
            self._save_config()
            logger.info("Added source '%s' (%s) with %d entries", name, stored_target, len(entries))
            return {
                "ok": True,
                "source": self._serialize_source(record),
                "sources": [self._serialize_source(s) for s in self._config["sources"]],
            }

    def remove_source(self, source_id: str) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            target_id = str(source_id or "").strip()
            before = len(self._config["sources"])
            self._config["sources"] = [
                s for s in self._config["sources"] if s["id"] != target_id
            ]
            self._cache.pop(target_id, None)

            if len(self._config["sources"]) == before:
                return {"ok": False, "error": f"Source '{target_id}' not found."}

            self._save_config()
            logger.info("Removed source '%s'", target_id)
            return {
                "ok": True,
                "removed_id": target_id,
                "sources": [self._serialize_source(s) for s in self._config["sources"]],
            }

    def toggle_source(self, source_id: str, enabled: Any) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            target_id = str(source_id or "").strip()
            enabled_bool = _to_bool(enabled)
            for src in self._config["sources"]:
                if src["id"] == target_id:
                    src["enabled"] = enabled_bool
                    self._save_config()
                    logger.info("Toggled source '%s' enabled=%s", src["name"], src["enabled"])
                    return {
                        "ok": True,
                        "source": self._serialize_source(src),
                        "sources": [self._serialize_source(s) for s in self._config["sources"]],
                    }
            return {"ok": False, "error": f"Source '{target_id}' not found."}

    def refresh_sources(self, source_id: Optional[str] = None) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            target_id = str(source_id).strip() if source_id else None
            refreshed = 0
            errors: List[Dict[str, str]] = []

            for src in self._config["sources"]:
                if target_id and src["id"] != target_id:
                    continue
                self._load_source_into_cache(src, force=True)
                refreshed += 1
                err = self._cache.get(src["id"], {}).get("error", "")
                if err:
                    errors.append({"id": src["id"], "name": src["name"], "error": err})

            self._save_config()
            logger.info("Refreshed %d source(s) (%d error(s))", refreshed, len(errors))
            return {
                "ok": True,
                "refreshed": refreshed,
                "errors": errors,
                "sources": [self._serialize_source(s) for s in self._config["sources"]],
            }

    def rescan_local_sources(self) -> Dict[str, Any]:
        with self._lock:
            try:
                os.makedirs(SOURCES_DIR, exist_ok=True)
            except OSError as exc:
                logger.error("Unable to ensure sources folder '%s': %s", SOURCES_DIR, exc)
                return {"ok": False, "error": str(exc), "sources": []}

            existing_by_key = {
                _canonical_source_key(s["path_or_url"]): s
                for s in self._config["sources"]
            }

            added = 0
            updated = 0
            errors: List[Dict[str, str]] = []

            try:
                filenames = sorted(os.listdir(SOURCES_DIR))
            except OSError as exc:
                logger.error("Failed to list sources folder '%s': %s", SOURCES_DIR, exc)
                return {"ok": False, "error": str(exc), "sources": []}

            for fname in filenames:
                if not fname.lower().endswith(".json") or fname.startswith("."):
                    continue
                full_path = os.path.normpath(os.path.join(SOURCES_DIR, fname))
                if not os.path.isfile(full_path):
                    continue

                canonical = _canonical_source_key(full_path)
                if canonical in existing_by_key:
                    src = existing_by_key[canonical]
                    prev_count = src.get("entry_count")
                    self._load_source_into_cache(src, force=False)
                    if src.get("entry_count") != prev_count:
                        updated += 1
                    continue

                try:
                    name, entries, mtime = _fetch_hydra_json(full_path)
                    source_id = _generate_source_id(full_path)
                    record = {
                        "id": source_id,
                        "name": name,
                        "path_or_url": full_path,
                        "enabled": True,
                        "entry_count": len(entries),
                        "last_updated": _utc_now_iso(),
                    }
                    self._config["sources"].append(record)
                    existing_by_key[canonical] = record
                    self._cache[source_id] = {
                        "mtime": mtime,
                        "name": name,
                        "entries": entries,
                        "error": "",
                    }
                    added += 1
                    logger.info(
                        "Auto-registered local Hydra source '%s' from %s (%d entries)",
                        name,
                        fname,
                        len(entries),
                    )
                except Exception as exc:
                    logger.warning("Skipping invalid JSON in sources/%s: %s", fname, exc)
                    errors.append({"file": fname, "error": str(exc)})

            if added > 0 or updated > 0:
                self._save_config()

            return {
                "ok": True,
                "added": added,
                "updated": updated,
                "errors": errors,
                "sources_dir": SOURCES_DIR,
                "sources": [self._serialize_source(s) for s in self._config["sources"]],
            }

    def get_sources_for_game(self, game_title: str) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            raw_title = str(game_title or "").strip()
            norm_game = normalize_title(raw_title)

            enabled_sources = [s for s in self._config["sources"] if s.get("enabled", True)]
            matches: List[Dict[str, Any]] = []

            if norm_game:
                for src in enabled_sources:
                    entries = self._load_source_into_cache(src, force=False)
                    source_name = src.get("name", "Unknown Source")
                    source_id = src["id"]

                    for entry in entries:
                        norm_cand = entry.get("norm_title") or normalize_title(entry.get("title", ""))
                        score = compute_match_score(norm_game, norm_cand)
                        if score >= 0.72:
                            matches.append({
                                "source_id": source_id,
                                "source_name": source_name,
                                "title": entry["title"],
                                "uris": list(entry["uris"]),
                                "fileSize": entry.get("fileSize", ""),
                                "uploadDate": entry.get("uploadDate", ""),
                                "score": score,
                            })

            matches.sort(key=lambda m: str(m.get("source_name", "")).lower())
            matches.sort(
                key=lambda m: (
                    float(m.get("score", 0.0)),
                    str(m.get("uploadDate", "")),
                ),
                reverse=True,
            )

            dm_info = self._serialize_manager()
            logger.info(
                "Game lookup '%s' (normalized='%s') matched %d entries across %d enabled source(s)",
                raw_title,
                norm_game,
                len(matches),
                len(enabled_sources),
            )

            return {
                "ok": True,
                "game_title": raw_title,
                "normalized_title": norm_game,
                "theme": self._config["theme"],
                "download_dir": self._get_active_download_dir(),
                "download_dirs": self._get_download_dirs(),
                "fdm_found": dm_info["found"],
                "download_manager": dm_info,
                "enabled_source_count": len(enabled_sources),
                "matches": matches,
            }

    def _validate_download_url(self, url: str) -> Tuple[bool, str]:
        cleaned = str(url or "").strip()
        if not cleaned:
            return False, "Download URL is empty."
        lowered = cleaned.lower()
        if not any(lowered.startswith(scheme) for scheme in ALLOWED_URI_SCHEMES):
            return False, f"Unsupported download URL scheme: {cleaned[:48]}"
        return True, cleaned

    def _write_jdownloader_crawljob(
        self,
        url: str,
        cookie: str,
        exe_path: str,
        filename: str = "",
    ) -> Tuple[str, bool]:
        """Write a JDownloader 2 .crawljob file containing the URL and session cookie."""
        jd_dir = os.path.dirname(exe_path) if exe_path else ""
        folderwatch = os.path.join(jd_dir, "folderwatch") if jd_dir else ""
        used_folderwatch = bool(folderwatch) and os.path.isdir(folderwatch)

        target_dir = folderwatch if used_folderwatch else os.path.join(PLUGIN_DIR, "crawljobs")
        os.makedirs(target_dir, exist_ok=True)

        job_hash = hashlib.sha1(f"{url}|{cookie}".encode("utf-8", errors="ignore")).hexdigest()[:10]
        job_path = os.path.join(target_dir, f"sedl_{job_hash}.crawljob")

        lines = [
            f"text={url}",
            "enabled=TRUE",
            "autoStart=TRUE",
            "autoConfirm=TRUE",
        ]
        if cookie:
            lines.append(f"cookies={cookie}")
        if filename:
            lines.append(f"filename={filename}")

        with open(job_path, "w", encoding="utf-8") as handle:
            handle.write("\n".join(lines) + "\n")

        logger.info("Wrote JDownloader crawljob at %s (folderwatch=%s)", job_path, used_folderwatch)
        return job_path, used_folderwatch

    def _build_launch_command(
        self,
        exe_path: str,
        args_template: str,
        url: str,
        cookie: str = "",
    ) -> Tuple[List[str], bool]:
        template = (args_template or "{url}").strip()
        if "{url}" not in template:
            template = f"{template} {{url}}".strip()

        try:
            tokens = shlex.split(template, posix=False)
        except ValueError:
            tokens = template.split()

        cookie_passed = False
        args: List[str] = [exe_path]
        for tok in tokens:
            cleaned_tok = tok.strip('"')
            if "{cookie}" in cleaned_tok:
                cookie_passed = True
                cleaned_tok = cleaned_tok.replace("{cookie}", cookie)
            args.append(cleaned_tok.replace("{url}", url))

        if cookie and not cookie_passed:
            base = os.path.basename(exe_path).lower()
            if base in ("aria2c.exe", "aria2c"):
                args.insert(1, f"--header=Cookie: {cookie}")
                cookie_passed = True
            elif base in ("curl.exe", "curl"):
                args[1:1] = ["-L", "-O", "-H", f"Cookie: {cookie}"]
                cookie_passed = True

        return args, cookie_passed

    def _launch_download_manager(
        self,
        exe_path: str,
        args_template: str,
        url: str,
        cookie: str = "",
        filename: str = "",
    ) -> Dict[str, Any]:
        creation_flags = 0
        if sys.platform == "win32":
            creation_flags = (
                getattr(subprocess, "DETACHED_PROCESS", 0)
                | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0)
            )

        base = os.path.basename(exe_path).lower()
        if cookie and base == "jdownloader2.exe":
            crawljob_path, used_folderwatch = self._write_jdownloader_crawljob(
                url=url,
                cookie=cookie,
                exe_path=exe_path,
                filename=filename,
            )
            if not used_folderwatch:
                subprocess.Popen(
                    [exe_path, crawljob_path],
                    close_fds=True,
                    creationflags=creation_flags,
                )
            return {
                "cookie_passed": True,
                "crawljob_path": crawljob_path,
                "used_folderwatch": used_folderwatch,
            }

        cmd, cookie_passed = self._build_launch_command(exe_path, args_template, url, cookie=cookie)
        subprocess.Popen(
            cmd,
            close_fds=True,
            creationflags=creation_flags,
        )
        return {"cookie_passed": cookie_passed}

    def _probe_http_url(
        self,
        url: str,
        referer: Optional[str] = None,
    ) -> Tuple[str, int, str]:
        """Follow HTTP redirects via a streaming GET and inspect response headers without reading the body."""
        headers: Dict[str, str] = {
            "User-Agent": BROWSER_USER_AGENT,
            "Accept": "*/*",
        }
        if referer and str(referer).strip():
            headers["Referer"] = str(referer).strip()

        if requests is not None:
            resp = requests.get(
                url,
                headers=headers,
                stream=True,
                allow_redirects=True,
                timeout=REMOTE_TIMEOUT_SECONDS,
            )
            try:
                resolved_url = str(resp.url or url)
                status_code = int(resp.status_code)
                content_type = str(resp.headers.get("Content-Type", "") or "")
            finally:
                resp.close()
            return resolved_url, status_code, content_type

        req = urllib.request.Request(url, headers=headers, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=REMOTE_TIMEOUT_SECONDS) as resp:
                resolved_url = str(resp.geturl() or url)
                status_code = int(getattr(resp, "status", None) or resp.getcode() or 200)
                content_type = str(resp.headers.get("Content-Type", "") or "")
                return resolved_url, status_code, content_type
        except urllib.error.HTTPError as exc:
            resolved_url = str(exc.geturl() or url)
            status_code = int(exc.code)
            content_type = str(exc.headers.get("Content-Type", "") or "") if exc.headers else ""
            return resolved_url, status_code, content_type

    def _ensure_download_manager_ready(self) -> Dict[str, Any]:
        dm_info = self._serialize_manager()
        if not dm_info["found"] and not dm_info["exe_path"]:
            detected = detect_fdm_executable()
            if detected:
                self.set_download_manager(
                    exe_path=detected,
                    name="Free Download Manager (FDM)",
                    args_template="{url}",
                    manager_id="fdm",
                )
                dm_info = self._serialize_manager()
        return dm_info

    def resolve_and_download(
        self,
        url: str,
        referer: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Resolve URLs via the domain-based public REST API registry (e.g. Pixeldrain, Gofile),
        falling back to HTTP redirect + Content-Type probing for unregistered domains.
        Direct file links are launched in fdm.exe; HTML landing pages return requires_browser=True.
        """
        with self._lock:
            self.initialize()
            valid, cleaned_or_err = self._validate_download_url(url)
            if not valid:
                logger.warning("resolve_and_download rejected invalid URL: %s", cleaned_or_err)
                return {
                    "ok": False,
                    "resolver": "invalid",
                    "final_url": str(url or ""),
                    "resolved_url": str(url or ""),
                    "requires_browser": False,
                    "error": cleaned_or_err,
                }

            cleaned_url = cleaned_or_err
            if not _is_remote_url(cleaned_url):
                self._ensure_download_manager_ready()
                handoff = self.send_to_fdm(cleaned_url)
                return {
                    "ok": bool(handoff.get("ok")),
                    "resolver": "scheme_direct",
                    "final_url": cleaned_url,
                    "resolved_url": cleaned_url,
                    "original_url": cleaned_url,
                    "status_code": 0,
                    "content_type": "",
                    "requires_browser": False,
                    "error": handoff.get("error") or None,
                    "message": handoff.get("message", ""),
                    "fdm_path": handoff.get("fdm_path", ""),
                    "manager_name": handoff.get("manager_name", ""),
                }

            # 1. Domain-based public REST API resolver registry
            domain = _normalize_domain(cleaned_url)
            resolver_fn = DOMAIN_RESOLVERS.get(domain)
            if resolver_fn is not None:
                try:
                    if resolver_fn is resolve_gofile:
                        resolved = resolve_gofile(
                            cleaned_url,
                            api_token=str(self._config.get("gofile_api_token", "") or ""),
                        )
                    else:
                        resolved = resolver_fn(cleaned_url)
                except Exception as exc:
                    logger.error("Domain resolver for '%s' raised an error: %s", domain, exc)
                    return {
                        "ok": False,
                        "resolver": domain,
                        "final_url": cleaned_url,
                        "resolved_url": cleaned_url,
                        "original_url": cleaned_url,
                        "cookie": "",
                        "requires_browser": True,
                        "error": f"Resolver error for {domain}: {exc}",
                    }

                resolver_name = str(resolved.get("resolver") or domain)
                final_url = str(resolved.get("final_url") or cleaned_url)
                cookie_val = str(resolved.get("cookie") or "")
                filename_val = str(resolved.get("filename") or "")
                if not resolved.get("ok") or resolved.get("requires_browser"):
                    return {
                        "ok": False,
                        "resolver": resolver_name,
                        "final_url": final_url,
                        "resolved_url": final_url,
                        "original_url": cleaned_url,
                        "cookie": cookie_val,
                        "requires_browser": bool(resolved.get("requires_browser", True)),
                        "error": resolved.get("error") or "Failed to resolve direct download URL.",
                    }

                self._ensure_download_manager_ready()
                handoff = self.send_to_fdm(final_url, cookie=cookie_val, filename=filename_val)
                response: Dict[str, Any] = {
                    "ok": bool(handoff.get("ok")),
                    "resolver": resolver_name,
                    "final_url": final_url,
                    "resolved_url": final_url,
                    "original_url": cleaned_url,
                    "cookie": cookie_val,
                    "cookie_passed": bool(handoff.get("cookie_passed", False)),
                    "requires_browser": False,
                    "error": handoff.get("error") or None,
                    "message": handoff.get("message", ""),
                    "fdm_path": handoff.get("fdm_path", ""),
                    "manager_name": handoff.get("manager_name", ""),
                }
                if handoff.get("crawljob_path"):
                    response["crawljob_path"] = handoff["crawljob_path"]
                for extra_key in ("auth_token", "headers", "filename"):
                    if extra_key in resolved:
                        response[extra_key] = resolved[extra_key]
                return response

            # 2. Fallback for unregistered domains: follow HTTP redirects & inspect Content-Type
            try:
                resolved_url, status_code, content_type = self._probe_http_url(
                    cleaned_url,
                    referer=referer,
                )
            except Exception as exc:
                msg = f"Failed to resolve URL '{cleaned_url}': {exc}"
                logger.error("resolve_and_download probe error: %s", msg)
                return {
                    "ok": False,
                    "resolver": "http_probe",
                    "final_url": cleaned_url,
                    "resolved_url": cleaned_url,
                    "original_url": cleaned_url,
                    "status_code": 0,
                    "content_type": "",
                    "requires_browser": False,
                    "error": msg,
                }

            mime_type = content_type.split(";", 1)[0].strip().lower()
            is_html = mime_type in ("text/html", "application/xhtml+xml")

            logger.info(
                "Resolved URL '%s' -> '%s' (HTTP %d, Content-Type='%s')",
                cleaned_url,
                resolved_url,
                status_code,
                content_type,
            )

            if is_html:
                return {
                    "ok": True,
                    "resolver": "browser_fallback",
                    "final_url": resolved_url,
                    "resolved_url": resolved_url,
                    "original_url": cleaned_url,
                    "status_code": status_code,
                    "content_type": content_type,
                    "requires_browser": True,
                    "error": None,
                    "message": (
                        f"URL resolved to an HTML page (HTTP {status_code}); "
                        "open in browser to continue."
                    ),
                }

            if status_code >= 400:
                return {
                    "ok": False,
                    "resolver": "http_probe",
                    "final_url": resolved_url,
                    "resolved_url": resolved_url,
                    "original_url": cleaned_url,
                    "status_code": status_code,
                    "content_type": content_type,
                    "requires_browser": status_code in (401, 403, 429, 503),
                    "error": f"Server returned HTTP {status_code} for '{resolved_url}'.",
                }

            self._ensure_download_manager_ready()
            handoff = self.send_to_fdm(resolved_url)
            return {
                "ok": bool(handoff.get("ok")),
                "resolver": "http_direct",
                "final_url": resolved_url,
                "resolved_url": resolved_url,
                "original_url": cleaned_url,
                "status_code": status_code,
                "content_type": content_type,
                "requires_browser": False,
                "error": handoff.get("error") or None,
                "message": handoff.get("message", ""),
                "fdm_path": handoff.get("fdm_path", ""),
                "manager_name": handoff.get("manager_name", ""),
            }

    def _resolve_download_target(self, url: str, filename: str = "") -> Tuple[str, str]:
        """Resolve a display name and target local file path in download_dir."""
        dl_dir = str(self._config.get("download_dir") or "").strip()
        if not dl_dir:
            dl_dir = os.path.join(os.path.expanduser("~"), "Downloads")

        chosen_name = str(filename or "").strip()
        if not chosen_name:
            parsed = urllib.parse.urlparse(url)
            tail = urllib.parse.unquote(os.path.basename(parsed.path or "")).strip()
            chosen_name = tail or "download.bin"

        # Sanitize Windows-disallowed filename characters
        safe_name = re.sub(r'[<>:"/\\|?*]+', "_", chosen_name).strip(" .") or "download.bin"
        return chosen_name, os.path.normpath(os.path.join(dl_dir, safe_name))

    def send_to_fdm(
        self,
        url: str,
        cookie: str = "",
        filename: str = "",
    ) -> Dict[str, Any]:
        with self._lock:
            self.initialize()
            valid, result = self._validate_download_url(url)
            if not valid:
                logger.warning("Rejected invalid URL for download manager: %s", result)
                return {"ok": False, "error": result}

            dm_info = self._serialize_manager()
            exe_path = dm_info["exe_path"]
            dm_name = dm_info["name"]
            args_template = dm_info["args_template"]

            if not exe_path or not os.path.isfile(exe_path):
                msg = (
                    f"{dm_name} executable not found"
                    f"{f' at {exe_path}' if exe_path else ''}. "
                    "Open Steam External DL -> Download Manager settings to search or browse for your download manager."
                )
                logger.error("send_to_fdm failed: %s", msg)
                return {"ok": False, "error": msg, "fdm_path": exe_path, "manager_name": dm_name}

            try:
                launch_meta = self._launch_download_manager(
                    exe_path,
                    args_template,
                    result,
                    cookie=cookie,
                    filename=filename,
                )
                dl_name, target_path = self._resolve_download_target(result, filename=filename)
                dl_id = hashlib.sha1(f"{result}|{target_path}".encode("utf-8", errors="ignore")).hexdigest()[:12]
                tracked = tracker.register_download(
                    dl_id=dl_id,
                    name=dl_name,
                    file_path=target_path,
                    total_bytes=0,
                    url=result,
                )
                logger.info(
                    "Sent download URL to %s (%s, cookie_passed=%s): %s",
                    dm_name,
                    exe_path,
                    launch_meta.get("cookie_passed", False),
                    result,
                )
                payload: Dict[str, Any] = {
                    "ok": True,
                    "message": f"Download sent to {dm_name}.",
                    "url": result,
                    "dl_id": dl_id,
                    "file_path": target_path,
                    "tracked": tracked,
                    "cookie": cookie,
                    "cookie_passed": bool(launch_meta.get("cookie_passed", False)),
                    "fdm_path": exe_path,
                    "manager_name": dm_name,
                }
                if launch_meta.get("crawljob_path"):
                    payload["crawljob_path"] = launch_meta["crawljob_path"]
                return payload
            except OSError as exc:
                msg = f"Failed to launch {dm_name}: {exc}"
                logger.error("Download manager Popen error: %s", exc)
                return {"ok": False, "error": msg, "fdm_path": exe_path, "manager_name": dm_name}

    def send_batch_to_fdm(self, urls: Union[List[str], str]) -> Dict[str, Any]:
        with self._lock:
            self.initialize()

            parsed_urls: List[str] = []
            if isinstance(urls, str):
                stripped = urls.strip()
                if stripped.startswith("["):
                    try:
                        decoded = json.loads(stripped)
                        if isinstance(decoded, list):
                            parsed_urls = [str(u) for u in decoded]
                    except json.JSONDecodeError:
                        parsed_urls = [stripped]
                elif stripped:
                    parsed_urls = [stripped]
            elif isinstance(urls, list):
                parsed_urls = [str(u) for u in urls]

            if not parsed_urls:
                return {"ok": False, "error": "No download URLs provided."}

            dm_info = self._serialize_manager()
            exe_path = dm_info["exe_path"]
            dm_name = dm_info["name"]
            args_template = dm_info["args_template"]

            if not exe_path or not os.path.isfile(exe_path):
                msg = (
                    f"{dm_name} executable not found"
                    f"{f' at {exe_path}' if exe_path else ''}. "
                    "Open Steam External DL -> Download Manager settings to search or browse for your download manager."
                )
                logger.error("send_batch_to_fdm failed: %s", msg)
                return {"ok": False, "error": msg, "fdm_path": exe_path, "manager_name": dm_name}

            sent_count = 0
            failed: List[Dict[str, str]] = []

            for raw_url in parsed_urls:
                valid, cleaned_or_err = self._validate_download_url(raw_url)
                if not valid:
                    failed.append({"url": raw_url, "error": cleaned_or_err})
                    continue
                try:
                    self._launch_download_manager(exe_path, args_template, cleaned_or_err)
                    dl_name, target_path = self._resolve_download_target(cleaned_or_err)
                    dl_id = hashlib.sha1(f"{cleaned_or_err}|{target_path}".encode("utf-8", errors="ignore")).hexdigest()[:12]
                    tracker.register_download(
                        dl_id=dl_id,
                        name=dl_name,
                        file_path=target_path,
                        total_bytes=0,
                        url=cleaned_or_err,
                    )
                    sent_count += 1
                    logger.info(
                        "Sent batch URL %d/%d to %s: %s",
                        sent_count,
                        len(parsed_urls),
                        dm_name,
                        cleaned_or_err,
                    )
                except OSError as exc:
                    logger.error("Batch Popen error for '%s': %s", cleaned_or_err, exc)
                    failed.append({"url": cleaned_or_err, "error": str(exc)})

            ok = sent_count > 0
            return {
                "ok": ok,
                "sent_count": sent_count,
                "total": len(parsed_urls),
                "failed": failed,
                "fdm_path": exe_path,
                "manager_name": dm_name,
                "message": (
                    f"Sent {sent_count} download link(s) to {dm_name}."
                    if ok
                    else f"Failed to send download links to {dm_name}."
                ),
                "error": "" if ok else (failed[0]["error"] if failed else "Unknown error."),
            }


tracker = FDMDownloadTracker()
_manager = ExternalDownloadManager()
aria2 = Aria2Manager(lambda: _manager._config, plugin_dir=PLUGIN_DIR)


def start_aria2_download(
    url: str,
    filename: Optional[str] = None,
    dir: Optional[str] = None,  # noqa: A002
) -> Dict[str, Any]:
    """Ensure the local aria2c daemon is running and queue the download URI."""
    _manager.initialize()
    return aria2.add_uri(url=url, filename=filename, dir=dir)


# ---------------------------------------------------------------------------
# Module-Level RPC Exports (callable from Millennium Frontend & WebKit)
# ---------------------------------------------------------------------------

def get_config() -> str:
    return _json_response(_manager.get_config())


def set_theme(theme: str = "auto") -> str:
    return _json_response(_manager.set_theme(theme))


def detect_fdm() -> str:
    return _json_response(_manager.detect_fdm())


def set_fdm_path(fdm_path: str = "") -> str:
    return _json_response(_manager.set_fdm_path(fdm_path))


def search_download_managers() -> str:
    return _json_response(_manager.search_download_managers())


def set_download_manager(
    exe_path: str = "",
    name: str = "",
    args_template: str = "",
    manager_id: str = "",
) -> str:
    return _json_response(
        _manager.set_download_manager(
            exe_path=exe_path,
            name=name,
            args_template=args_template,
            manager_id=manager_id,
        )
    )


def browse_source_files() -> str:
    return _json_response(_manager.browse_source_files())


def browse_download_manager_exe() -> str:
    return _json_response(_manager.browse_download_manager_exe())


def open_sources_folder() -> str:
    return _json_response(_manager.open_sources_folder())


def add_source(path_or_url: str = "") -> str:
    return _json_response(_manager.add_source(path_or_url))


def remove_source(id: str = "") -> str:  # noqa: A002
    return _json_response(_manager.remove_source(id))


def toggle_source(id: str = "", enabled: bool = True) -> str:  # noqa: A002
    return _json_response(_manager.toggle_source(id, enabled))


def refresh_sources(id: Optional[str] = None) -> str:  # noqa: A002
    return _json_response(_manager.refresh_sources(id))


def rescan_local_sources() -> str:
    return _json_response(_manager.rescan_local_sources())


def get_sources_for_game(game_title: str = "") -> str:
    return _json_response(_manager.get_sources_for_game(game_title))


def resolve_and_download(url: str = "", referer: Optional[str] = None) -> str:
    return _json_response(_manager.resolve_and_download(url=url, referer=referer))


def send_to_fdm(url: str = "") -> str:
    return _json_response(_manager.send_to_fdm(url))


def send_batch_to_fdm(urls: Union[List[str], str] = "") -> str:
    return _json_response(_manager.send_batch_to_fdm(urls))


def get_fdm_downloads() -> List[Dict[str, Any]]:
    return tracker.get_snapshot()


def aria2_add_download(
    url: str = "",
    filename: Optional[str] = None,
    dir: Optional[str] = None,  # noqa: A002
    payload: Optional[str] = None,
) -> str:
    if payload:
        try:
            decoded = json.loads(payload)
            if isinstance(decoded, dict):
                url = str(decoded.get("url") or url)
                filename = decoded.get("filename") or filename
                dir = decoded.get("dir") or dir
        except (ValueError, TypeError):
            pass
    return _json_response(start_aria2_download(url=url, filename=filename, dir=dir))


def aria2_get_downloads() -> List[Dict[str, Any]]:
    return aria2.get_downloads()


def aria2_pause(gid: str = "", payload: Optional[str] = None) -> str:
    if payload:
        try:
            decoded = json.loads(payload)
            if isinstance(decoded, dict):
                gid = str(decoded.get("gid") or gid)
        except (ValueError, TypeError):
            pass
    return _json_response(aria2.pause(gid))


def aria2_resume(gid: str = "", payload: Optional[str] = None) -> str:
    if payload:
        try:
            decoded = json.loads(payload)
            if isinstance(decoded, dict):
                gid = str(decoded.get("gid") or gid)
        except (ValueError, TypeError):
            pass
    return _json_response(aria2.resume(gid))


def _get_torbox_api_key() -> str:
    """Resolve TorBox API key from config.json (debrid.api_key or torbox_api_key)."""
    _manager.initialize()
    cfg = _manager._config
    top_key = str(cfg.get("torbox_api_key") or "").strip()
    if top_key:
        return top_key
    debrid = cfg.get("debrid")
    if isinstance(debrid, dict):
        provider = str(debrid.get("provider") or "").strip().lower()
        key = str(debrid.get("api_key") or "").strip()
        if provider == "torbox" and key:
            return key
    return ""


def _get_torbox_add_only_if_cached() -> bool:
    _manager.initialize()
    cfg = _manager._config
    if cfg.get("add_only_if_cached") is True:
        return True
    debrid = cfg.get("debrid")
    if isinstance(debrid, dict) and debrid.get("add_only_if_cached") is True:
        return True
    return False


def check_torbox_cache(
    items: Optional[Union[List[str], str]] = None,
    payload: Optional[str] = None,
) -> str:
    """
    Millennium RPC callable: accepts magnet links or BTIH hashes, queries TorBox
    checkcached in batches of 100 with a 45-minute TTL cache, and returns `{hash: bool}`.
    Silently returns `{}` if no TorBox API key is configured.
    """
    raw_items: Any = items
    if payload is not None:
        try:
            decoded = json.loads(payload)
            if isinstance(decoded, dict):
                raw_items = decoded.get("items") or decoded.get("hashes") or decoded.get("value") or []
            elif isinstance(decoded, list):
                raw_items = decoded
        except Exception:
            pass
    elif isinstance(items, str):
        stripped = items.strip()
        if stripped.startswith("[") or stripped.startswith("{"):
            try:
                decoded = json.loads(stripped)
                if isinstance(decoded, dict):
                    raw_items = decoded.get("items") or decoded.get("hashes") or []
                elif isinstance(decoded, list):
                    raw_items = decoded
            except Exception:
                raw_items = [stripped]
        elif stripped:
            raw_items = [stripped]

    if not isinstance(raw_items, list):
        return _json_dumps({})

    api_key = _get_torbox_api_key()
    if not api_key:
        return _json_dumps({})

    hashes: List[str] = []
    for entry in raw_items:
        btih = extract_btih(str(entry or ""))
        if btih:
            hashes.append(btih)

    if not hashes:
        return _json_dumps({})

    result = check_torbox_cached(hashes, api_key)
    return _json_dumps(result)


def torbox_create_torrent(
    magnet: str,
    add_only_if_cached: Optional[bool] = None,
) -> Dict[str, Any]:
    """
    Add a magnet link to TorBox via /v1/api/torrents/createtorrent,
    respecting the optional `add_only_if_cached` config flag.
    """
    api_key = _get_torbox_api_key()
    if not api_key:
        return {"ok": False, "error": "TorBox API key is not configured."}

    clean_magnet = str(magnet or "").strip()
    if not clean_magnet.lower().startswith("magnet:"):
        return {"ok": False, "error": "TorBox createtorrent requires a magnet: URI."}

    only_cached = (
        bool(add_only_if_cached)
        if add_only_if_cached is not None
        else _get_torbox_add_only_if_cached()
    )

    boundary = "----SEDLTorBoxBoundary7MA4YWxkTrZu0gW"
    fields = [
        ("magnet", clean_magnet),
        ("seed", "1"),
        ("allow_zip", "true"),
    ]
    if only_cached:
        fields.append(("add_only_if_cached", "true"))

    chunks = []
    for k, v in fields:
        chunks.append(
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="{k}"\r\n\r\n'
            f"{v}\r\n"
        )
    chunks.append(f"--{boundary}--\r\n")
    body = "".join(chunks).encode("utf-8")

    req = urllib.request.Request(
        "https://api.torbox.app/v1/api/torrents/createtorrent",
        data=body,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": f"multipart/form-data; boundary={boundary}",
            "Accept": "application/json",
            "User-Agent": REMOTE_USER_AGENT,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            parsed = json.loads(resp.read().decode("utf-8", errors="replace"))
        if not isinstance(parsed, dict) or parsed.get("success") is False:
            return {
                "ok": False,
                "error": str(parsed.get("detail") or parsed.get("error") or "TorBox rejected torrent."),
            }
        data = parsed.get("data") if isinstance(parsed.get("data"), dict) else {}
        return {
            "ok": True,
            "job_id": str(data.get("torrent_id") or data.get("queued_id") or data.get("id") or ""),
            "detail": str(parsed.get("detail") or ""),
            "add_only_if_cached": only_cached,
        }
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


def set_download_dir(download_dir: str = "", payload: Optional[str] = None) -> str:
    if payload:
        try:
            parsed = json.loads(payload)
            if isinstance(parsed, dict):
                download_dir = str(parsed.get("download_dir") or parsed.get("dir") or download_dir)
        except Exception:
            pass
    return _json_dumps(_manager.set_download_dir(download_dir))


def browse_download_folder() -> str:
    return _json_dumps(_manager.browse_download_folder())


def aria2_remove(gid: str = "", payload: Optional[str] = None) -> str:
    if payload:
        try:
            decoded = json.loads(payload)
            if isinstance(decoded, dict):
                gid = str(decoded.get("gid") or gid)
        except (ValueError, TypeError):
            pass
    return _json_response(aria2.remove(gid))


# ---------------------------------------------------------------------------
# Millennium Plugin Lifecycle Class
# ---------------------------------------------------------------------------

class Plugin:
    def _front_end_loaded(self) -> None:
        logger.info("Frontend reported loaded for %s.", PLUGIN_NAME)

    def _load(self) -> None:
        logger.info("Loading %s backend from %s", PLUGIN_NAME, PLUGIN_DIR)
        _manager.initialize()

        webkit_bundle = os.path.join(PLUGIN_DIR, "public", "store-inject.js")
        if os.path.isfile(webkit_bundle) and hasattr(Millennium, "add_browser_js"):
            try:
                Millennium.add_browser_js("public/store-inject.js")  # type: ignore
                logger.info("Registered WebKit store injector: public/store-inject.js")
            except TypeError:
                try:
                    Millennium.add_browser_js(
                        "public/store-inject.js",
                        r"https://store\.steampowered\.com/app/.*",
                    )  # type: ignore
                    logger.info("Registered WebKit store injector with store URL filter.")
                except Exception as exc:
                    logger.warning("Failed to register WebKit script with Millennium: %s", exc)
            except Exception as exc:
                logger.warning("Failed to register WebKit script with Millennium: %s", exc)

        Millennium.ready()

    def _unload(self) -> None:
        logger.info("Unloading %s backend.", PLUGIN_NAME)
        tracker.stop()
        aria2.shutdown()

    def get_config(self) -> str:
        return get_config()

    def set_theme(self, theme: str = "auto") -> str:
        return set_theme(theme)

    def detect_fdm(self) -> str:
        return detect_fdm()

    def set_fdm_path(self, fdm_path: str = "") -> str:
        return set_fdm_path(fdm_path)

    def search_download_managers(self) -> str:
        return search_download_managers()

    def set_download_manager(
        self,
        exe_path: str = "",
        name: str = "",
        args_template: str = "",
        manager_id: str = "",
    ) -> str:
        return set_download_manager(
            exe_path=exe_path,
            name=name,
            args_template=args_template,
            manager_id=manager_id,
        )

    def browse_source_files(self) -> str:
        return browse_source_files()

    def browse_download_manager_exe(self) -> str:
        return browse_download_manager_exe()

    def open_sources_folder(self) -> str:
        return open_sources_folder()

    def add_source(self, path_or_url: str = "") -> str:
        return add_source(path_or_url)

    def remove_source(self, id: str = "") -> str:  # noqa: A002
        return remove_source(id)

    def toggle_source(self, id: str = "", enabled: bool = True) -> str:  # noqa: A002
        return toggle_source(id, enabled)

    def refresh_sources(self, id: Optional[str] = None) -> str:  # noqa: A002
        return refresh_sources(id)

    def rescan_local_sources(self) -> str:
        return rescan_local_sources()

    def get_sources_for_game(self, game_title: str = "") -> str:
        return get_sources_for_game(game_title)

    def resolve_and_download(self, url: str = "", referer: Optional[str] = None) -> str:
        return resolve_and_download(url=url, referer=referer)

    def send_to_fdm(self, url: str = "") -> str:
        return send_to_fdm(url)

    def send_batch_to_fdm(self, urls: Union[List[str], str] = "") -> str:
        return send_batch_to_fdm(urls)

    def get_fdm_downloads(self) -> List[Dict[str, Any]]:
        return get_fdm_downloads()

    def aria2_add_download(
        self,
        url: str = "",
        filename: Optional[str] = None,
        dir: Optional[str] = None,  # noqa: A002
        payload: Optional[str] = None,
    ) -> str:
        return aria2_add_download(url=url, filename=filename, dir=dir, payload=payload)

    def aria2_get_downloads(self) -> List[Dict[str, Any]]:
        return aria2_get_downloads()

    def aria2_pause(self, gid: str = "", payload: Optional[str] = None) -> str:
        return aria2_pause(gid=gid, payload=payload)

    def aria2_resume(self, gid: str = "", payload: Optional[str] = None) -> str:
        return aria2_resume(gid=gid, payload=payload)

    def aria2_remove(self, gid: str = "", payload: Optional[str] = None) -> str:
        return aria2_remove(gid=gid, payload=payload)

    def set_download_dir(self, download_dir: str = "", payload: Optional[str] = None) -> str:
        return set_download_dir(download_dir=download_dir, payload=payload)

    def browse_download_folder(self) -> str:
        return browse_download_folder()

    def check_torbox_cache(
        self,
        items: Optional[Union[List[str], str]] = None,
        payload: Optional[str] = None,
    ) -> str:
        return check_torbox_cache(items=items, payload=payload)
