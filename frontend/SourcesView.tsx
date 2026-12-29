/**
 * Steam External DL - Plugin Settings Panel
 * Tabbed management UI inside Millennium Settings & Store quick-settings modal:
 *   1. Download Sources (Browse .json, Open Folder, Rescan, Paste Path/URL, Search & Manage)
 *   2. Download Manager (Auto-Search PC for FDM/IDM/JDownloader/Motrix/etc., Browse .exe, CLI Args)
 *   3. Appearance (Auto, Vanilla Steam, SpaceTheme with live style previews)
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { callable } from "@steambrew/client";
import type {
  ActiveDebridJob,
  DebridConfig,
  DebridProvider,
  DebridStatusResponse,
  DetectedDownloadManager,
  DownloadManagerConfig,
  FdmActionResponse,
  GameSourcesResponse,
  HatchZipConfig,
  OpenMode,
  PluginConfigResponse,
  PluginUpdateCheckResponse,
  PluginUpdateInstallResponse,
  ResolveDownloadResponse,
  SourceRecord,
  ThemePreference,
} from "./matcher";
import { detectActiveTheme, injectStyles } from "./styles";
import { t } from "./i18n";
import { checkGithubUpdateFromFrontend, PLUGIN_CURRENT_VERSION } from "./updateNotifier";

const PLUGIN_ID = "steam-external-dl";

type IPCValue = string | number | boolean;
export type SettingsTab = "sources" | "manager" | "debrid" | "appearance";

interface WebkitMillenniumApi {
  callable?: (pluginName: string, route: string) => (params?: Record<string, IPCValue>) => Promise<unknown>;
  Millennium?: {
    callServerMethod?: (pluginName: string, methodName: string, kwargs?: Record<string, IPCValue>) => Promise<unknown>;
  };
}

interface MillenniumWindow {
  Millennium?: {
    callServerMethod?: (pluginName: string, methodName: string, kwargs?: Record<string, IPCValue>) => Promise<unknown>;
  };
  MILLENNIUM_API?: WebkitMillenniumApi;
}

/**
 * Unified RPC bridge that works across both Millennium v3 SteamUI (`@steambrew/client`)
 * and Steam Store WebKit (`.millennium/Dist/webkit.js` via `window.MILLENNIUM_API` / `window.Millennium`).
 *
 * Note:
 * - In SteamUI (`millennium-ttc`), `callable(route)` is compile-time transformed to `MILLENNIUM_API.callable(pluginName, route)`.
 * - In WebKit (esbuild), `callable` is shimmed to `undefined`, so we invoke `window.MILLENNIUM_API.callable(PLUGIN_ID, method)`
 *   or `callServerMethod(PLUGIN_ID, method, kwargs)` with `PLUGIN_ID` as the first argument.
 */
export async function callBackend<T>(
  method: string,
  kwargs?: Record<string, IPCValue>
): Promise<T> {
  const win = typeof window !== "undefined" ? (window as unknown as MillenniumWindow) : null;
  const hasArgs = Boolean(kwargs && Object.keys(kwargs).length > 0);
  const packedParams = hasArgs ? { payload: JSON.stringify(kwargs) } : undefined;
  let raw: unknown;

  if (typeof callable === "function") {
    if (packedParams) {
      const rpcFn = callable<[{ payload: string }], string>(method);
      raw = await rpcFn(packedParams);
    } else {
      const rpcFn = callable<[], string>(method);
      raw = await rpcFn();
    }
  } else if (win?.MILLENNIUM_API && typeof win.MILLENNIUM_API.callable === "function") {
    const rpcFn = win.MILLENNIUM_API.callable(PLUGIN_ID, method);
    raw = packedParams ? await rpcFn(packedParams) : await rpcFn();
  } else if (win?.MILLENNIUM_API?.Millennium && typeof win.MILLENNIUM_API.Millennium.callServerMethod === "function") {
    raw = await win.MILLENNIUM_API.Millennium.callServerMethod(PLUGIN_ID, method, packedParams ?? {});
  } else if (win?.Millennium && typeof win.Millennium.callServerMethod === "function") {
    raw = await win.Millennium.callServerMethod(PLUGIN_ID, method, packedParams ?? {});
  } else {
    throw new Error("Millennium backend bridge is unavailable in this context.");
  }

  if (typeof raw === "string") {
    try {
      return JSON.parse(raw) as T;
    } catch {
      return { ok: false, error: `Invalid JSON response from backend method '${method}'.` } as T;
    }
  }

  return (raw ?? { ok: false, error: "Empty response from backend." }) as T;
}

