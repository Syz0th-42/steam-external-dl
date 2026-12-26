"""
Steam External DL - Local aria2c Daemon & JSON-RPC Manager
Manages a silent local aria2c RPC daemon (http://127.0.0.1:6800/jsonrpc)
using Python standard library only (urllib.request + subprocess).
"""

from __future__ import annotations

import json
import logging
import os
import shutil
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Callable, Dict, List, Optional, Tuple, Union

logger = logging.getLogger("steam-external-dl")

ARIA2_RPC_PORT = 6800
ARIA2_RPC_URL = f"http://127.0.0.1:{ARIA2_RPC_PORT}/jsonrpc"
ARIA2_RPC_TIMEOUT_SECONDS = 5
ARIA2_STARTUP_WAIT_SECONDS = 3.5


class Aria2Manager:
    """Manages an aria2c JSON-RPC daemon and exposes normalized download operations."""

    def __init__(
        self,
        config: Union[Dict[str, Any], Callable[[], Dict[str, Any]]],
        plugin_dir: Optional[str] = None,
    ) -> None:
        self._config_source = config
        self._plugin_dir = (
            os.path.abspath(plugin_dir)
            if plugin_dir
            else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        )
        self._lock = threading.RLock()
        self._process: Optional[subprocess.Popen[bytes]] = None
        self._spawned_by_plugin = False
        self._rpc_id = 0

    def _get_config(self) -> Dict[str, Any]:
        if callable(self._config_source):
            cfg = self._config_source()
            return cfg if isinstance(cfg, dict) else {}
        return self._config_source if isinstance(self._config_source, dict) else {}

    def _get_default_download_dir(self) -> str:
        cfg = self._get_config()
        raw = str(cfg.get("download_dir") or "").strip()
        if raw:
            return os.path.normpath(os.path.expandvars(os.path.expanduser(raw)))
        return os.path.join(os.path.expanduser("~"), "Downloads")

    def _resolve_aria2_executable(self) -> str:
        """Locate aria2c.exe via config.json aria2_path, plugin folder, or system PATH."""
        cfg = self._get_config()
        configured = str(cfg.get("aria2_path") or "").strip().strip('"').strip("'")

        candidates: List[str] = []
        if configured:
            expanded = os.path.expandvars(os.path.expanduser(configured))
            if os.path.isabs(expanded):
                candidates.append(expanded)
            else:
                candidates.append(os.path.join(self._plugin_dir, expanded))
                found_cfg = shutil.which(expanded)
                if found_cfg:
                    candidates.append(found_cfg)

        # Plugin directory & common local paths
        candidates.extend([
            os.path.join(self._plugin_dir, "aria2c.exe"),
            os.path.join(self._plugin_dir, "bin", "aria2c.exe"),
            os.path.join(self._plugin_dir, "aria2c"),
            r"C:\Program Files\aria2\aria2c.exe",
        ])

        user_profile = os.environ.get("USERPROFILE")
        if user_profile:
            candidates.append(os.path.join(user_profile, "scoop", "shims", "aria2c.exe"))

        for binary in ("aria2c.exe", "aria2c"):
            found = shutil.which(binary)
            if found:
                candidates.append(found)

        for candidate in candidates:
            if candidate and os.path.isfile(candidate):
                return os.path.normpath(candidate)

        return ""

    def _rpc_call(
        self,
        method: str,
        params: Optional[List[Any]] = None,
        timeout: float = ARIA2_RPC_TIMEOUT_SECONDS,
    ) -> Any:
        with self._lock:
            self._rpc_id += 1
            req_id = f"sedl-{self._rpc_id}"

        payload = {
            "jsonrpc": "2.0",
            "id": req_id,
            "method": method,
            "params": params if params is not None else [],
        }
        body = json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(
            ARIA2_RPC_URL,
            data=body,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw = resp.read().decode("utf-8")
        except urllib.error.HTTPError as exc:
            err_body = ""
            try:
                err_body = exc.read().decode("utf-8", errors="replace")
                parsed_err = json.loads(err_body)
                if isinstance(parsed_err, dict) and isinstance(parsed_err.get("error"), dict):
                    raise RuntimeError(str(parsed_err["error"].get("message") or err_body)) from exc
            except (ValueError, OSError):
                pass
            raise RuntimeError(f"aria2 RPC HTTP {exc.code}: {err_body or exc.reason}") from exc
        except urllib.error.URLError as exc:
            raise ConnectionError(f"aria2 RPC unreachable: {exc.reason}") from exc

        decoded = json.loads(raw)
        if isinstance(decoded, dict) and "error" in decoded and decoded["error"]:
            err_obj = decoded["error"]
            msg = err_obj.get("message", str(err_obj)) if isinstance(err_obj, dict) else str(err_obj)
            raise RuntimeError(msg)
        return decoded.get("result") if isinstance(decoded, dict) else decoded

    def _is_daemon_alive(self) -> bool:
        try:
            res = self._rpc_call("aria2.getVersion", [], timeout=1.2)
            return isinstance(res, dict) and bool(res.get("version"))
        except Exception:
            return False

    def ensure_daemon(self) -> Tuple[bool, str]:
        """Ensure aria2c JSON-RPC daemon is listening on 127.0.0.1:6800."""
        with self._lock:
            if self._is_daemon_alive():
                return True, ""

            exe_path = self._resolve_aria2_executable()
            if not exe_path:
                msg = (
                    "aria2c.exe not found. Place aria2c.exe in the plugin folder "
                    f"({self._plugin_dir}), add it to PATH, or set 'aria2_path' in config.json."
                )
                logger.error(msg)
                return False, msg

            download_dir = self._get_default_download_dir()
            try:
                os.makedirs(download_dir, exist_ok=True)
            except OSError:
                pass

            cmd = [
                exe_path,
                "--enable-rpc",
                f"--rpc-listen-port={ARIA2_RPC_PORT}",
                "--rpc-listen-all=false",
                "--continue=true",
                "--file-allocation=none",
                "--stream-piece-selector=inorder",
                "--enable-http-pipelining=true",
                "--disk-cache=16M",
                "--min-split-size=10M",
                "--max-connection-per-server=8",
                "--split=8",
                "--content-disposition-default-utf8=true",
                "--auto-file-renaming=true",
                f"--dir={download_dir}",
            ]

            creation_flags = 0
            if sys.platform == "win32":
                creation_flags = (
                    getattr(subprocess, "CREATE_NO_WINDOW", 0x08000000)
                    | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0x00000200)
                )

            try:
                self._process = subprocess.Popen(
                    cmd,
                    stdin=subprocess.DEVNULL,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    close_fds=True,
                    creationflags=creation_flags,
                )
                self._spawned_by_plugin = True
                logger.info("Spawned aria2c RPC daemon (%s) with dir='%s'", exe_path, download_dir)
            except OSError as exc:
                msg = f"Failed to spawn aria2c ({exe_path}): {exc}"
                logger.error(msg)
                return False, msg

            deadline = time.time() + ARIA2_STARTUP_WAIT_SECONDS
            while time.time() < deadline:
                if self._process and self._process.poll() is not None:
                    msg = f"aria2c exited immediately with code {self._process.returncode}."
                    logger.error(msg)
                    return False, msg
                if self._is_daemon_alive():
                    return True, ""
                time.sleep(0.15)

            msg = f"Timed out waiting for aria2c JSON-RPC on 127.0.0.1:{ARIA2_RPC_PORT}."
            logger.error(msg)
            return False, msg

    def add_uri(
        self,
        url: str,
        filename: Optional[str] = None,
        dir: Optional[str] = None,  # noqa: A002
    ) -> Dict[str, Any]:
        """Queue a download URI in the aria2c daemon."""
        cleaned_url = str(url or "").strip()
        if not cleaned_url:
            return {"ok": False, "error": "Download URL is empty."}

        ready, err = self.ensure_daemon()
        if not ready:
            return {"ok": False, "error": err}

        opts: Dict[str, str] = {
            "file-allocation": "none",
            "stream-piece-selector": "inorder",
            "min-split-size": "10M",
        }
        target_dir = str(dir or "").strip() or self._get_default_download_dir()
        if target_dir:
            opts["dir"] = os.path.normpath(os.path.expandvars(os.path.expanduser(target_dir)))
        if filename and str(filename).strip():
            opts["out"] = str(filename).strip()

        try:
            gid = self._rpc_call("aria2.addUri", [[cleaned_url], opts])
            logger.info("Queued aria2 download gid=%s url=%s", gid, cleaned_url)
            return {
                "ok": True,
                "gid": str(gid),
                "url": cleaned_url,
                "dir": opts.get("dir", ""),
                "message": "Queued download in aria2c (Steam Queue).",
            }
        except Exception as exc:
            logger.error("aria2.addUri failed: %s", exc)
            return {"ok": False, "error": str(exc)}

    def pause(self, gid: str) -> Dict[str, Any]:
        clean_gid = str(gid or "").strip()
        if not clean_gid:
            return {"ok": False, "error": "Missing gid."}
        try:
            res = self._rpc_call("aria2.pause", [clean_gid])
            return {"ok": True, "gid": str(res or clean_gid)}
        except Exception:
            try:
                res = self._rpc_call("aria2.forcePause", [clean_gid])
                return {"ok": True, "gid": str(res or clean_gid)}
            except Exception as exc:
                logger.warning("aria2.pause failed for gid=%s: %s", clean_gid, exc)
                return {"ok": False, "gid": clean_gid, "error": str(exc)}

    def resume(self, gid: str) -> Dict[str, Any]:
        clean_gid = str(gid or "").strip()
        if not clean_gid:
            return {"ok": False, "error": "Missing gid."}
        try:
            res = self._rpc_call("aria2.unpause", [clean_gid])
            return {"ok": True, "gid": str(res or clean_gid)}
        except Exception as exc:
            logger.warning("aria2.unpause failed for gid=%s: %s", clean_gid, exc)
            return {"ok": False, "gid": clean_gid, "error": str(exc)}

    def remove(self, gid: str) -> Dict[str, Any]:
        clean_gid = str(gid or "").strip()
        if not clean_gid:
            return {"ok": False, "error": "Missing gid."}

        # Inspect status & file paths before removing so canceled partial downloads are cleaned up
        files_to_delete: List[str] = []
        try:
            info = self._rpc_call("aria2.tellStatus", [clean_gid, ["status", "files"]])
            if isinstance(info, dict):
                status = str(info.get("status") or "").lower()
                if status != "complete" and isinstance(info.get("files"), list):
                    for f in info["files"]:
                        if isinstance(f, dict) and f.get("path"):
                            fpath = os.path.normpath(str(f["path"]).strip())
                            if fpath:
                                files_to_delete.append(fpath)
                                files_to_delete.append(f"{fpath}.aria2")
        except Exception:
            pass

        removed_active = False
        last_err: Optional[str] = None

        for method in ("aria2.forceRemove", "aria2.remove"):
            try:
                self._rpc_call(method, [clean_gid])
                removed_active = True
                break
            except Exception as exc:
                last_err = str(exc)

        # Also purge stopped/completed/errored result entry so it disappears from tellStopped
        removed_result = False
        try:
            self._rpc_call("aria2.removeDownloadResult", [clean_gid])
            removed_result = True
        except Exception as exc:
            if not removed_active:
                last_err = str(exc)

        if removed_active or removed_result:
            deleted_count = 0
            if files_to_delete:
                time.sleep(0.2)
                for fpath in files_to_delete:
                    for attempt in range(4):
                        if not os.path.isfile(fpath):
                            break
                        try:
                            os.remove(fpath)
                            deleted_count += 1
                            logger.info("Deleted canceled partial file: %s", fpath)
                            break
                        except OSError:
                            if attempt < 3:
                                time.sleep(0.25)
            return {"ok": True, "gid": clean_gid, "deleted_files": deleted_count}
        logger.warning("aria2.remove failed for gid=%s: %s", clean_gid, last_err)
        return {"ok": False, "gid": clean_gid, "error": last_err or "Failed to remove download."}

    @staticmethod
    def _extract_name(raw_item: Dict[str, Any]) -> str:
        bt = raw_item.get("bittorrent")
        if isinstance(bt, dict):
            info = bt.get("info")
            if isinstance(info, dict) and info.get("name"):
                return str(info["name"]).strip()

        files = raw_item.get("files")
        if isinstance(files, list) and files:
            first = files[0]
            if isinstance(first, dict):
                path = str(first.get("path") or "").strip()
                if path:
                    base = os.path.basename(path.replace("\\", "/"))
                    if base:
                        return base
                uris = first.get("uris")
                if isinstance(uris, list) and uris and isinstance(uris[0], dict):
                    uri = str(uris[0].get("uri") or "").strip()
                    if uri:
                        tail = urllib.parse.unquote(
                            os.path.basename(urllib.parse.urlparse(uri).path or "")
                        ).strip()
                        if tail:
                            return tail

        return f"Download {raw_item.get('gid', '')}".strip()

    @classmethod
    def _normalize_item(cls, raw_item: Dict[str, Any]) -> Dict[str, Any]:
        gid = str(raw_item.get("gid") or "")
        status = str(raw_item.get("status") or "waiting").lower()
        total_bytes = int(raw_item.get("totalLength") or 0)
        completed_bytes = int(raw_item.get("completedLength") or 0)
        speed_bps = int(raw_item.get("downloadSpeed") or 0)

        if status == "complete":
            progress = 100.0
            if total_bytes <= 0 and completed_bytes > 0:
                total_bytes = completed_bytes
            speed_bps = 0
        elif total_bytes > 0:
            progress = min(99.9, round((completed_bytes / total_bytes) * 100.0, 2))
        else:
            progress = 0.0

        return {
            "gid": gid,
            "name": cls._extract_name(raw_item),
            "status": status,
            "total_bytes": total_bytes,
            "completed_bytes": completed_bytes,
            "speed_bps": speed_bps,
            "progress": progress,
        }

    def get_downloads(self) -> List[Dict[str, Any]]:
        """Query tellActive, tellWaiting, and tellStopped and return normalized download items."""
        if not self._is_daemon_alive():
            return []

        fields = [
            "gid",
            "status",
            "totalLength",
            "completedLength",
            "downloadSpeed",
            "files",
            "bittorrent",
        ]

        combined: List[Dict[str, Any]] = []
        seen_gids: set[str] = set()

        queries: Tuple[Tuple[str, List[Any]], ...] = (
            ("aria2.tellActive", [fields]),
            ("aria2.tellWaiting", [0, 50, fields]),
            ("aria2.tellStopped", [0, 20, fields]),
        )

        for method, params in queries:
            try:
                rows = self._rpc_call(method, params, timeout=2.5)
            except Exception as exc:
                logger.debug("%s failed: %s", method, exc)
                continue
            if not isinstance(rows, list):
                continue
            for row in rows:
                if not isinstance(row, dict):
                    continue
                gid = str(row.get("gid") or "")
                if not gid or gid in seen_gids:
                    continue
                # Skip removed entries
                if str(row.get("status") or "").lower() == "removed":
                    continue
                seen_gids.add(gid)
                combined.append(self._normalize_item(row))

        return combined

    def shutdown(self) -> None:
        """Terminate the aria2c daemon cleanly if this plugin spawned it."""
        with self._lock:
            if not self._spawned_by_plugin:
                return
            try:
                self._rpc_call("aria2.shutdown", [], timeout=1.5)
            except Exception:
                pass

            proc = self._process
            self._process = None
            self._spawned_by_plugin = False

            if proc is not None and proc.poll() is None:
                try:
                    proc.terminate()
                    proc.wait(timeout=3)
                except Exception:
                    try:
                        proc.kill()
                    except Exception:
                        pass
            logger.info("Shut down plugin-managed aria2c daemon.")
