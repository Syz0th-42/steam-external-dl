/**
 * Steam External DL - Main Frontend Entry & Steam Store Purchase Card Injector
 *
 * Dual-context entry point:
 * 1. SteamUI Millennium plugin (`definePlugin`) registering the tabbed Plugin Settings panel.
 * 2. Steam Store WebKit injector (`/app/<AppID>/...`) rendering a native-looking external
 *    download purchase option card below `#game_area_purchase` entries, with separate Direct
 *    and Torrents sections, per-link selection, and a live Debrid progress tracker.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { callable, definePlugin } from "@steambrew/client";
import { startAria2Overlay } from "./aria2Overlay";
import { startFDMOverlay } from "./fdmOverlay";
import { t } from "./i18n";
import { initRecentlyViewedEnhancer } from "./recentlyViewedEnhancer";
import { startUpdateNotifier } from "./updateNotifier";
import {
  extractBtih,
  formatBytes,
  formatOptionDisplay,
  formatSpeed,
  formatUriLabel,
  getDebridProviderLabel,
  splitMatchesByKind,
  type ActiveDebridJob,
  type DebridConfig,
  type DebridStatusResponse,
  type GameDownloadMatch,
  type OpenMode,
  type ResolvedTheme,
  type ThemePreference,
} from "./matcher";
import { getThemeClass, injectStyles, resolveTheme } from "./styles";
import { backendApi, SourcesView, type SettingsTab } from "./SourcesView";

const CARD_MOUNT_ID = "sedl-purchase-card-root";
const STORE_APP_PATH_REGEX = /^\/app\/(\d+)(?:\/|$)/i;

type SectionKind = "direct" | "torrents";

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

const WindowsIcon: React.FC = () => (
  <span className="sedl-win-icon" title="Windows">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 3.75 10.75 2.5v8.5H2V3.75Zm9.75-1.39L22 1v10h-10.25V2.36ZM2 12h8.75v8.5L2 19.25V12Zm9.75 0H22v10l-10.25-1.36V12Z" />
    </svg>
  </span>
);

const PluginIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const Aria2QueueIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="4" y1="6" x2="14" y2="6" />
    <line x1="4" y1="12" x2="11" y2="12" />
    <line x1="4" y1="18" x2="11" y2="18" />
    <polyline points="15 14 18 17 21 14" />
    <line x1="18" y1="9" x2="18" y2="17" />
  </svg>
);

const DownloadManagerIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

// ---------------------------------------------------------------------------
// Store Purchase Option Card Component
// ---------------------------------------------------------------------------

interface ExternalDownloadCardProps {
  gameTitle: string;
  appId: string;
  headerImageUrl: string;
}

interface CardFeedback {
  kind: "idle" | "success" | "error";
  text: string;
}

const ExternalDownloadCard: React.FC<ExternalDownloadCardProps> = ({
  gameTitle,
  appId,
  headerImageUrl,
}) => {
  const [loading, setLoading] = useState(true);
  const [allMatches, setAllMatches] = useState<GameDownloadMatch[]>([]);
  const [activeSection, setActiveSection] = useState<SectionKind>("direct");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedUriChoice, setSelectedUriChoice] = useState<string>("0");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [themePref, setThemePref] = useState<ThemePreference>("auto");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveTheme("auto", document)
  );
  const [downloading, setDownloading] = useState(false);
  const [openMode, setOpenMode] = useState<OpenMode>("manager");
  const [downloadDir, setDownloadDir] = useState("");
  const [downloadDirs, setDownloadDirs] = useState<string[]>([]);
  const [browsingDir, setBrowsingDir] = useState(false);
  const [managerName, setManagerName] = useState("Free Download Manager");
  const [debridConfig, setDebridConfig] = useState<DebridConfig>({
    provider: "none",
    api_key: "",
    configured: false,
    auto_download: true,
    add_only_if_cached: false,
  });
  const [torboxCacheMap, setTorboxCacheMap] = useState<Record<string, boolean>>({});
  const [availableUpdateVer, setAvailableUpdateVer] = useState<string | null>(null);

  // Live Debrid cloud torrent tracker state
  const [activeJob, setActiveJob] = useState<ActiveDebridJob | null>(null);
  const [jobStatus, setJobStatus] = useState<DebridStatusResponse | null>(null);
  const [sendingDebridLink, setSendingDebridLink] = useState(false);
  const autoTriggeredJobRef = useRef<string | null>(null);
  // Only allow auto-download for jobs explicitly submitted on this page visit
  const userSubmittedJobIdRef = useRef<string | null>(null);

  const [feedback, setFeedback] = useState<CardFeedback>({ kind: "idle", text: "" });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTab>("sources");

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const { directMatches, torrentMatches } = useMemo(
    () => splitMatchesByKind(allMatches),
    [allMatches]
  );

  const activeMatches = activeSection === "torrents" ? torrentMatches : directMatches;

  const fetchMatches = useCallback(async () => {
    setLoading(true);
    setFeedback({ kind: "idle", text: "" });
    try {
      const res = await backendApi.getSourcesForGame(gameTitle, appId);
      if (res.ok) {
        const nextThemePref = res.theme || "auto";
        setThemePref(nextThemePref);
        setResolvedTheme(resolveTheme(nextThemePref, document));
        const rawMode = res.open_mode as string | undefined;
        setOpenMode(rawMode === "steam_browser" ? "aria2" : (res.open_mode || "manager"));
        if (res.download_dir) {
          setDownloadDir(res.download_dir);
        }
        if (Array.isArray(res.download_dirs)) {
          setDownloadDirs(res.download_dirs);
        }
        if (res.download_manager?.name) {
          setManagerName(res.download_manager.name);
        }
        if (res.debrid) {
          setDebridConfig(res.debrid);
        }
        // Always start clean on each store page visit — never auto-trigger old downloads
        setActiveJob(null);
        setJobStatus(null);
        userSubmittedJobIdRef.current = null;
        autoTriggeredJobRef.current = null;

        const nextMatches = Array.isArray(res.matches) ? res.matches : [];
        setAllMatches(nextMatches);

        const split = splitMatchesByKind(nextMatches);
        if (split.directMatches.length === 0 && split.torrentMatches.length > 0) {
          setActiveSection("torrents");
        } else {
          setActiveSection("direct");
        }
        setSelectedIndex(null);
        setSelectedUriChoice("0");
      } else {
        setAllMatches([]);
        setFeedback({ kind: "error", text: res.error || "Failed to query external sources." });
      }
    } catch (err) {
      setAllMatches([]);
      setFeedback({
        kind: "error",
        text: err instanceof Error ? err.message : "Backend unavailable.",
      });
    } finally {
      setLoading(false);
    }
  }, [gameTitle, appId]);

  useEffect(() => {
    injectStyles(document);
    autoTriggeredJobRef.current = null;
    setTorboxCacheMap({});
    void fetchMatches();
  }, [fetchMatches, appId]);

  // Passive cached update check so Store card shows a subtle update pill when a new GitHub release exists
  useEffect(() => {
    let cancelled = false;
    void backendApi
      .checkPluginUpdate(false)
      .then((res) => {
        if (!cancelled && res?.ok && res.update_available && res.latest_version) {
          setAvailableUpdateVer(res.latest_version);
        }
      })
      .catch(() => {
        // Ignore offline errors
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Background non-blocking TorBox cache check whenever torrent entries are available
  useEffect(() => {
    if (debridConfig.provider !== "torbox" || !debridConfig.configured) {
      setTorboxCacheMap({});
      return;
    }

    const urisToCheck: string[] = [];
    const seen = new Set<string>();
    for (const match of torrentMatches) {
      for (const uri of match.uris || []) {
        const hash = extractBtih(uri);
        if (hash && !seen.has(hash)) {
          seen.add(hash);
          urisToCheck.push(hash);
        }
      }
    }

    if (urisToCheck.length === 0) {
      setTorboxCacheMap({});
      return;
    }

    let cancelled = false;
    void backendApi
      .checkTorboxCache(urisToCheck)
      .then((res) => {
        if (cancelled || !res || typeof res !== "object") return;
        const cleanMap: Record<string, boolean> = {};
        for (const [k, v] of Object.entries(res)) {
          if (typeof v === "boolean") {
            cleanMap[k.toLowerCase()] = v;
          }
        }
        setTorboxCacheMap(cleanMap);
      })
      .catch(() => {
        // Silently ignore cache-check errors so the UI is never disrupted
      });

    return () => {
      cancelled = true;
    };
  }, [torrentMatches, debridConfig.provider, debridConfig.configured]);

  // Trigger download manager handoff for a ready Debrid job
  const triggerDebridReadyDownload = useCallback(
    async (job: ActiveDebridJob, fileCount?: number) => {
      setSendingDebridLink(true);
      const isTorboxMulti = job.provider === "torbox" && (fileCount ?? 0) > 1;
      setFeedback({
        kind: "idle",
        text: isTorboxMulti
          ? t("msg_zipping_torbox", { count: fileCount ?? 0 })
          : t("msg_requesting_debrid", { provider: getDebridProviderLabel(job.provider) }),
      });
      try {
        const res = await backendApi.debridDownloadReady({
          job_id: job.job_id,
          provider: job.provider,
          app_id: appId,
          dir: downloadDir || undefined,
          game_title: gameTitle,
          image_url: headerImageUrl || readGameHeaderImage(document),
        });
        const targetName =
          res.manager_name || (openMode === "aria2" ? t("btn_aria2_queue") : managerName);
        if (res.ok) {
          // Reset tracker once handed off so revisiting the page never re-downloads it
          setActiveJob(null);
          setJobStatus(null);
          userSubmittedJobIdRef.current = null;
          setFeedback({
            kind: "success",
            text: t("msg_sent_debrid", {
              provider: getDebridProviderLabel(job.provider),
              target: targetName,
            }),
          });
        } else {
          setFeedback({
            kind: "error",
            text: res.error || `Failed to hand off ${getDebridProviderLabel(job.provider)} link.`,
          });
        }
      } catch (err) {
        setFeedback({
          kind: "error",
          text: err instanceof Error ? err.message : "Debrid download handoff failed.",
        });
      } finally {
        setSendingDebridLink(false);
      }
    },
    [managerName, openMode, appId, downloadDir, gameTitle, headerImageUrl]
  );

  // Poll Debrid API for live cloud progress whenever activeJob is present
  useEffect(() => {
    if (!activeJob || !activeJob.job_id || !debridConfig.configured) return;

    let cancelled = false;
    let timerId: number | null = null;
    let consecutiveErrors = 0;

    const poll = async () => {
      try {
        const st = await backendApi.debridGetStatus({
          job_id: activeJob.job_id,
          provider: activeJob.provider,
          app_id: appId,
        });
        if (cancelled) return;
        consecutiveErrors = 0;
        setJobStatus(st);

        if (st.ok && st.ready) {
          if (
            debridConfig.auto_download &&
            userSubmittedJobIdRef.current === activeJob.job_id &&
            autoTriggeredJobRef.current !== activeJob.job_id
          ) {
            autoTriggeredJobRef.current = activeJob.job_id;
            void triggerDebridReadyDownload(activeJob, st.file_count);
          }
          return;
        }
      } catch (err) {
        consecutiveErrors += 1;
        if (!cancelled && consecutiveErrors >= 2) {
          const msg = err instanceof Error ? err.message : "Status poll failed";
          setJobStatus((prev) =>
            prev && prev.ok
              ? prev
              : {
                  ok: false,
                  provider: activeJob.provider,
                  job_id: activeJob.job_id,
                  error: msg,
                }
          );
        }
      }

      if (!cancelled) {
        timerId = window.setTimeout(poll, 3500);
      }
    };

    void poll();

    return () => {
      cancelled = true;
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, [activeJob, appId, debridConfig.configured, debridConfig.auto_download, triggerDebridReadyDownload]);

  // Re-evaluate auto theme if Steam or Millennium injects theme CSS slightly after load
  useEffect(() => {
    if (themePref !== "auto") {
      setResolvedTheme(resolveTheme(themePref, document));
      return;
    }

    const update = () => setResolvedTheme(resolveTheme("auto", document));
    update();

    const timer = window.setTimeout(update, 600);
    const headObserver = new MutationObserver(update);
    if (document.head) {
      headObserver.observe(document.head, { childList: true, subtree: false });
    }

    return () => {
      window.clearTimeout(timer);
      headObserver.disconnect();
    };
  }, [themePref]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!dropdownOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const selectedMatch =
    selectedIndex !== null && selectedIndex >= 0 && selectedIndex < activeMatches.length
      ? activeMatches[selectedIndex]
      : null;

  const selectedUris = selectedMatch
    ? selectedMatch.uris.filter((u) => Boolean(u && u.trim()))
    : [];

  const hasSectionMatches = activeMatches.length > 0;
  const hasAnyMatches = allMatches.length > 0;
  const themeClass = getThemeClass(resolvedTheme);

  const handleSwitchSection = (next: SectionKind) => {
    setActiveSection(next);
    setSelectedIndex(null);
    setSelectedUriChoice("0");
    setDropdownOpen(false);
    setFeedback({ kind: "idle", text: "" });
  };

  const handleDismissJob = async () => {
    setActiveJob(null);
    setJobStatus(null);
    autoTriggeredJobRef.current = null;
    try {
      await backendApi.debridClearJob(appId);
    } catch {
      // Ignore cleanup errors
    }
  };

  const handleManualRefreshJob = async () => {
    if (!activeJob) return;
    try {
      const st = await backendApi.debridGetStatus({
        job_id: activeJob.job_id,
        provider: activeJob.provider,
        app_id: appId,
      });
      setJobStatus(st);
    } catch {
      // Ignore refresh error
    }
  };

  const executeAction = async (overrideAction?: OpenMode | "debrid") => {
    if (!selectedMatch || downloading) return;
    if (selectedUris.length === 0) {
      setFeedback({ kind: "error", text: t("msg_no_valid_links") });
      return;
    }

    const isAllSelected = selectedUriChoice === "all" && selectedUris.length > 1;
    const parsedIdx = Number.parseInt(selectedUriChoice, 10);
    const chosenIndex =
      !Number.isNaN(parsedIdx) && parsedIdx >= 0 && parsedIdx < selectedUris.length
        ? parsedIdx
        : 0;
    const targetUris = isAllSelected ? selectedUris : [selectedUris[chosenIndex]];

    const resolvedAction: OpenMode | "debrid" =
      overrideAction ||
      (activeSection === "torrents" && debridConfig.configured ? "debrid" : openMode);

    // 1. Cloud Debrid Torrent / Magnet submission
    if (resolvedAction === "debrid") {
      if (!debridConfig.configured) {
        setSettingsTab("debrid");
        setSettingsOpen(true);
        return;
      }

      const providerLabel = getDebridProviderLabel(debridConfig.provider);
      setDownloading(true);
      setFeedback({ kind: "idle", text: t("msg_sending_magnet", { provider: providerLabel }) });

      try {
        const res = await backendApi.debridAddTorrent({
          magnet: targetUris[0],
          app_id: appId,
          title: selectedMatch.title,
        });
        if (res.ok && res.job_id) {
          const nextJob: ActiveDebridJob = res.job || {
            provider: res.provider || debridConfig.provider,
            job_id: res.job_id,
            title: selectedMatch.title,
            magnet: targetUris[0],
            created_at: new Date().toISOString(),
          };
          autoTriggeredJobRef.current = null;
          userSubmittedJobIdRef.current = nextJob.job_id;
          setJobStatus(null);
          setActiveJob(nextJob);
          setFeedback({
            kind: "success",
            text: t("msg_added_torrent", { provider: providerLabel }),
          });
        } else {
          setFeedback({
            kind: "error",
            text: res.error || `Failed to add torrent to ${providerLabel}.`,
          });
        }
      } catch (err) {
        setFeedback({
          kind: "error",
          text: err instanceof Error ? err.message : `Failed to contact ${providerLabel}.`,
        });
      } finally {
        setDownloading(false);
      }
      return;
    }

    // 2. aria2c (Steam Queue)
    if (resolvedAction === "aria2") {
      setDownloading(true);
      setFeedback({
        kind: "idle",
        text:
          targetUris.length === 1
            ? t("msg_queueing_aria2")
            : t("msg_queueing_aria2_multi", { count: targetUris.length }),
      });
      try {
        let queuedCount = 0;
        let lastError = "";
        for (const uri of targetUris) {
          const res = await backendApi.aria2AddDownload(uri, undefined, downloadDir || undefined, {
            app_id: appId,
            game_title: gameTitle,
            image_url: headerImageUrl || readGameHeaderImage(document),
          });
          if (res.ok) {
            queuedCount++;
          } else {
            lastError = res.error || "aria2c rejected the download URL.";
          }
        }
        if (queuedCount > 0) {
          setFeedback({
            kind: "success",
            text:
              queuedCount === 1
                ? t("msg_queued_aria2")
                : t("msg_queued_aria2_multi", { ok: queuedCount, total: targetUris.length }),
          });
        } else {
          setFeedback({
            kind: "error",
            text: lastError || "Could not queue download in aria2c.",
          });
        }
      } catch (err) {
        setFeedback({
          kind: "error",
          text: err instanceof Error ? err.message : "Failed to contact aria2c backend.",
        });
      } finally {
        setDownloading(false);
      }
      return;
    }

    // 3. Default Desktop Browser
    if (resolvedAction === "external_browser") {
      setDownloading(true);
      setFeedback({ kind: "idle", text: t("msg_opening_browser") });
      try {
        const res = await backendApi.openUrlInBrowser(targetUris[0], "external_browser");
        setFeedback({
          kind: res.ok ? "success" : "error",
          text: res.ok
            ? res.message || "Opened link in default browser."
            : res.error || "Could not open link in default browser.",
        });
      } catch (err) {
        setFeedback({
          kind: "error",
          text: err instanceof Error ? err.message : "Failed to open link in default browser.",
        });
      } finally {
        setDownloading(false);
      }
      return;
    }

    // 4. Direct Download Manager (with automatic HTTP redirect + Content-Type check)
    setDownloading(true);
    setFeedback({
      kind: "idle",
      text:
        targetUris.length === 1
          ? t("msg_checking_link", { manager: managerName })
          : t("msg_sending_links", { count: targetUris.length, manager: managerName }),
    });

    try {
      if (targetUris.length === 1) {
        const res = await backendApi.resolveAndDownload(targetUris[0]);
        if (res.requires_browser) {
          const browserTarget = res.resolved_url || targetUris[0];
          const fallback = await backendApi.openUrlInBrowser(browserTarget, "external_browser");
          setFeedback({
            kind: fallback.ok ? "success" : "error",
            text: fallback.ok
              ? t("msg_webpage_detected", { status: res.status_code || 200 })
              : fallback.error || "HTML page detected, but browser window could not be opened.",
          });
          return;
        }

        const targetName =
          res.manager_name || (openMode === "aria2" ? "aria2c (Steam Queue)" : managerName);
        if (res.ok) {
          setFeedback({
            kind: "success",
            text: res.message || `Download sent to ${targetName}.`,
          });
        } else {
          setFeedback({
            kind: "error",
            text: res.error || `Failed to launch ${targetName}.`,
          });
        }
        return;
      }

      const res = await backendApi.sendBatchToFdm(targetUris);
      const targetName = res.manager_name || managerName;
      if (res.ok) {
        setFeedback({
          kind: "success",
          text: res.message || `Sent ${targetUris.length} links to ${targetName}.`,
        });
      } else {
        setFeedback({
          kind: "error",
          text: res.error || `Failed to launch ${targetName}.`,
        });
      }
    } catch (err) {
      setFeedback({
        kind: "error",
        text: err instanceof Error ? err.message : `Failed to send download to ${managerName}.`,
      });
    } finally {
      setDownloading(false);
    }
  };

  const isTorrentDebridPrimary = activeSection === "torrents" && debridConfig.configured;
  const debridLabel = getDebridProviderLabel(debridConfig.provider);

  const primaryButtonLabel = downloading
    ? isTorrentDebridPrimary
      ? t("btn_sending_to", { provider: debridLabel })
      : openMode === "aria2"
        ? t("btn_queueing")
        : openMode === "manager"
          ? t("btn_sending")
          : t("btn_opening")
    : isTorrentDebridPrimary
      ? t("btn_send_to_provider", { provider: debridLabel })
      : openMode === "aria2"
        ? t("btn_aria2_queue")
        : openMode === "external_browser"
          ? t("btn_open_browser")
          : t("btn_download");

  const secondaryAction: OpenMode =
    isTorrentDebridPrimary
      ? "manager"
      : openMode === "manager"
        ? "aria2"
        : "manager";

  const secondaryTooltip = isTorrentDebridPrimary
    ? t("tip_send_magnet_dm", { manager: managerName, provider: debridLabel })
    : secondaryAction === "aria2"
      ? t("btn_aria2_queue")
      : t("tip_send_dm", { manager: managerName });

  const triggerText = loading
    ? t("checking_sources")
    : !hasSectionMatches
      ? activeSection === "torrents"
        ? t("no_torrents_found")
        : t("no_direct_links")
      : selectedMatch
        ? formatOptionDisplay(selectedMatch).selectorLabel
        : activeSection === "torrents"
          ? t("select_torrent_source")
          : t("select_download_source");

  const handleChangeStoreDownloadDir = async (nextDir: string) => {
    setDownloadDir(nextDir);
    try {
      const res = await backendApi.setDownloadDir(nextDir);
      if (res.ok) {
        if (res.download_dir) setDownloadDir(res.download_dir);
        if (Array.isArray(res.download_dirs)) setDownloadDirs(res.download_dirs);
      }
    } catch {
      // Keep local selection even if config save fails
    }
  };

  const handleBrowseStoreDownloadDir = async () => {
    if (browsingDir) return;
    setBrowsingDir(true);
    try {
      const res = await backendApi.browseDownloadFolder();
      if (res.ok && !res.cancelled && res.download_dir) {
        setDownloadDir(res.download_dir);
        if (Array.isArray(res.download_dirs)) setDownloadDirs(res.download_dirs);
        setFeedback({ kind: "success", text: t("msg_save_folder_set", { dir: res.download_dir }) });
      }
    } catch (err) {
      setFeedback({
        kind: "error",
        text: err instanceof Error ? err.message : "Could not open folder picker.",
      });
    } finally {
      setBrowsingDir(false);
    }
  };

  const getMatchCacheState = useCallback(
    (match: GameDownloadMatch): boolean | null => {
      if (debridConfig.provider !== "torbox" || !debridConfig.configured) return null;
      let sawFalse = false;
      for (const uri of match.uris || []) {
        const hash = extractBtih(uri);
        if (!hash) continue;
        if (Object.prototype.hasOwnProperty.call(torboxCacheMap, hash)) {
          if (torboxCacheMap[hash] === true) return true;
          sawFalse = true;
        }
      }
      return sawFalse ? false : null;
    },
    [torboxCacheMap, debridConfig.provider, debridConfig.configured]
  );

  const progressPct = Math.max(0, Math.min(100, Number(jobStatus?.progress ?? 0)));

  return (
    <div className="sedl-purchase-wrapper" data-sedl-appid={appId}>
      <div className={`sedl-card ${themeClass}`}>
        <div className="sedl-card-header">
          <h1 className="sedl-card-title">{t("card_title", { game: gameTitle })}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {availableUpdateVer && (
              <button
                type="button"
                className="sedl-update-pill"
                title={t("upd_available_title", { version: availableUpdateVer })}
                onClick={() => {
                  setSettingsTab("sources");
                  setSettingsOpen(true);
                }}
              >
                {t("upd_badge_pill", { version: availableUpdateVer })}
              </button>
            )}

            {!loading && hasAnyMatches && (
              <div className="sedl-kind-switcher" role="tablist" aria-label="Download type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === "direct"}
                  className={`sedl-kind-pill${activeSection === "direct" ? " sedl-kind-active" : ""}`}
                  onClick={() => handleSwitchSection("direct")}
                >
                  <span>{t("tab_direct")}</span>
                  <span className="sedl-kind-count">{directMatches.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === "torrents"}
                  className={`sedl-kind-pill${activeSection === "torrents" ? " sedl-kind-active" : ""}`}
                  onClick={() => handleSwitchSection("torrents")}
                >
                  <span>{t("tab_torrents")}</span>
                  <span className="sedl-kind-count">{torrentMatches.length}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Multi-link selector when chosen entry has >1 URI */}
        {selectedMatch && selectedUris.length > 1 && (
          <div className="sedl-link-picker-row">
            <label className="sedl-link-picker-label" htmlFor={`sedl-link-select-${appId}`}>
              {t("choose_link", { count: selectedUris.length })}
            </label>
            <select
              id={`sedl-link-select-${appId}`}
              className="sedl-link-select"
              value={selectedUriChoice}
              title={
                selectedUriChoice === "all"
                  ? t("all_links", { count: selectedUris.length })
                  : selectedUris[Number.parseInt(selectedUriChoice, 10) || 0] || ""
              }
              onChange={(e) => {
                setSelectedUriChoice(e.target.value);
                setFeedback({ kind: "idle", text: "" });
              }}
            >
              {selectedUris.map((uri, uIdx) => {
                const info = formatUriLabel(uri, uIdx);
                const uriHash = activeSection === "torrents" ? extractBtih(uri) : null;
                const uriCached =
                  uriHash && Object.prototype.hasOwnProperty.call(torboxCacheMap, uriHash)
                    ? torboxCacheMap[uriHash]
                    : null;
                const suffix =
                  uriCached === true
                    ? ` · ${t("badge_cached")}`
                    : uriCached === false
                      ? ` · ${t("badge_uncached")}`
                      : "";
                return (
                  <option
                    key={`${uIdx}-${uri.slice(0, 32)}`}
                    value={String(uIdx)}
                    title={info.detail}
                  >
                    {info.label}
                    {suffix}
                  </option>
                );
              })}
              {!isTorrentDebridPrimary && (
                <option value="all">{t("all_links", { count: selectedUris.length })}</option>
              )}
            </select>
          </div>
        )}

        {/* aria2c Download Location picker right on the Store card */}
        {openMode === "aria2" && !loading && hasAnyMatches && (
          <div className="sedl-link-picker-row">
            <label className="sedl-link-picker-label" htmlFor={`sedl-dir-select-${appId}`}>
              {t("save_to")}
            </label>
            <select
              id={`sedl-dir-select-${appId}`}
              className="sedl-link-select"
              value={downloadDir}
              title={downloadDir || t("save_to")}
              onChange={(e) => void handleChangeStoreDownloadDir(e.target.value)}
            >
              {(downloadDirs.length > 0 ? downloadDirs : downloadDir ? [downloadDir] : []).map(
                (dir) => (
                  <option key={dir} value={dir}>
                    {dir}
                  </option>
                )
              )}
            </select>
            <button
              type="button"
              className="sedl-tracker-btn"
              disabled={browsingDir}
              title={t("browse")}
              onClick={handleBrowseStoreDownloadDir}
            >
              {browsingDir ? t("browsing") : t("browse")}
            </button>
          </div>
        )}

        {/* Live Debrid Cloud Download Progress Tracker */}
        {activeJob && (
          <div className="sedl-debrid-tracker">
            <div className="sedl-tracker-top">
              <div className="sedl-tracker-title">
                <span className="sedl-badge sedl-badge-found">
                  {jobStatus?.provider_label || getDebridProviderLabel(activeJob.provider)}
                </span>
                <span className="sedl-tracker-name" title={jobStatus?.name || activeJob.title}>
                  {jobStatus?.name || activeJob.title || `Job #${activeJob.job_id}`}
                </span>
              </div>

              <div className="sedl-tracker-actions">
                {jobStatus?.ready && (
                  <button
                    type="button"
                    className="sedl-tracker-btn sedl-tracker-btn-ready"
                    disabled={sendingDebridLink}
                    onClick={() => triggerDebridReadyDownload(activeJob, jobStatus.file_count)}
                  >
                    {sendingDebridLink
                      ? activeJob.provider === "torbox" && (jobStatus.file_count ?? 0) > 1
                        ? t("tracker_zipping")
                        : t("btn_sending")
                      : activeJob.provider === "torbox" && (jobStatus.file_count ?? 0) > 1
                        ? t("tracker_zip_download", { count: jobStatus.file_count ?? 0 })
                        : t("tracker_download_via", {
                            target: openMode === "aria2" ? t("btn_aria2_queue") : managerName,
                          })}
                  </button>
                )}
                <button
                  type="button"
                  className="sedl-tracker-btn"
                  title={t("tracker_refresh_tip")}
                  onClick={handleManualRefreshJob}
                >
                  ↻
                </button>
                <button
                  type="button"
                  className="sedl-tracker-btn"
                  title={t("tracker_dismiss_tip")}
                  onClick={handleDismissJob}
                >
                  ×
                </button>
              </div>
            </div>

            <div className="sedl-progress-track">
              <div className="sedl-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <div className="sedl-tracker-stats">
              <span>
                {t("status_label")}{" "}
                <strong>
                  {jobStatus?.error ? `Error: ${jobStatus.error}` : jobStatus?.status || t("status_checking")}
                </strong>
                {" · "}
                {progressPct.toFixed(1)}%
              </span>
              <span>
                {jobStatus?.ready
                  ? t("status_ready_direct")
                  : `${formatSpeed(jobStatus?.speed_bps)} · ${t("status_seeders", { count: jobStatus?.seeders ?? 0 })}`}
                {jobStatus?.size_bytes ? ` · ${formatBytes(jobStatus.size_bytes)}` : ""}
              </span>
            </div>
          </div>
        )}

        <div className="sedl-card-footer-left">
          <WindowsIcon />
          {feedback.text ? (
            <>
              <span
                className={`sedl-status-text${
                  feedback.kind === "success"
                    ? " sedl-status-success"
                    : feedback.kind === "error"
                      ? " sedl-status-error"
                      : ""
                }`}
              >
                {feedback.text}
              </span>
              {feedback.kind === "error" && (
                <button
                  type="button"
                  className="sedl-settings-link"
                  onClick={() => {
                    setSettingsTab(activeSection === "torrents" ? "debrid" : "manager");
                    setSettingsOpen(true);
                  }}
                >
                  {t("configure_settings")}
                </button>
              )}
            </>
          ) : !loading && !hasAnyMatches ? (
            <>
              <span className="sedl-status-text">{t("no_external_sources")}</span>
              <button
                type="button"
                className="sedl-settings-link"
                onClick={() => {
                  setSettingsTab("sources");
                  setSettingsOpen(true);
                }}
              >
                {t("open_plugin_settings")}
              </button>
            </>
          ) : !loading && activeSection === "torrents" ? (
            <>
              <span className="sedl-status-text">
                {torrentMatches.length === 1
                  ? t("torrent_option_one", { count: 1 })
                  : t("torrent_option_many", { count: torrentMatches.length })}
                {" · "}
                {debridConfig.configured ? `${debridLabel}` : managerName}
              </span>
              <button
                type="button"
                className="sedl-settings-link"
                onClick={() => {
                  setSettingsTab("debrid");
                  setSettingsOpen(true);
                }}
              >
                {debridConfig.configured ? t("debrid_settings") : t("setup_debrid")}
              </button>
            </>
          ) : !loading && hasAnyMatches ? (
            <>
              <span className="sedl-status-text">
                {directMatches.length === 1
                  ? t("direct_option_one", { count: 1 })
                  : t("direct_option_many", { count: directMatches.length })}{" "}
                · {openMode === "aria2" ? t("btn_aria2_queue") : managerName}
              </span>
              <button
                type="button"
                className="sedl-settings-link"
                onClick={() => {
                  setSettingsTab("sources");
                  setSettingsOpen(true);
                }}
              >
                {t("plugin_settings")}
              </button>
            </>
          ) : null}
        </div>

        <div className="sedl-action-bar">
          <div className="sedl-dropdown-anchor" ref={dropdownRef}>
            <button
              type="button"
              className="sedl-dropdown-trigger"
              disabled={loading || !hasSectionMatches}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              title={selectedMatch ? selectedMatch.title : triggerText}
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              <span className="sedl-dropdown-label">{triggerText}</span>
              <span className="sedl-dropdown-caret" aria-hidden="true">
                ▾
              </span>
            </button>

            {dropdownOpen && hasSectionMatches && (
              <div
                className="sedl-dropdown-menu"
                role="listbox"
                aria-label={
                  activeSection === "torrents"
                    ? "External torrent sources"
                    : "External download sources"
                }
              >
                {activeMatches.map((match, idx) => {
                  const display = formatOptionDisplay(match);
                  const isSelected = selectedIndex === idx;
                  const cacheState = activeSection === "torrents" ? getMatchCacheState(match) : null;
                  return (
                    <button
                      key={`${activeSection}-${match.source_id}-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      title={`${match.source_name} — ${match.title}`}
                      className={`sedl-dropdown-option${isSelected ? " sedl-selected" : ""}`}
                      onClick={() => {
                        setSelectedIndex(idx);
                        setSelectedUriChoice("0");
                        setDropdownOpen(false);
                        setFeedback({ kind: "idle", text: "" });
                      }}
                    >
                      <span className="sedl-option-primary">
                        <span>{display.headline}</span>
                        <span className="sedl-option-badges">
                          {cacheState === true ? (
                            <span className="sedl-cache-pill sedl-cache-pill-cached">
                              {t("badge_cached")}
                            </span>
                          ) : cacheState === false ? (
                            <span className="sedl-cache-pill sedl-cache-pill-uncached">
                              {t("badge_uncached")}
                            </span>
                          ) : null}
                          {activeSection === "torrents" ? (
                            <span className="sedl-option-links-badge">{t("badge_torrent")}</span>
                          ) : match.uris.length > 1 ? (
                            <span className="sedl-option-links-badge">{display.meta}</span>
                          ) : null}
                        </span>
                      </span>
                      <span className="sedl-option-secondary">{display.releaseTitle}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            className="sedl-download-btn"
            disabled={loading || !selectedMatch || downloading}
            onClick={() => executeAction()}
          >
            {primaryButtonLabel}
          </button>

          <button
            type="button"
            className="sedl-secondary-action-btn"
            disabled={loading || !selectedMatch || downloading}
            title={secondaryTooltip}
            aria-label={secondaryTooltip}
            onClick={() => executeAction(secondaryAction)}
          >
            {secondaryAction === "aria2" ? <Aria2QueueIcon /> : <DownloadManagerIcon />}
          </button>
        </div>
      </div>

      {settingsOpen && (
        <div
          className="sedl-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Steam External DL Settings"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSettingsOpen(false);
            }
          }}
        >
          <div className="sedl-modal-container">
            <SourcesView
              initialTab={settingsTab}
              onClose={() => setSettingsOpen(false)}
              onConfigChanged={(nextTheme) => {
                if (nextTheme) {
                  setThemePref(nextTheme);
                  setResolvedTheme(resolveTheme(nextTheme, document));
                }
                void fetchMatches();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Steam Store DOM Injection Controller
// ---------------------------------------------------------------------------

let activeRoot: Root | null = null;
let activeAppId: string | null = null;
let storeObserver: MutationObserver | null = null;
let storeInitialized = false;

function getStoreAppId(loc: Location = window.location): string | null {
  const host = (loc.hostname || "").toLowerCase();
  const pathMatch = (loc.pathname || "").match(STORE_APP_PATH_REGEX);
  if (!pathMatch) return null;
  if (host && !host.includes("steampowered.com") && host !== "localhost" && host !== "127.0.0.1") {
    return null;
  }
  return pathMatch[1];
}

function readGameTitle(doc: Document = document): string {
  const nameEl =
    doc.querySelector<HTMLElement>(".apphub_AppName") ||
    doc.querySelector<HTMLElement>("#appHubAppName");
  const domTitle = nameEl?.textContent?.trim();
  if (domTitle) return domTitle;

  const fallback = (doc.title || "").replace(/\s+on\s+Steam\s*$/i, "").trim();
  return fallback || "This Game";
}

function readGameHeaderImage(doc: Document = document): string {
  const imgEl =
    doc.querySelector<HTMLImageElement>("img.game_header_image_full") ||
    doc.querySelector<HTMLImageElement>(".game_header_image_ctn img");
  const imgSrc = imgEl?.currentSrc || imgEl?.src || "";
  if (imgSrc && /^https?:\/\//i.test(imgSrc)) {
    return imgSrc;
  }
  const ogImg = doc.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content || "";
  if (ogImg && /^https?:\/\//i.test(ogImg)) {
    return ogImg;
  }
  return "";
}

function unmountStoreCard(): void {
  if (activeRoot) {
    try {
      activeRoot.unmount();
    } catch {
      // Ignore React unmount errors during page tear-down
    }
    activeRoot = null;
  }
  const existing = document.getElementById(CARD_MOUNT_ID);
  if (existing && existing.parentNode) {
    existing.parentNode.removeChild(existing);
  }
  activeAppId = null;
}

function tryInjectStoreCard(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const appId = getStoreAppId(window.location);
  if (!appId) {
    if (activeAppId !== null) {
      unmountStoreCard();
    }
    return;
  }

  const purchaseArea = document.getElementById("game_area_purchase");
  if (!purchaseArea) return;

  if (document.readyState === "loading" && !document.querySelector(".apphub_AppName")) {
    return;
  }

  const existingMount = document.getElementById(CARD_MOUNT_ID);
  if (existingMount && activeAppId === appId && purchaseArea.contains(existingMount)) {
    return;
  }

  unmountStoreCard();
  injectStyles(document);

  const gameTitle = readGameTitle(document);
  const headerImageUrl = readGameHeaderImage(document);
  const mountEl = document.createElement("div");
  mountEl.id = CARD_MOUNT_ID;

  const purchaseBoxes = purchaseArea.querySelectorAll<HTMLElement>(
    ":scope > .game_area_purchase_game_wrapper, :scope > .game_area_purchase_game"
  );
  if (purchaseBoxes.length > 0) {
    const lastBox = purchaseBoxes[purchaseBoxes.length - 1];
    lastBox.insertAdjacentElement("afterend", mountEl);
  } else {
    purchaseArea.appendChild(mountEl);
  }

  activeRoot = createRoot(mountEl);
  activeAppId = appId;
  activeRoot.render(
    <ExternalDownloadCard gameTitle={gameTitle} appId={appId} headerImageUrl={headerImageUrl} />
  );
}

export function initStoreInjector(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }
  if (storeInitialized) {
    tryInjectStoreCard();
    return () => {};
  }
  storeInitialized = true;

  let scheduled = false;
  const scheduleCheck = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => {
      scheduled = false;
      tryInjectStoreCard();
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleCheck, { once: true });
  } else {
    scheduleCheck();
  }

  storeObserver = new MutationObserver(scheduleCheck);
  if (document.body) {
    storeObserver.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener(
      "DOMContentLoaded",
      () => {
        if (document.body && storeObserver) {
          storeObserver.observe(document.body, { childList: true, subtree: true });
        }
      },
      { once: true }
    );
  }

  const origPushState = window.history.pushState;
  const origReplaceState = window.history.replaceState;

  window.history.pushState = function (...args: Parameters<History["pushState"]>) {
    const res = origPushState.apply(this, args);
    scheduleCheck();
    return res;
  };
  window.history.replaceState = function (...args: Parameters<History["replaceState"]>) {
    const res = origReplaceState.apply(this, args);
    scheduleCheck();
    return res;
  };
  window.addEventListener("popstate", scheduleCheck);

  return () => {
    storeInitialized = false;
    window.removeEventListener("popstate", scheduleCheck);
    window.history.pushState = origPushState;
    window.history.replaceState = origReplaceState;
    if (storeObserver) {
      storeObserver.disconnect();
      storeObserver = null;
    }
    unmountStoreCard();
  };
}

// Auto-initialize immediately when injected into any Steam Store WebKit page
if (typeof window !== "undefined") {
  if (getStoreAppId(window.location) !== null) {
    initStoreInjector();
  }
  if ((window.location.hostname || "").toLowerCase().includes("steampowered.com")) {
    initRecentlyViewedEnhancer();
  }
}

// ---------------------------------------------------------------------------
// Millennium Frontend Plugin Export (SteamUI Settings / Sidebar + FDM Overlay)
// ---------------------------------------------------------------------------

const getFDMDownloads =
  typeof callable === "function"
    ? callable<[], string>("get_fdm_downloads")
    : async () => "[]";

const getAria2Downloads =
  typeof callable === "function"
    ? callable<[], string>("aria2_get_downloads")
    : async () => "[]";

const pauseAria2Download =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("aria2_pause")
    : async () => '{"ok":false}';

const resumeAria2Download =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("aria2_resume")
    : async () => '{"ok":false}';

const removeAria2Download =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("aria2_remove")
    : async () => '{"ok":false}';

const retryAria2Download =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("aria2_retry")
    : async () => '{"ok":false}';

const openAria2DownloadFolder =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("open_download_folder")
    : async () => '{"ok":false}';

const checkPluginUpdateRpc =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("check_plugin_update")
    : async () => '{"ok":false}';

const installPluginUpdateRpc =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("install_plugin_update")
    : async () => '{"ok":false}';

const openUrlInBrowserRpc =
  typeof callable === "function"
    ? callable<[{ payload: string }], string>("open_url_in_browser")
    : async () => '{"ok":false}';

const pluginFactory = () => {
  injectStyles(document);
  const cleanupStore = initStoreInjector();
  const cleanupRecentlyViewed = initRecentlyViewedEnhancer();
  const stopFDMOverlay = startFDMOverlay(() => getFDMDownloads());
  const stopAria2Overlay = startAria2Overlay({
    getDownloads: () => getAria2Downloads(),
    pause: (gid: string) => pauseAria2Download({ payload: JSON.stringify({ gid }) }),
    resume: (gid: string) => resumeAria2Download({ payload: JSON.stringify({ gid }) }),
    remove: (gid: string) => removeAria2Download({ payload: JSON.stringify({ gid }) }),
    retry: (gid: string) => retryAria2Download({ payload: JSON.stringify({ gid }) }),
    openFolder: (dir: string) => openAria2DownloadFolder({ payload: JSON.stringify({ dir }) }),
  });
  const stopUpdateNotifier = startUpdateNotifier({
    checkUpdate: (force?: boolean) =>
      checkPluginUpdateRpc({ payload: JSON.stringify({ force: Boolean(force) }) }),
    installUpdate: (downloadUrl?: string) =>
      installPluginUpdateRpc({
        payload: JSON.stringify(downloadUrl ? { download_url: downloadUrl } : {}),
      }),
    openUrl: (url: string) =>
      openUrlInBrowserRpc({ payload: JSON.stringify({ url, mode: "external_browser" }) }),
  });

  const cleanupAll = () => {
    stopUpdateNotifier();
    stopAria2Overlay();
    stopFDMOverlay();
    cleanupRecentlyViewed();
    cleanupStore();
  };

  const plugin = {
    title: "Steam External DL",
    titleView: <div>Steam External DL</div>,
    icon: <PluginIcon />,
    content: <SourcesView />,
    onDismount: cleanupAll,
    onUnload: cleanupAll,
  };
  return plugin;
};

let exportedPlugin: unknown;
try {
  exportedPlugin =
    typeof definePlugin === "function" ? definePlugin(pluginFactory) : pluginFactory;
} catch {
  exportedPlugin = pluginFactory;
}

export default exportedPlugin;