export const backendApi = {
  getConfig: () => callBackend<PluginConfigResponse>("get_config"),
  setTheme: (theme: ThemePreference) =>
    callBackend<{ ok: boolean; theme?: ThemePreference; error?: string }>("set_theme", { theme }),
  setOpenMode: (open_mode: OpenMode) =>
    callBackend<{ ok: boolean; open_mode?: OpenMode; error?: string }>("set_open_mode", { open_mode }),
  openUrlInBrowser: (url: string, mode: "steam_browser" | "external_browser") =>
    callBackend<{ ok: boolean; url?: string; mode?: string; message?: string; error?: string }>(
      "open_url_in_browser",
      { url, mode }
    ),
  detectFdm: () =>
    callBackend<{
      ok: boolean;
      fdm_path: string;
      fdm_found: boolean;
      download_manager?: DownloadManagerConfig;
      detected?: boolean;
      message?: string;
      error?: string;
    }>("detect_fdm"),
  setFdmPath: (fdm_path: string) =>
    callBackend<{
      ok: boolean;
      fdm_path: string;
      fdm_found: boolean;
      download_manager?: DownloadManagerConfig;
      message?: string;
      error?: string;
    }>("set_fdm_path", { fdm_path }),
  searchDownloadManagers: () =>
    callBackend<{
      ok: boolean;
      managers: DetectedDownloadManager[];
      active?: DownloadManagerConfig;
      message?: string;
      error?: string;
    }>("search_download_managers"),
  setDownloadManager: (params: {
    exe_path: string;
    name?: string;
    args_template?: string;
    manager_id?: string;
  }) =>
    callBackend<{
      ok: boolean;
      download_manager?: DownloadManagerConfig;
      fdm_path?: string;
      fdm_found?: boolean;
      message?: string;
      error?: string;
    }>("set_download_manager", {
      exe_path: params.exe_path,
      name: params.name ?? "",
      args_template: params.args_template ?? "{url}",
      manager_id: params.manager_id ?? "",
    }),
  browseSourceFiles: () =>
    callBackend<{
      ok: boolean;
      cancelled?: boolean;
      added?: number;
      errors?: string[];
      sources?: SourceRecord[];
      error?: string;
    }>("browse_source_files"),
  browseDownloadManagerExe: () =>
    callBackend<{
      ok: boolean;
      cancelled?: boolean;
      id?: string;
      name?: string;
      exe_path?: string;
      args_template?: string;
      error?: string;
    }>("browse_download_manager_exe"),
  openSourcesFolder: () =>
    callBackend<{ ok: boolean; sources_dir?: string; error?: string }>("open_sources_folder"),
  addSource: (path_or_url: string) =>
    callBackend<{
      ok: boolean;
      added_count?: number;
      source?: SourceRecord;
      sources?: SourceRecord[];
      error?: string;
    }>("add_source", { path_or_url }),
  removeSource: (id: string) =>
    callBackend<{
      ok: boolean;
      removed_id?: string;
      sources?: SourceRecord[];
      error?: string;
    }>("remove_source", { id }),
  toggleSource: (id: string, enabled: boolean) =>
    callBackend<{
      ok: boolean;
      source?: SourceRecord;
      sources?: SourceRecord[];
      error?: string;
    }>("toggle_source", { id, enabled }),
  refreshSources: (id?: string) =>
    callBackend<{
      ok: boolean;
      refreshed?: number;
      errors?: Array<{ id: string; name: string; error: string }>;
      sources?: SourceRecord[];
      error?: string;
    }>("refresh_sources", id ? { id } : {}),
  rescanLocalSources: () =>
    callBackend<{
      ok: boolean;
      added?: number;
      updated?: number;
      errors?: Array<{ file: string; error: string }>;
      sources_dir?: string;
      sources?: SourceRecord[];
      error?: string;
    }>("rescan_local_sources"),
  getSourcesForGame: (game_title: string, app_id?: string) =>
    callBackend<GameSourcesResponse>(
      "get_sources_for_game",
      app_id ? { game_title, app_id } : { game_title }
    ),
  setDebridConfig: (params: {
    provider: DebridProvider;
    api_key: string;
    auto_download: boolean;
    add_only_if_cached?: boolean;
  }) =>
    callBackend<{
      ok: boolean;
      debrid?: DebridConfig;
      message?: string;
      error?: string;
    }>("set_debrid_config", {
      provider: params.provider,
      api_key: params.api_key,
      auto_download: params.auto_download,
      add_only_if_cached: Boolean(params.add_only_if_cached),
    }),
  checkTorboxCache: (items: string[]) =>
    callBackend<Record<string, boolean>>("check_torbox_cache", {
      items: JSON.stringify(items),
    }),
  debridTestConnection: () =>
    callBackend<{
      ok: boolean;
      provider?: DebridProvider;
      username?: string;
      message?: string;
      error?: string;
    }>("debrid_test_connection"),
  debridAddTorrent: (params: { magnet: string; app_id?: string; title?: string }) =>
    callBackend<{
      ok: boolean;
      provider?: DebridProvider;
      provider_label?: string;
      job_id?: string;
      status?: string;
      cached?: boolean;
      job?: ActiveDebridJob;
      message?: string;
      error?: string;
    }>("debrid_add_torrent", {
      magnet: params.magnet,
      app_id: params.app_id ?? "",
      title: params.title ?? "",
    }),
  debridGetStatus: (params: { job_id: string; provider?: string; app_id?: string }) =>
    callBackend<DebridStatusResponse>("debrid_get_status", {
      job_id: params.job_id,
      provider: params.provider ?? "",
      app_id: params.app_id ?? "",
    }),
  debridDownloadReady: (params: {
    job_id: string;
    provider?: string;
    app_id?: string;
    dir?: string;
    game_title?: string;
    image_url?: string;
  }) =>
    callBackend<FdmActionResponse & { final_urls?: string[]; provider_label?: string }>(
      "debrid_download_ready",
      {
        job_id: params.job_id,
        provider: params.provider ?? "",
        app_id: params.app_id ?? "",
        dir: params.dir ?? "",
        game_title: params.game_title ?? "",
        image_url: params.image_url ?? "",
      }
    ),
  setDownloadDir: (download_dir: string) =>
    callBackend<{
      ok: boolean;
      download_dir?: string;
      download_dirs?: string[];
      message?: string;
      error?: string;
    }>("set_download_dir", { download_dir }),
  browseDownloadFolder: () =>
    callBackend<{
      ok: boolean;
      cancelled?: boolean;
      download_dir?: string;
      download_dirs?: string[];
      message?: string;
      error?: string;
    }>("browse_download_folder"),
  setHatchZipConfig: (params: { enabled: boolean; exe_path: string; keep_archive: boolean }) =>
    callBackend<{
      ok: boolean;
      hatchzip?: HatchZipConfig;
      message?: string;
      error?: string;
    }>("set_hatchzip_config", params),
  browseHatchZipExe: () =>
    callBackend<{
      ok: boolean;
      cancelled?: boolean;
      hatchzip?: HatchZipConfig;
      message?: string;
      error?: string;
    }>("browse_hatchzip_exe"),
  openDownloadFolder: (dir: string) =>
    callBackend<{ ok: boolean; dir?: string; error?: string }>("open_download_folder", { dir }),
  debridClearJob: (app_id: string) =>
    callBackend<{ ok: boolean; app_id?: string }>("debrid_clear_job", { app_id }),
  resolveAndDownload: (url: string, referer?: string) =>
    callBackend<ResolveDownloadResponse>(
      "resolve_and_download",
      referer ? { url, referer } : { url }
    ),
  sendToFdm: (url: string) => callBackend<FdmActionResponse>("send_to_fdm", { url }),
  sendBatchToFdm: (urls: string[]) =>
    callBackend<FdmActionResponse>("send_batch_to_fdm", { urls: JSON.stringify(urls) }),
  aria2AddDownload: (
    url: string,
    filename?: string,
    dir?: string,
    meta?: { app_id?: string; game_title?: string; image_url?: string }
  ) => {
    const params: Record<string, IPCValue> = { url };
    if (filename) params.filename = filename;
    if (dir) params.dir = dir;
    if (meta?.app_id) params.app_id = meta.app_id;
    if (meta?.game_title) params.game_title = meta.game_title;
    if (meta?.image_url) params.image_url = meta.image_url;
    return callBackend<{
      ok: boolean;
      gid?: string;
      url?: string;
      filename?: string;
      dir?: string;
      message?: string;
      error?: string;
    }>("aria2_add_download", params);
  },
  aria2GetDownloads: () => callBackend<unknown>("aria2_get_downloads"),
  aria2Pause: (gid: string) =>
    callBackend<{ ok: boolean; gid?: string; error?: string }>("aria2_pause", { gid }),
  aria2Resume: (gid: string) =>
    callBackend<{ ok: boolean; gid?: string; error?: string }>("aria2_resume", { gid }),
  aria2Remove: (gid: string) =>
    callBackend<{ ok: boolean; gid?: string; error?: string }>("aria2_remove", { gid }),
  checkPluginUpdate: (force = false) =>
    callBackend<PluginUpdateCheckResponse>("check_plugin_update", { force }),
  installPluginUpdate: (download_url?: string) =>
    callBackend<PluginUpdateInstallResponse>(
      "install_plugin_update",
      download_url ? { download_url } : {}
    ),
};

export interface SourcesViewProps {
  initialTab?: SettingsTab;
  onClose?: () => void;
  onConfigChanged?: (theme?: ThemePreference) => void;
}

interface BannerState {
  kind: "info" | "success" | "error";
  text: string;
}

const ARG_PRESETS = [
  { label: "Standard ({url})", value: "{url}" },
  { label: "IDM Prompt (/d {url} /n)", value: "/d {url} /n" },
  { label: "IDM Queue (/d {url} /a /n)", value: "/d {url} /a /n" },
];

function formatTimestamp(iso: string): string {
  if (!iso) return t("meta_never");
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return iso;
  return new Date(ts).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDiscoverySource(source: string): string {
  switch (source) {
    case "common_path":
      return "Standard install";
    case "registry_app_paths":
      return "Windows Registry";
    case "registry_uninstall":
      return "Installed Apps";
    case "system_path":
      return "System PATH";
    default:
      return "Detected";
  }
}

const RefreshIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
    <polyline points="21 3 21 9 15 9" />
  </svg>
);

const TrashIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const FolderIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const SearchIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const FilePlusIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="12" y1="18" x2="12" y2="12" />
    <line x1="9" y1="15" x2="15" y2="15" />
  </svg>
);

export const SourcesView: React.FC<SourcesViewProps> = ({
  initialTab = "sources",
  onClose,
  onConfigChanged,
}) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>(initialTab);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<ThemePreference>("auto");
  const [openMode, setOpenMode] = useState<OpenMode>("manager");
  const [detectedTheme, setDetectedTheme] = useState<"vanilla" | "spacetheme">("vanilla");
  const [sourcesDir, setSourcesDir] = useState("");
  const [downloadDir, setDownloadDir] = useState("");
  const [downloadDirs, setDownloadDirs] = useState<string[]>([]);
  const [sources, setSources] = useState<SourceRecord[]>([]);

  // Download Manager state
  const [managerId, setManagerId] = useState("fdm");
  const [managerName, setManagerName] = useState("Free Download Manager (FDM)");
  const [managerPath, setManagerPath] = useState("");
  const [managerArgs, setManagerArgs] = useState("{url}");
  const [managerFound, setManagerFound] = useState(false);
  const [detectedManagers, setDetectedManagers] = useState<DetectedDownloadManager[]>([]);
  const [hasSearchedManagers, setHasSearchedManagers] = useState(false);

  // Debrid state
  const [debridProvider, setDebridProvider] = useState<DebridProvider>("none");
  const [debridApiKey, setDebridApiKey] = useState("");
  const [debridAutoDownload, setDebridAutoDownload] = useState(true);
  const [debridOnlyIfCached, setDebridOnlyIfCached] = useState(false);
  const [debridConfigured, setDebridConfigured] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  // HatchZip auto-extraction state
  const [hzEnabled, setHzEnabled] = useState(true);
  const [hzExePath, setHzExePath] = useState("");
  const [hzFound, setHzFound] = useState(false);
  const [hzKeepArchive, setHzKeepArchive] = useState(false);

  // Inputs & UX state
  const [newSourceInput, setNewSourceInput] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [banner, setBanner] = useState<BannerState | null>(null);

  // GitHub Updater state
  const [pluginVersion, setPluginVersion] = useState("3.0.3");
  const [updateInfo, setUpdateInfo] = useState<PluginUpdateCheckResponse | null>(null);
  const [updateInstalledVer, setUpdateInstalledVer] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const applyManagerConfig = useCallback((dm?: DownloadManagerConfig, fallbackPath?: string, fallbackFound?: boolean) => {
    if (dm) {
      setManagerId(dm.id || "custom");
      setManagerName(dm.name || "Download Manager");
      setManagerPath(dm.exe_path || "");
      setManagerArgs(dm.args_template || "{url}");
      setManagerFound(Boolean(dm.found));
    } else if (fallbackPath !== undefined) {
      setManagerPath(fallbackPath);
      setManagerFound(Boolean(fallbackFound));
    }
  }, []);

  const loadConfig = useCallback(async () => {
    setLoading(true);
    let timeoutId: number | null = null;
    try {
      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutId = window.setTimeout(
          () => reject(new Error("Backend did not respond within 12s. Try restarting Steam or checking plugin logs.")),
          12000
        );
      });
      const res = await Promise.race([backendApi.getConfig(), timeoutPromise]);
      if (res.ok) {
        if (res.plugin_version) setPluginVersion(res.plugin_version);
        setTheme(res.theme || "auto");
        const rawMode = res.open_mode as string | undefined;
        setOpenMode(rawMode === "steam_browser" ? "aria2" : (res.open_mode || "manager"));
        applyManagerConfig(res.download_manager, res.fdm_path, res.fdm_found);
        if (res.debrid) {
          setDebridProvider(res.debrid.provider || "none");
          setDebridApiKey(res.debrid.api_key || "");
          setDebridAutoDownload(res.debrid.auto_download !== false);
          setDebridOnlyIfCached(Boolean(res.debrid.add_only_if_cached));
          setDebridConfigured(Boolean(res.debrid.configured));
        }
        if (res.hatchzip) {
          setHzEnabled(Boolean(res.hatchzip.enabled));
          setHzExePath(res.hatchzip.exe_path || res.hatchzip.resolved_exe || "");
          setHzFound(Boolean(res.hatchzip.found));
          setHzKeepArchive(Boolean(res.hatchzip.keep_archive));
        }
        setSourcesDir(res.sources_dir || "");
        setDownloadDir(res.download_dir || "");
        setDownloadDirs(Array.isArray(res.download_dirs) ? res.download_dirs : []);
        setSources(Array.isArray(res.sources) ? res.sources : []);
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to load plugin configuration." });
      }
    } catch (err) {
      setBanner({
        kind: "error",
        text: err instanceof Error ? err.message : "Failed to connect to backend.",
      });
    } finally {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      setLoading(false);
    }
  }, [applyManagerConfig]);

  useEffect(() => {
    const ownerDoc = rootRef.current?.ownerDocument || document;
    injectStyles(ownerDoc);
    if (ownerDoc !== document) {
      injectStyles(document);
    }
    setDetectedTheme(detectActiveTheme(ownerDoc));
    void loadConfig().then(() => {
      void checkGithubUpdateFromFrontend(PLUGIN_CURRENT_VERSION, false)
        .then((res) => {
          if (res && res.ok) {
            setUpdateInfo(res);
            if (res.current_version) setPluginVersion(res.current_version);
          }
        })
        .catch(() => {
          // Ignore offline/rate-limit errors silently
        });
    });
  }, [loadConfig]);

  const handleCheckUpdates = async () => {
    setBusyAction("check-update");
    try {
      let res = await checkGithubUpdateFromFrontend(pluginVersion, true);
      if (!res.ok) {
        res = await backendApi.checkPluginUpdate(true);
      }
      setUpdateInfo(res);
      if (res.ok) {
        if (res.current_version) setPluginVersion(res.current_version);
        if (res.update_available && res.latest_version) {
          setBanner({
            kind: "info",
            text: t("upd_available_title", { version: res.latest_version }),
          });
        } else {
          setBanner({
            kind: "success",
            text: t("upd_up_to_date", { version: res.current_version || pluginVersion }),
          });
        }
      } else {
        setBanner({ kind: "error", text: res.error || "Could not check GitHub for updates." });
      }
    } catch (err) {
      setBanner({
        kind: "error",
        text: err instanceof Error ? err.message : "Update check failed.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleInstallUpdate = async () => {
    setBusyAction("install-update");
    try {
      const res = await backendApi.installPluginUpdate(updateInfo?.download_url);
      if (res.ok) {
        const nextVer = res.new_version || updateInfo?.latest_version || pluginVersion;
        setUpdateInstalledVer(nextVer);
        setPluginVersion(nextVer);
        setUpdateInfo((prev) => (prev ? { ...prev, current_version: nextVer, update_available: false } : prev));
        setBanner({
          kind: "success",
          text: t("upd_done_restart", { version: nextVer }),
        });
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to install update." });
      }
    } catch (err) {
      setBanner({
        kind: "error",
        text: err instanceof Error ? err.message : "Failed to install update.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const filteredSources = useMemo(() => {
    const q = sourceFilter.trim().toLowerCase();
    if (!q) return sources;
    return sources.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.path_or_url.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q)
    );
  }, [sources, sourceFilter]);

  // ---- Sources Handlers ----

  const handleBrowseSourceFiles = async () => {
    setBusyAction("browse-sources");
    try {
      const res = await backendApi.browseSourceFiles();
      if (res.cancelled) return;
      if (res.sources) setSources(res.sources);
      if (res.ok) {
        const added = res.added ?? 0;
        const errNote = res.errors && res.errors.length > 0 ? ` (${res.errors.join("; ")})` : "";
        setBanner({
          kind: added > 0 ? "success" : "info",
          text: `Imported ${added} Hydra JSON source file(s).${errNote}`,
        });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Could not import selected JSON file(s)." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "File picker failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleOpenSourcesFolder = async () => {
    setBusyAction("open-folder");
    try {
      const res = await backendApi.openSourcesFolder();
      if (res.ok) {
        setBanner({
          kind: "info",
          text: `Opened sources folder in File Explorer. Drop .json files there and click Rescan Local Folder.`,
        });
      } else {
        setBanner({ kind: "error", text: res.error || "Could not open sources folder." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Failed to open folder." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddSource = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newSourceInput.trim();
    if (!trimmed) {
      setBanner({ kind: "error", text: "Paste a local .json file path or remote URL first." });
      return;
    }

    setBusyAction("add-source");
    try {
      const res = await backendApi.addSource(trimmed);
      if (res.ok) {
        setSources(res.sources || []);
        setNewSourceInput("");
        const msg =
          res.added_count && res.added_count > 1
            ? `Added ${res.added_count} Hydra JSON sources from folder.`
            : `Added source "${res.source?.name || "Source"}" (${res.source?.entry_count ?? 0} entries).`;
        setBanner({ kind: "success", text: msg });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to add source." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Failed to add source." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleRescanFolder = async () => {
    setBusyAction("rescan");
    try {
      const res = await backendApi.rescanLocalSources();
      if (res.ok) {
        setSources(res.sources || []);
        const added = res.added ?? 0;
        const updated = res.updated ?? 0;
        const errCount = res.errors?.length ?? 0;
        let msg = `Folder rescan complete: ${added} added, ${updated} updated.`;
        if (errCount > 0) {
          msg += ` Skipped ${errCount} invalid JSON file(s).`;
        }
        setBanner({ kind: errCount > 0 ? "info" : "success", text: msg });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Local folder rescan failed." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Rescan failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleSource = async (src: SourceRecord) => {
    setBusyAction(`toggle:${src.id}`);
    try {
      const res = await backendApi.toggleSource(src.id, !src.enabled);
      if (res.ok && res.sources) {
        setSources(res.sources);
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to toggle source." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Toggle failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleRefreshSource = async (sourceId?: string) => {
    setBusyAction(sourceId ? `refresh:${sourceId}` : "refresh-all");
    try {
      const res = await backendApi.refreshSources(sourceId);
      if (res.ok) {
        if (res.sources) setSources(res.sources);
        const errCount = res.errors?.length ?? 0;
        setBanner({
          kind: errCount > 0 ? "error" : "success",
          text:
            errCount > 0
              ? `Refreshed with ${errCount} error(s): ${res.errors?.[0]?.error || ""}`
              : `Refreshed ${res.refreshed ?? 0} source(s) successfully.`,
        });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Refresh failed." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Refresh failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleRemoveSource = async (src: SourceRecord) => {
    setBusyAction(`remove:${src.id}`);
    try {
      const res = await backendApi.removeSource(src.id);
      if (res.ok) {
        setSources(res.sources || []);
        setBanner({ kind: "info", text: `Removed source "${src.name}".` });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to remove source." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Remove failed." });
    } finally {
      setBusyAction(null);
    }
  };

  // ---- Download Manager Handlers ----

  const handleSearchManagers = async () => {
    setBusyAction("search-dm");
    try {
      const res = await backendApi.searchDownloadManagers();
      if (res.ok) {
        setDetectedManagers(Array.isArray(res.managers) ? res.managers : []);
        setHasSearchedManagers(true);
        setBanner({
          kind: res.managers && res.managers.length > 0 ? "success" : "info",
          text: res.message || `Found ${res.managers?.length ?? 0} download manager(s).`,
        });
      } else {
        setBanner({ kind: "error", text: res.error || "Download manager search failed." });
      }
    } catch (err) {
      setBanner({
        kind: "error",
        text: err instanceof Error ? err.message : "Failed to search for download managers.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSelectDetectedManager = async (dm: DetectedDownloadManager) => {
    setBusyAction(`select-dm:${dm.id}`);
    try {
      const res = await backendApi.setDownloadManager({
        exe_path: dm.exe_path,
        name: dm.name,
        args_template: dm.args_template,
        manager_id: dm.id,
      });
      if (res.ok) {
        applyManagerConfig(res.download_manager, res.fdm_path, res.fdm_found);
        setBanner({
          kind: res.download_manager?.found ? "success" : "error",
          text: res.message || `Selected ${dm.name}.`,
        });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to select download manager." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Selection failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleBrowseManagerExe = async () => {
    setBusyAction("browse-dm");
    try {
      const res = await backendApi.browseDownloadManagerExe();
      if (res.cancelled) return;
      if (res.ok && res.exe_path) {
        const saved = await backendApi.setDownloadManager({
          exe_path: res.exe_path,
          name: res.name || "",
          args_template: res.args_template || "{url}",
          manager_id: res.id || "custom",
        });
        if (saved.ok) {
          applyManagerConfig(saved.download_manager, saved.fdm_path, saved.fdm_found);
          setBanner({
            kind: saved.download_manager?.found ? "success" : "error",
            text: saved.message || `Selected ${res.name || res.exe_path}.`,
          });
          onConfigChanged?.();
        } else {
          setBanner({ kind: "error", text: saved.error || "Could not save selected executable." });
        }
      } else {
        setBanner({ kind: "error", text: res.error || "Could not pick executable." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Browse failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSaveManualManager = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setBusyAction("save-dm");
    try {
      const res = await backendApi.setDownloadManager({
        exe_path: managerPath,
        name: managerName,
        args_template: managerArgs,
        manager_id: managerId,
      });
      if (res.ok) {
        applyManagerConfig(res.download_manager, res.fdm_path, res.fdm_found);
        setBanner({
          kind: res.download_manager?.found ? "success" : "error",
          text: res.message || "Download manager settings saved.",
        });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to save download manager settings." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleBrowseDownloadFolder = async () => {
    setBusyAction("browse-dl-dir");
    try {
      const res = await backendApi.browseDownloadFolder();
      if (res.cancelled) return;
      if (res.ok && res.download_dir) {
        setDownloadDir(res.download_dir);
        if (Array.isArray(res.download_dirs)) setDownloadDirs(res.download_dirs);
        setBanner({ kind: "success", text: res.message || `Download folder set to ${res.download_dir}` });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Could not select download folder." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Folder picker failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSaveDownloadDir = async (targetDir?: string) => {
    const dirToSave = (targetDir ?? downloadDir).trim();
    if (!dirToSave) {
      setBanner({ kind: "error", text: "Enter or browse for a download folder path first." });
      return;
    }
    setBusyAction("save-dl-dir");
    try {
      const res = await backendApi.setDownloadDir(dirToSave);
      if (res.ok) {
        if (res.download_dir) setDownloadDir(res.download_dir);
        if (Array.isArray(res.download_dirs)) setDownloadDirs(res.download_dirs);
        setBanner({ kind: "success", text: res.message || `Download folder set to ${dirToSave}` });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to save download folder." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSaveHatchZip = async (overrides?: {
    enabled?: boolean;
    exe_path?: string;
    keep_archive?: boolean;
  }) => {
    setBusyAction("save-hz");
    try {
      const res = await backendApi.setHatchZipConfig({
        enabled: overrides?.enabled ?? hzEnabled,
        exe_path: (overrides?.exe_path ?? hzExePath).trim(),
        keep_archive: overrides?.keep_archive ?? hzKeepArchive,
      });
      if (res.ok && res.hatchzip) {
        setHzEnabled(res.hatchzip.enabled);
        setHzExePath(res.hatchzip.exe_path || res.hatchzip.resolved_exe || "");
        setHzFound(res.hatchzip.found);
        setHzKeepArchive(res.hatchzip.keep_archive);
        setBanner({ kind: res.hatchzip.found || !res.hatchzip.enabled ? "success" : "info", text: res.message || "HatchZip settings saved." });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to save HatchZip settings." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleBrowseHatchZip = async () => {
    setBusyAction("browse-hz");
    try {
      const res = await backendApi.browseHatchZipExe();
      if (res.cancelled) return;
      if (res.ok && res.hatchzip) {
        setHzEnabled(res.hatchzip.enabled);
        setHzExePath(res.hatchzip.exe_path || res.hatchzip.resolved_exe || "");
        setHzFound(res.hatchzip.found);
        setHzKeepArchive(res.hatchzip.keep_archive);
        setBanner({ kind: "success", text: res.message || "HatchZip executable configured." });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Could not pick HatchZip executable." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Browse failed." });
    } finally {
      setBusyAction(null);
    }
  };

  // ---- Link Open Mode Handler ----

  const handleOpenModeChange = async (nextMode: OpenMode) => {
    setOpenMode(nextMode);
    setBusyAction("open-mode");
    try {
      const res = await backendApi.setOpenMode(nextMode);
      if (res.ok) {
        const labels: Record<OpenMode, string> = {
          manager: t("opt_download_manager"),
          aria2: t("opt_aria2_queue"),
          external_browser: t("opt_default_browser"),
        };
        setBanner({ kind: "success", text: t("banner_open_mode_saved", { label: labels[nextMode] }) });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Could not save open mode." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setBusyAction(null);
    }
  };

  // ---- Debrid Handlers ----

  const handleSaveDebrid = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setBusyAction("save-debrid");
    try {
      const res = await backendApi.setDebridConfig({
        provider: debridProvider,
        api_key: debridApiKey.trim(),
        auto_download: debridAutoDownload,
        add_only_if_cached: debridOnlyIfCached,
      });
      if (res.ok) {
        if (res.debrid) {
          setDebridProvider(res.debrid.provider);
          setDebridApiKey(res.debrid.api_key);
          setDebridAutoDownload(res.debrid.auto_download);
          setDebridOnlyIfCached(Boolean(res.debrid.add_only_if_cached));
          setDebridConfigured(res.debrid.configured);
        }
        setBanner({ kind: "success", text: res.message || "Debrid settings saved." });
        onConfigChanged?.();
      } else {
        setBanner({ kind: "error", text: res.error || "Failed to save Debrid settings." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleTestDebrid = async () => {
    setBusyAction("test-debrid");
    try {
      // Save current fields first so Test Connection always tests what's in the box
      const saved = await backendApi.setDebridConfig({
        provider: debridProvider,
        api_key: debridApiKey.trim(),
        auto_download: debridAutoDownload,
        add_only_if_cached: debridOnlyIfCached,
      });
      if (saved.ok && saved.debrid) {
        setDebridConfigured(saved.debrid.configured);
        onConfigChanged?.();
      }
      const res = await backendApi.debridTestConnection();
      if (res.ok) {
        setBanner({ kind: "success", text: res.message || "Debrid connection verified!" });
      } else {
        setBanner({ kind: "error", text: res.error || "Debrid connection failed." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Connection test failed." });
    } finally {
      setBusyAction(null);
    }
  };

  // ---- Appearance Handlers ----

  const handleThemeChange = async (nextTheme: ThemePreference) => {
    setTheme(nextTheme);
    setBusyAction("theme");
    try {
      const res = await backendApi.setTheme(nextTheme);
      if (res.ok) {
        setBanner({ kind: "success", text: t("banner_theme_saved", { theme: nextTheme }) });
        onConfigChanged?.(nextTheme);
      } else {
        setBanner({ kind: "error", text: res.error || "Could not update theme." });
      }
    } catch (err) {
      setBanner({ kind: "error", text: err instanceof Error ? err.message : "Theme update failed." });
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <div className="sedl-settings-root" ref={rootRef}>
      <div className="sedl-settings-header">
        <div>
          <h2 className="sedl-settings-title">
            {t("settings_title")}{" "}
            <span style={{ fontSize: "12px", fontWeight: 500, color: "#94a3b8" }}>
              v{pluginVersion}
            </span>
          </h2>
          <p className="sedl-settings-subtitle">{t("settings_subtitle")}</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            type="button"
            className="sedl-btn"
            disabled={busyAction === "check-update" || busyAction === "install-update"}
            onClick={handleCheckUpdates}
          >
            {busyAction === "check-update" ? t("upd_btn_checking") : t("upd_btn_check")}
          </button>
          {onClose && (
            <button type="button" className="sedl-btn" onClick={onClose}>
              {t("btn_close")}
            </button>
          )}
        </div>
      </div>

      {/* GitHub Auto-Update Banner (visible when a newer GitHub release exists or just updated) */}
      {(updateInfo?.update_available || updateInstalledVer) && (
        <div className={`sedl-update-bar${updateInstalledVer ? " sedl-update-ready" : ""}`}>
          <div className="sedl-update-bar-info">
            <span className="sedl-update-bar-title">
              {updateInstalledVer
                ? t("upd_done_restart", { version: updateInstalledVer })
                : t("upd_available_title", { version: updateInfo?.latest_version || "" })}
            </span>
            {!updateInstalledVer && updateInfo?.latest_version && (
              <span className="sedl-update-bar-sub">
                {t("upd_available_sub", {
                  current: updateInfo.current_version || pluginVersion,
                  latest: updateInfo.latest_version,
                })}
              </span>
            )}
          </div>
          <div className="sedl-update-bar-actions">
            {!updateInstalledVer && (
              <button
                type="button"
                className="sedl-btn sedl-btn-primary"
                disabled={busyAction === "install-update"}
                onClick={handleInstallUpdate}
              >
                {busyAction === "install-update" ? t("upd_btn_updating") : t("upd_btn_update")}
              </button>
            )}
            {updateInfo?.release_url && (
              <button
                type="button"
                className="sedl-btn"
                onClick={() => void backendApi.openUrlInBrowser(updateInfo.release_url!, "external_browser")}
              >
                {t("upd_btn_github")}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Tab Bar */}
      <div className="sedl-tabs" role="tablist" aria-label={t("settings_title")}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "sources"}
          className={`sedl-tab-btn${activeTab === "sources" ? " sedl-tab-active" : ""}`}
          onClick={() => setActiveTab("sources")}
        >
          <span>{t("tab_sources")}</span>
          <span className="sedl-tab-count">{sources.length}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "manager"}
          className={`sedl-tab-btn${activeTab === "manager" ? " sedl-tab-active" : ""}`}
          onClick={() => setActiveTab("manager")}
        >
          <span>{t("tab_manager")}</span>
          <span className={`sedl-badge ${managerFound ? "sedl-badge-found" : "sedl-badge-missing"}`}>
            {managerFound ? t("badge_ready") : t("badge_setup")}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "debrid"}
          className={`sedl-tab-btn${activeTab === "debrid" ? " sedl-tab-active" : ""}`}
          onClick={() => setActiveTab("debrid")}
        >
          <span>{t("tab_debrid")}</span>
          {debridConfigured && <span className="sedl-badge sedl-badge-found">{t("badge_on")}</span>}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "appearance"}
          className={`sedl-tab-btn${activeTab === "appearance" ? " sedl-tab-active" : ""}`}
          onClick={() => setActiveTab("appearance")}
        >
          <span>{t("tab_appearance")}</span>
        </button>
      </div>

      {banner && (
        <div className={`sedl-banner sedl-banner-${banner.kind}`} role="status">
          {banner.text}
        </div>
      )}

      {/* ====================================================================
          TAB 1: DOWNLOAD SOURCES
         ==================================================================== */}
      {activeTab === "sources" && (
        <>
          <section className="sedl-panel-section">
            <div className="sedl-section-heading">
              <span>{t("sec_add_sources")}</span>
            </div>

            <div className="sedl-quick-actions">
              <button
                type="button"
                className="sedl-btn sedl-btn-primary"
                disabled={busyAction !== null}
                onClick={handleBrowseSourceFiles}
              >
                <FilePlusIcon />
                <span>{busyAction === "browse-sources" ? t("btn_selecting") : t("btn_browse_json")}</span>
              </button>

              <button
                type="button"
                className="sedl-btn"
                disabled={busyAction !== null}
                onClick={handleOpenSourcesFolder}
              >
                <FolderIcon />
                <span>{t("btn_open_sources_dir")}</span>
              </button>

              <button
                type="button"
                className="sedl-btn"
                disabled={busyAction !== null}
                onClick={handleRescanFolder}
              >
                <RefreshIcon />
                <span>{busyAction === "rescan" ? t("btn_scanning") : t("btn_rescan_folder")}</span>
              </button>
            </div>

            <form className="sedl-input-row" onSubmit={handleAddSource}>
              <input
                type="text"
                className="sedl-text-input"
                value={newSourceInput}
                onChange={(e) => setNewSourceInput(e.target.value)}
                placeholder={t("ph_add_source")}
                aria-label={t("ph_add_source")}
              />
              <button
                type="submit"
                className="sedl-btn"
                disabled={busyAction !== null}
              >
                {busyAction === "add-source" ? t("btn_adding") : t("btn_add_source")}
              </button>
            </form>

            {sourcesDir && (
              <div className="sedl-muted-hint">
                {t("hint_drop_folder")} <code>{sourcesDir}</code>
              </div>
            )}
          </section>

          <section className="sedl-panel-section">
            <div className="sedl-section-heading">
              <span>{t("sec_registered_sources", { count: sources.length })}</span>
              {sources.length > 0 && (
                <button
                  type="button"
                  className="sedl-btn"
                  disabled={busyAction !== null}
                  onClick={() => handleRefreshSource()}
                >
                  <RefreshIcon />
                  <span>{busyAction === "refresh-all" ? t("btn_refreshing") : t("btn_refresh_all")}</span>
                </button>
              )}
            </div>

            {sources.length > 3 && (
              <input
                type="text"
                className="sedl-text-input"
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                placeholder={t("ph_filter_sources")}
                aria-label={t("ph_filter_sources")}
              />
            )}

            {loading ? (
              <div className="sedl-empty-state">{t("empty_loading_sources")}</div>
            ) : sources.length === 0 ? (
              <div className="sedl-empty-state">{t("empty_no_sources")}</div>
            ) : filteredSources.length === 0 ? (
              <div className="sedl-empty-state">{t("empty_no_filter_match", { query: sourceFilter })}</div>
            ) : (
              <div className="sedl-source-list">
                {filteredSources.map((src) => {
                  const isRefreshing =
                    busyAction === `refresh:${src.id}` || busyAction === "refresh-all";
                  return (
                    <div
                      key={src.id}
                      className={`sedl-source-card${src.enabled ? "" : " sedl-source-disabled"}`}
                    >
                      <div className="sedl-source-info">
                        <div className="sedl-source-top">
                          <span className="sedl-source-name">{src.name}</span>
                          <span
                            className={`sedl-badge ${
                              src.type === "remote" ? "sedl-badge-remote" : "sedl-badge-local"
                            }`}
                          >
                            {src.type === "remote" ? t("badge_remote") : t("badge_local")}
                          </span>
                        </div>
                        <div className="sedl-source-path" title={src.path_or_url}>
                          {src.path_or_url}
                        </div>
                        <div className="sedl-source-meta">
                          <span>{t("meta_entries", { count: src.entry_count.toLocaleString() })}</span>
                          <span>{t("meta_updated", { time: formatTimestamp(src.last_updated) })}</span>
                        </div>
                        {src.error && <div className="sedl-source-error">Error: {src.error}</div>}
                      </div>

                      <div className="sedl-source-controls">
                        <label
                          className="sedl-toggle"
                          title={src.enabled ? "Disable" : "Enable"}
                        >
                          <input
                            type="checkbox"
                            checked={src.enabled}
                            disabled={busyAction !== null}
                            onChange={() => handleToggleSource(src)}
                          />
                          <span className="sedl-toggle-slider" />
                        </label>

                        <button
                          type="button"
                          className={`sedl-btn sedl-btn-icon${isRefreshing ? " sedl-spinning" : ""}`}
                          title={t("btn_refresh_all")}
                          aria-label={src.name}
                          disabled={busyAction !== null}
                          onClick={() => handleRefreshSource(src.id)}
                        >
                          <RefreshIcon />
                        </button>

                        <button
                          type="button"
                          className="sedl-btn sedl-btn-danger sedl-btn-icon"
                          title={t("ov_remove_tip")}
                          aria-label={src.name}
                          disabled={busyAction !== null}
                          onClick={() => handleRemoveSource(src)}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}

      {/* ====================================================================
          TAB 2: DOWNLOAD MANAGER (Auto-Search PC + Browse .exe + Custom Args)
         ==================================================================== */}
      {activeTab === "manager" && (
        <>
          <section className="sedl-panel-section">
            <div className="sedl-section-heading">
              <span>{t("sec_open_mode")}</span>
            </div>
            <div className="sedl-muted-hint">{t("hint_open_mode")}</div>
            <div className="sedl-theme-switcher" role="radiogroup" aria-label={t("sec_open_mode")}>
              {(
                [
                  { value: "manager", label: t("opt_download_manager") },
                  { value: "aria2", label: t("opt_aria2_queue") },
                  { value: "external_browser", label: t("opt_default_browser") },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={openMode === opt.value}
                  disabled={busyAction === "open-mode"}
                  className={`sedl-theme-pill${openMode === opt.value ? " sedl-active" : ""}`}
                  onClick={() => handleOpenModeChange(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>

          <section className="sedl-panel-section">
            <div className="sedl-section-heading">
              <span>{t("sec_download_location")}</span>
              {downloadDir && (
                <span className="sedl-badge sedl-badge-found" title={downloadDir}>
                  {t("badge_active")}
                </span>
              )}
            </div>

            <div className="sedl-muted-hint">{t("hint_download_location")}</div>

            <form
              className="sedl-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                void handleSaveDownloadDir();
              }}
            >
              <input
                type="text"
                className="sedl-text-input"
                value={downloadDir}
                onChange={(e) => setDownloadDir(e.target.value)}
                placeholder="D:\Games"
                aria-label={t("sec_download_location")}
              />
              <button
                type="button"
                className="sedl-btn"
                disabled={busyAction !== null}
                onClick={handleBrowseDownloadFolder}
              >
                <FolderIcon />
                <span>{busyAction === "browse-dl-dir" ? t("browsing") : t("browse")}</span>
              </button>
              <button
                type="submit"
                className="sedl-btn sedl-btn-primary"
                disabled={busyAction !== null}
              >
                {busyAction === "save-dl-dir" ? t("btn_saving") : t("btn_save")}
              </button>
            </form>

            {downloadDirs.length > 0 && (
              <div className="sedl-preset-row">
                {downloadDirs.map((dir) => {
                  const isSelected = dir.trim().toLowerCase() === downloadDir.trim().toLowerCase();
                  return (
                    <button
                      key={dir}
                      type="button"
                      className="sedl-preset-chip"
                      style={
                        isSelected
                          ? {
                              borderColor: "#2ea043",
                              background: "rgba(46, 160, 67, 0.22)",
                              color: "#ffffff",
                            }
                          : undefined
                      }
                      disabled={busyAction !== null}
                      onClick={() => void handleSaveDownloadDir(dir)}
                    >
                      {dir}
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          <section className="sedl-panel-section">
            <div className="sedl-section-heading">
              <span>{t("sec_hatchzip")}</span>
              <span className={`sedl-badge ${hzFound ? "sedl-badge-found" : "sedl-badge-missing"}`}>
                {hzFound ? t("badge_hz_found") : t("badge_hz_missing")}
              </span>
            </div>

            <div className="sedl-muted-hint">{t("hint_hatchzip")}</div>

            <div className="sedl-source-list">
              <div className="sedl-source-card">
                <div className="sedl-source-info">
                  <span className="sedl-source-name">{t("lbl_hz_enable")}</span>
                  <span className="sedl-muted-hint">{t("hint_hz_enable")}</span>
                </div>
                <label className="sedl-toggle">
                  <input
                    type="checkbox"
                    checked={hzEnabled}
                    disabled={busyAction !== null}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setHzEnabled(next);
                      void handleSaveHatchZip({ enabled: next });
                    }}
                  />
                  <span className="sedl-toggle-slider" />
                </label>
              </div>

              <div className="sedl-source-card">
                <div className="sedl-source-info">
                  <span className="sedl-source-name">{t("lbl_hz_keep")}</span>
                  <span className="sedl-muted-hint">{t("hint_hz_keep")}</span>
                </div>
                <label className="sedl-toggle">
                  <input
                    type="checkbox"
                    checked={hzKeepArchive}
                    disabled={busyAction !== null}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setHzKeepArchive(next);
                      void handleSaveHatchZip({ keep_archive: next });
                    }}
                  />
                  <span className="sedl-toggle-slider" />
                </label>
              </div>

              <form
                className="sedl-field-group"
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleSaveHatchZip();
                }}
              >
                <label className="sedl-field-label" htmlFor="sedl-hz-path">
                  {t("lbl_hz_path")}
                </label>
                <div className="sedl-input-row">
                  <input
                    id="sedl-hz-path"
                    type="text"
                    className="sedl-text-input"
                    value={hzExePath}
                    onChange={(e) => setHzExePath(e.target.value)}
                    placeholder="C:\Users\...\AppData\Local\Programs\HatchZip\hz.exe"
                  />
                  <button
                    type="button"
                    className="sedl-btn"
                    disabled={busyAction !== null}
                    onClick={handleBrowseHatchZip}
                  >
                    <FolderIcon />
                    <span>{busyAction === "browse-hz" ? t("browsing") : t("browse")}</span>
                  </button>
                  <button
                    type="submit"
                    className="sedl-btn sedl-btn-primary"
                    disabled={busyAction !== null}
                  >
                    {busyAction === "save-hz" ? t("btn_saving") : t("btn_save")}
                  </button>
                </div>
              </form>
            </div>
          </section>

          <section className="sedl-panel-section">
            <div className="sedl-section-heading">
              <span>{t("sec_search_dm")}</span>
              <span
                className={`sedl-badge ${managerFound ? "sedl-badge-found" : "sedl-badge-missing"}`}
              >
                {managerFound ? t("badge_dm_active", { name: managerName }) : t("badge_dm_missing")}
              </span>
            </div>

            <div className="sedl-muted-hint">{t("hint_search_dm")}</div>

            <div className="sedl-quick-actions">
              <button
                type="button"
                className="sedl-btn sedl-btn-primary"
                disabled={busyAction !== null}
                onClick={handleSearchManagers}
              >
                <SearchIcon />
                <span>
                  {busyAction === "search-dm" ? t("btn_searching_pc") : t("btn_search_dm")}
                </span>
              </button>

              <button
                type="button"
                className="sedl-btn"
                disabled={busyAction !== null}
                onClick={handleBrowseManagerExe}
              >
                <FolderIcon />
                <span>{busyAction === "browse-dm" ? t("browsing") : t("btn_browse_exe")}</span>
              </button>
            </div>

            {hasSearchedManagers && (
              detectedManagers.length === 0 ? (
                <div className="sedl-empty-state">{t("empty_no_dm")}</div>
              ) : (
                <div className="sedl-dm-grid">
                  {detectedManagers.map((dm) => {
                    const isActive =
                      managerPath.trim().toLowerCase() === dm.exe_path.trim().toLowerCase();
                    return (
                      <div
                        key={`${dm.id}-${dm.exe_path}`}
                        className={`sedl-dm-card${isActive ? " sedl-dm-active" : ""}`}
                      >
                        <div className="sedl-dm-info">
                          <div className="sedl-dm-name">
                            <span>{dm.name}</span>
                            <span className="sedl-badge sedl-badge-local">
                              {formatDiscoverySource(dm.source)}
                            </span>
                          </div>
                          <div className="sedl-dm-path">{dm.exe_path}</div>
                          <div className="sedl-dm-args">
                            Args: <code>{dm.args_template}</code>
                          </div>
                        </div>

                        <button
                          type="button"
                          className={`sedl-btn ${isActive ? "" : "sedl-btn-primary"}`}
                          disabled={busyAction !== null || isActive}
                          onClick={() => handleSelectDetectedManager(dm)}
                        >
                          {isActive ? t("btn_selected") : t("btn_use_this")}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )
            )}
          </section>

          <section className="sedl-panel-section">
            <div className="sedl-section-heading">
              <span>{t("sec_active_dm_cfg")}</span>
            </div>

            <form className="sedl-source-list" onSubmit={handleSaveManualManager}>
              <div className="sedl-field-group">
                <label className="sedl-field-label" htmlFor="sedl-dm-name">
                  {t("lbl_display_name")}
                </label>
                <input
                  id="sedl-dm-name"
                  type="text"
                  className="sedl-text-input"
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  placeholder="Free Download Manager (FDM) / Internet Download Manager (IDM)"
                />
              </div>

              <div className="sedl-field-group">
                <label className="sedl-field-label" htmlFor="sedl-dm-path">
                  {t("lbl_exe_path")}
                </label>
                <div className="sedl-input-row">
                  <input
                    id="sedl-dm-path"
                    type="text"
                    className="sedl-text-input"
                    value={managerPath}
                    onChange={(e) => setManagerPath(e.target.value)}
                    placeholder="C:\Program Files\Softdeluxe\Free Download Manager\fdm.exe"
                  />
                  <button
                    type="button"
                    className="sedl-btn"
                    disabled={busyAction !== null}
                    onClick={handleBrowseManagerExe}
                  >
                    {t("browse")}
                  </button>
                </div>
              </div>

              <div className="sedl-field-group">
                <label className="sedl-field-label" htmlFor="sedl-dm-args">
                  {t("lbl_launch_args")}
                </label>
                <input
                  id="sedl-dm-args"
                  type="text"
                  className="sedl-text-input"
                  value={managerArgs}
                  onChange={(e) => setManagerArgs(e.target.value)}
                  placeholder="{url}"
                />
                <div className="sedl-preset-row">
                  {ARG_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      className="sedl-preset-chip"
                      onClick={() => setManagerArgs(preset.value)}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sedl-quick-actions">
                <button
                  type="submit"
                  className="sedl-btn sedl-btn-primary"
                  disabled={busyAction !== null}
                >
                  {busyAction === "save-dm" ? t("btn_saving") : t("btn_save_dm")}
                </button>
              </div>
            </form>
          </section>
        </>
      )}

      {/* ====================================================================
          TAB 3: DEBRID / TORRENTS (TorBox, Real-Debrid, AllDebrid)
         ==================================================================== */}
      {activeTab === "debrid" && (
        <section className="sedl-panel-section">
          <div className="sedl-section-heading">
            <span>{t("sec_debrid")}</span>
            <span className={`sedl-badge ${debridConfigured ? "sedl-badge-found" : "sedl-badge-local"}`}>
              {debridConfigured ? `● ${debridProvider.toUpperCase()}` : t("badge_local_torrent")}
            </span>
          </div>

          <div className="sedl-muted-hint">{t("hint_debrid")}</div>

          <form className="sedl-source-list" onSubmit={handleSaveDebrid}>
            <div className="sedl-field-group">
              <span className="sedl-field-label">{t("lbl_debrid_provider")}</span>
              <div
                className="sedl-theme-switcher"
                style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}
                role="radiogroup"
                aria-label={t("lbl_debrid_provider")}
              >
                {(
                  [
                    { value: "none", label: t("opt_none_local") },
                    { value: "torbox", label: "TorBox" },
                    { value: "realdebrid", label: "Real-Debrid" },
                    { value: "alldebrid", label: "AllDebrid" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={debridProvider === opt.value}
                    className={`sedl-theme-pill${debridProvider === opt.value ? " sedl-active" : ""}`}
                    onClick={() => setDebridProvider(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {debridProvider !== "none" && (
              <>
                <div className="sedl-field-group">
                  <label className="sedl-field-label" htmlFor="sedl-debrid-key">
                    {t("lbl_api_key", {
                      provider:
                        debridProvider === "torbox"
                          ? "TorBox"
                          : debridProvider === "realdebrid"
                            ? "Real-Debrid"
                            : "AllDebrid",
                    })}
                  </label>
                  <div className="sedl-input-row">
                    <input
                      id="sedl-debrid-key"
                      type={showApiKey ? "text" : "password"}
                      className="sedl-text-input"
                      value={debridApiKey}
                      onChange={(e) => setDebridApiKey(e.target.value)}
                      placeholder={t("ph_api_key")}
                      autoComplete="off"
                    />
                    <button
                      type="button"
                      className="sedl-btn"
                      onClick={() => setShowApiKey((v) => !v)}
                    >
                      {showApiKey ? t("btn_hide") : t("btn_show")}
                    </button>
                  </div>
                </div>

                <div className="sedl-source-card">
                  <div className="sedl-source-info">
                    <span className="sedl-source-name">{t("lbl_auto_send")}</span>
                    <span className="sedl-muted-hint">{t("hint_auto_send")}</span>
                  </div>
                  <label className="sedl-toggle">
                    <input
                      type="checkbox"
                      checked={debridAutoDownload}
                      onChange={(e) => setDebridAutoDownload(e.target.checked)}
                    />
                    <span className="sedl-toggle-slider" />
                  </label>
                </div>

                {debridProvider === "torbox" && (
                  <div className="sedl-source-card">
                    <div className="sedl-source-info">
                      <span className="sedl-source-name">{t("lbl_only_if_cached")}</span>
                      <span className="sedl-muted-hint">{t("hint_only_if_cached")}</span>
                    </div>
                    <label className="sedl-toggle">
                      <input
                        type="checkbox"
                        checked={debridOnlyIfCached}
                        onChange={(e) => setDebridOnlyIfCached(e.target.checked)}
                      />
                      <span className="sedl-toggle-slider" />
                    </label>
                  </div>
                )}
              </>
            )}

            <div className="sedl-quick-actions">
              <button
                type="submit"
                className="sedl-btn sedl-btn-primary"
                disabled={busyAction !== null}
              >
                {busyAction === "save-debrid" ? t("btn_saving") : t("btn_save_debrid")}
              </button>
              {debridProvider !== "none" && (
                <button
                  type="button"
                  className="sedl-btn"
                  disabled={busyAction !== null || !debridApiKey.trim()}
                  onClick={handleTestDebrid}
                >
                  {busyAction === "test-debrid" ? t("btn_testing") : t("btn_test_connection")}
                </button>
              )}
            </div>
          </form>
        </section>
      )}

      {/* ====================================================================
          TAB 4: APPEARANCE (Theme Selector + Live Previews)
         ==================================================================== */}
      {activeTab === "appearance" && (
        <section className="sedl-panel-section">
          <div className="sedl-section-heading">
            <span>{t("sec_card_theme")}</span>
            <span className="sedl-muted-hint">
              {t("hint_auto_detected", {
                theme: detectedTheme === "spacetheme" ? t("opt_theme_space") : t("opt_theme_vanilla"),
              })}
            </span>
          </div>

          <div className="sedl-theme-switcher" role="radiogroup" aria-label={t("sec_card_theme")}>
            {(
              [
                { value: "auto", label: t("opt_theme_auto") },
                { value: "vanilla", label: t("opt_theme_vanilla") },
                { value: "spacetheme", label: t("opt_theme_space") },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={theme === opt.value}
                disabled={busyAction === "theme"}
                className={`sedl-theme-pill${theme === opt.value ? " sedl-active" : ""}`}
                onClick={() => handleThemeChange(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="sedl-preview-grid">
            <button
              type="button"
              className="sedl-preview-tile sedl-preview-vanilla"
              onClick={() => handleThemeChange("vanilla")}
            >
              <div style={{ fontSize: 13, fontWeight: 500 }}>{t("preview_title")}</div>
              <div className="sedl-muted-hint" style={{ color: "#8f98a0" }}>
                {t("preview_vanilla_desc")}
              </div>
              <div className="sedl-preview-bar">
                <span className="sedl-preview-select">{t("select_download_source")} ▾</span>
                <span className="sedl-preview-btn-vanilla">{t("btn_download")}</span>
              </div>
            </button>

            <button
              type="button"
              className="sedl-preview-tile sedl-preview-space"
              onClick={() => handleThemeChange("spacetheme")}
            >
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t("preview_title")}</div>
              <div className="sedl-muted-hint">{t("preview_space_desc")}</div>
              <div className="sedl-preview-bar">
                <span className="sedl-preview-select">{t("select_download_source")} ▾</span>
                <span className="sedl-preview-btn-space">{t("btn_download")}</span>
              </div>
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default SourcesView;
