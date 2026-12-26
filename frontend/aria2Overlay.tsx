/**
 * Steam External DL - Live aria2c Steam UI Overlay
 *
 * Strictly scoped to ONLY two Steam UI locations (never injects onto Library game pages):
 *   1. Steam's bottom status bar (`#aria2-steam-bottom-bar`) — compact progress pill with
 *      aria2 badge, game title, progress bar, %, live speed, and Pause/Resume toggle.
 *   2. Steam's Downloads page (`#aria2-steam-downloads-card`) — seamlessly takes over the
 *      top Active Download hero slot (hiding Steam's empty 0 B/s TopSection while idle,
 *      and restoring it immediately when empty or when Steam downloads natively), with
 *      flicker-free in-place DOM updates, real Steam Store header artwork + blurred hero
 *      backdrop, NETWORK / PEAK / TIME LEFT telemetry, live blue speed graph, and native
 *      Pause / Resume / Cancel controls.
 */

import { findClassModule } from "@steambrew/client";
import { detectSteamLocale, t } from "./i18n";

export interface Aria2DownloadItem {
  gid: string;
  name: string;
  dir?: string;
  extract_dir?: string;
  extracted?: boolean;
  game_title?: string;
  app_id?: string;
  image_url?: string;
  status: "active" | "extracting" | "waiting" | "paused" | "complete" | "error" | "removed" | string;
  total_bytes: number;
  completed_bytes: number;
  speed_bps: number;
  progress: number;
}

export interface Aria2OverlayControls {
  getDownloads: () => Promise<Aria2DownloadItem[] | string | unknown>;
  pause: (gid: string) => Promise<unknown>;
  resume: (gid: string) => Promise<unknown>;
  remove: (gid: string) => Promise<unknown>;
  retry?: (gid: string) => Promise<unknown>;
  openFolder?: (dir: string) => Promise<unknown>;
}

const BOTTOM_BAR_ID = "aria2-steam-bottom-bar";
const DOWNLOADS_CARD_ID = "aria2-steam-downloads-card";
const OVERLAY_STYLE_ID = "aria2-steam-overlay-styles";
const HIDE_TOP_ATTR = "data-aria2-hide-native-top";
const HIDE_STATUS_ATTR = "data-aria2-hide-native-status";
const SCHEDULE_STORAGE_KEY = "sedl_aria2_schedules_v1";
const POLL_MS = 1000;
const GRAPH_SAMPLES = 36;

// Scheduled start timestamps (gid -> target epoch ms)
const scheduledStartByGid = new Map<string, number>();
let schedulePopoverGid: string | null = null;
let lastKnownDownloads: Aria2DownloadItem[] = [];

function loadSchedules(): void {
  try {
    const raw = window.localStorage?.getItem(SCHEDULE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, number>;
    if (!parsed || typeof parsed !== "object") return;
    const now = Date.now();
    for (const [gid, ts] of Object.entries(parsed)) {
      if (typeof ts === "number" && ts > now - 60000) {
        scheduledStartByGid.set(gid, ts);
      }
    }
  } catch {
    // Ignore storage errors
  }
}

function saveSchedules(): void {
  try {
    const obj: Record<string, number> = {};
    scheduledStartByGid.forEach((ts, gid) => {
      obj[gid] = ts;
    });
    window.localStorage?.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore storage errors
  }
}

function formatCountdownMs(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

const FALLBACK_DOWNLOADS_CLASSES = {
  DownloadsPage: "_1bq4x9pa4-9RLY-dXWUZTp",
  TopSection: "_373v1eWNyaPKhgnea9FZSt",
};

interface SteamDownloadsClasses {
  DownloadsPage?: string;
  TopSection?: string;
}

interface SteamBottomBarClasses {
  BottomBar?: string;
  BottomBarContainer?: string;
  DownloadStatus?: string;
  DownloadStatusContent?: string;
  DetailedDownloadProgress?: string;
  Queue?: string;
}

let cachedDownloadsClasses: SteamDownloadsClasses | null = null;
let cachedBottomBarClasses: SteamBottomBarClasses | null = null;

interface SpeedTelemetry {
  peakBps: number;
  history: number[];
}

const telemetryByGid = new Map<string, SpeedTelemetry>();

function updateTelemetry(item: Aria2DownloadItem): SpeedTelemetry {
  let entry = telemetryByGid.get(item.gid);
  if (!entry) {
    entry = { peakBps: 0, history: new Array(GRAPH_SAMPLES).fill(0) };
    telemetryByGid.set(item.gid, entry);
  }
  const spd = item.status === "active" || item.status === "extracting" ? Math.max(0, item.speed_bps) : 0;
  if (spd > entry.peakBps) entry.peakBps = spd;
  entry.history.push(spd);
  if (entry.history.length > GRAPH_SAMPLES) {
    entry.history.splice(0, entry.history.length - GRAPH_SAMPLES);
  }
  return entry;
}

function pruneTelemetry(activeGids: Set<string>): void {
  telemetryByGid.forEach((_val, gid) => {
    if (!activeGids.has(gid)) {
      telemetryByGid.delete(gid);
    }
  });
}

function getDownloadsClasses(): SteamDownloadsClasses {
  if (cachedDownloadsClasses) return cachedDownloadsClasses;
  try {
    if (typeof findClassModule === "function") {
      const found = findClassModule(
        (m: Record<string, unknown>) =>
          Boolean(m && typeof m.DownloadsPage === "string" && typeof m.TopSection === "string")
      ) as SteamDownloadsClasses | undefined;
      if (found?.DownloadsPage) {
        cachedDownloadsClasses = found;
        return found;
      }
    }
  } catch {
    // Fallback to static hashes
  }
  return FALLBACK_DOWNLOADS_CLASSES;
}

function getBottomBarClasses(): SteamBottomBarClasses {
  if (cachedBottomBarClasses) return cachedBottomBarClasses;
  const merged: SteamBottomBarClasses = {};
  try {
    if (typeof findClassModule === "function") {
      // DownloadStatusContent & DetailedDownloadProgress are unique to Steam's bottombar CSS module
      const barMod = findClassModule(
        (m: Record<string, unknown>) =>
          Boolean(
            m &&
              (typeof m.DownloadStatusContent === "string" ||
                typeof m.DetailedDownloadProgress === "string" ||
                (typeof m.BottomBar === "string" &&
                  (typeof m.DownloadStatus === "string" ||
                    typeof m.AddGameButton === "string" ||
                    typeof m.FriendsButton === "string" ||
                    typeof m.Queue === "string")))
          )
      ) as SteamBottomBarClasses | undefined;
      if (barMod) {
        Object.assign(merged, barMod);
        cachedBottomBarClasses = merged;
        return merged;
      }
    }
  } catch {
    // Fallback to substring & DOM heuristics
  }
  return merged;
}

/**
 * Format a byte count into a clean human-readable string (B, KB, MB, GB, TB).
 */
export function formatBytes(bytes: number): string {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value <= 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  let scaled = value;
  let unitIdx = 0;

  while (scaled >= 1024 && unitIdx < units.length - 1) {
    scaled /= 1024;
    unitIdx++;
  }

  if (unitIdx === 0) return `${Math.round(scaled)} B`;
  const decimals = scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2;
  return `${scaled.toFixed(decimals)} ${units[unitIdx]}`;
}

function formatPercent(progress: number, complete: boolean): string {
  if (complete) return "100%";
  const clamped = Math.max(0, Math.min(99.9, progress));
  if (clamped < 10) return `${clamped.toFixed(1)}%`;
  return `${Math.floor(clamped)}%`;
}

function formatEta(totalBytes: number, completedBytes: number, speedBps: number): string {
  if (totalBytes <= 0 || completedBytes >= totalBytes || speedBps <= 0) return "--";
  const remainingSec = Math.ceil((totalBytes - completedBytes) / speedBps);
  if (!Number.isFinite(remainingSec) || remainingSec <= 0) return "--";
  const hrs = Math.floor(remainingSec / 3600);
  const mins = Math.floor((remainingSec % 3600) / 60);
  const secs = remainingSec % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

function getDisplayTitle(item: Aria2DownloadItem): string {
  if (item.game_title && item.game_title.trim()) return item.game_title.trim();
  return item.name;
}

function getImageCandidates(item: Aria2DownloadItem): string[] {
  const list: string[] = [];
  const push = (u?: string) => {
    const clean = (u || "").trim();
    if (clean && !list.includes(clean)) list.push(clean);
  };
  push(item.image_url);
  if (item.app_id) {
    push(`https://cdn.akamai.steamstatic.com/steam/apps/${item.app_id}/header.jpg`);
    push(`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${item.app_id}/header.jpg`);
    push(`https://cdn.cloudflare.steamstatic.com/steam/apps/${item.app_id}/capsule_616x353.jpg`);
  }
  return list;
}

function formatSubtitle(item: Aria2DownloadItem): string {
  const cleanDir = (item.dir || "").replace(/\//g, "\\").trim();
  if (cleanDir && item.game_title) {
    return cleanDir;
  }
  if (item.total_bytes > 0) {
    return formatBytes(item.total_bytes);
  }
  return cleanDir || item.name;
}

const ARIA2_OVERLAY_CSS = `
/* ==========================================================================
   Steam External DL - Native Steam-Style aria2c Downloads Hero & Bottom Pill
   ========================================================================== */
[${HIDE_TOP_ATTR}="1"] {
  display: none !important;
}

/* Keep layout footprint intact so Add a Game (left) and Friends & Chat (right) stay perfectly aligned */
[${HIDE_STATUS_ATTR}="1"] {
  visibility: hidden !important;
  pointer-events: none !important;
}

/* Horizontal pill mode (Vanilla Steam bottom bar) */
#${BOTTOM_BAR_ID} {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 26px;
  max-width: 420px;
  padding: 0 10px 0 10px;
  margin: 0 8px;
  border-radius: 999px;
  background: #171a21;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  font-size: 11.5px;
  line-height: 1;
  flex-shrink: 1;
  min-width: 0;
  box-sizing: border-box;
  z-index: 25;
  cursor: pointer;
}

#${BOTTOM_BAR_ID}.aria2-pill-centered {
  position: absolute !important;
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: 0 !important;
  z-index: 30 !important;
}

/* Custom bar inserted directly inside SpaceTheme's Userpanel (between User Profile & Notifications row) */
#${BOTTOM_BAR_ID}.aria2-pill-stacked {
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  justify-content: center !important;
  gap: 5px !important;
  flex: 0 0 auto !important;
  width: 100% !important;
  max-width: 100% !important;
  height: auto !important;
  min-height: 42px !important;
  margin: 0 !important;
  padding: 7px 9px !important;
  border-radius: var(--st-border-radius, 8px) !important;
  background: rgb(var(--st-color-3, 26, 30, 38)) !important;
  border: 1px solid rgba(255, 255, 255, 0.06) !important;
  box-shadow: none !important;
  position: relative !important;
  visibility: visible !important;
  opacity: 1 !important;
  z-index: 2 !important;
  box-sizing: border-box !important;
  transition: background-color 0.15s ease, border-color 0.15s ease !important;
}

#${BOTTOM_BAR_ID}.aria2-pill-stacked:hover {
  background: rgb(var(--st-color-1, 34, 40, 52)) !important;
  border-color: rgba(26, 159, 255, 0.38) !important;
}

/* Give SpaceTheme's game list extra bottom breathing room while our bar is expanded inside Userpanel */
body:has(.userpanel-buttoncontainer):has(#${BOTTOM_BAR_ID}.aria2-pill-stacked) ._1ijTaXJJA5YWl_fW2IxcaT {
  margin-bottom: calc(90px + 6px + 52px + 16px) !important;
}

#${BOTTOM_BAR_ID}.aria2-pill-floating {
  position: fixed !important;
  left: 10px !important;
  bottom: 56px !important;
  width: 230px !important;
  max-width: calc(100vw - 24px) !important;
  padding: 8px 10px !important;
  border-radius: 8px !important;
  background: #14171e !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55) !important;
  z-index: 99999 !important;
}

.aria2-stacked-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  min-width: 0;
}

.aria2-stacked-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

#${BOTTOM_BAR_ID}.aria2-pill-stacked .aria2-pill-name {
  max-width: none;
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 500;
  color: #d8dee9;
}

#${BOTTOM_BAR_ID}.aria2-pill-stacked .aria2-pill-track {
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
}

#${BOTTOM_BAR_ID}.aria2-pill-stacked .aria2-pill-speed {
  font-size: 11px;
}

#${BOTTOM_BAR_ID}.aria2-pill-stacked .aria2-pill-pct {
  font-size: 11.5px;
}

#${BOTTOM_BAR_ID} * {
  box-sizing: border-box;
}

.aria2-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(26, 159, 255, 0.16);
  border: 1px solid rgba(26, 159, 255, 0.42);
  color: #66c0f4;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  flex-shrink: 0;
}

.aria2-pill-name {
  max-width: 135px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #f1f5f9;
  font-weight: 500;
}

.aria2-pill-track {
  display: block;
  width: 56px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  flex-shrink: 0;
}

.aria2-pill-fill {
  display: block;
  height: 100%;
  min-width: 0;
  border-radius: 999px;
  background: #1a9fff;
  transition: width 0.3s ease;
}

.aria2-pill-fill.aria2-fill-paused {
  background: #d9a441;
}

.aria2-pill-fill.aria2-fill-extracting {
  background: #22c55e;
}

.aria2-pill-pct {
  color: #cbd5e1;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.aria2-pill-speed {
  color: #1a9fff;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.aria2-pill-speed.aria2-speed-paused {
  color: #d9a441;
}

.aria2-pill-speed.aria2-speed-extracting {
  color: #4ade80;
}

.aria2-pill-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  color: #f1f5f9;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.14s ease, border-color 0.14s ease;
}

.aria2-pill-toggle:hover {
  background: rgba(26, 159, 255, 0.28);
  border-color: rgba(26, 159, 255, 0.6);
}

.aria2-pill-extra {
  color: #94a3b8;
  font-size: 10.5px;
  flex-shrink: 0;
}

/* ==========================================================================
   Steam Downloads Page - Native Active Game Download Hero + Queue
   ========================================================================== */
#${DOWNLOADS_CARD_ID} {
  margin: 14px 24px 16px 24px;
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

#${DOWNLOADS_CARD_ID} * {
  box-sizing: border-box;
}

.aria2-hero {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  background: linear-gradient(115deg, #0d2542 0%, #101722 46%, #0f131b 100%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.aria2-hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: left center;
  filter: blur(28px) saturate(1.25);
  opacity: 0.34;
  transform: scale(1.14);
  pointer-events: none;
  mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 55%, rgba(0, 0, 0, 0) 100%);
  -webkit-mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 55%, rgba(0, 0, 0, 0) 100%);
}

.aria2-hero-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.aria2-hero-left {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
  flex: 1 1 320px;
}

.aria2-cover-wrap {
  width: 214px;
  height: 100px;
  border-radius: 7px;
  overflow: hidden;
  flex-shrink: 0;
  background: linear-gradient(135deg, #1b2838 0%, #0f1722 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.52);
  display: flex;
  align-items: center;
  justify-content: center;
}

.aria2-cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.aria2-cover-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: #66c0f4;
  opacity: 0.85;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.aria2-hero-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.aria2-hero-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #1a9fff;
}

.aria2-hero-kicker.aria2-kicker-paused {
  color: #f5c96b;
}

.aria2-hero-kicker.aria2-kicker-complete {
  color: #8ee052;
}

.aria2-hero-kicker.aria2-kicker-extracting {
  color: #4ade80;
}

.aria2-hero-kicker.aria2-kicker-error {
  color: #fca5a5;
}

.aria2-hero-title {
  margin: 0;
  font-size: 21px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.aria2-hero-sub {
  font-size: 12px;
  color: #8f98a0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Native Steam NETWORK / PEAK / TIME LEFT telemetry + live graph */
.aria2-telemetry {
  display: flex;
  align-items: center;
  gap: 22px;
  flex-shrink: 0;
}

.aria2-stat-group {
  display: flex;
  align-items: center;
  gap: 22px;
}

.aria2-stat {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.aria2-stat-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #8f98a0;
}

.aria2-stat-dot-net {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #1a9fff;
  display: inline-block;
}

.aria2-stat-dot-peak {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #66c0f4;
  display: inline-block;
}

.aria2-stat-dot-eta {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #5ba32b;
  display: inline-block;
}

.aria2-stat-value {
  font-size: 15px;
  font-weight: 600;
  color: #f8fafc;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.aria2-graph-wrap {
  width: 156px;
  height: 46px;
  padding: 5px 7px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: flex-end;
}

.aria2-graph-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.aria2-hero-bottom {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 16px;
}

.aria2-hero-progress-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.aria2-bar-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.11);
  overflow: hidden;
}

.aria2-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1a9fff 0%, #3fb5ff 100%);
  box-shadow: 0 0 10px rgba(26, 159, 255, 0.45);
  transition: width 0.35s ease;
}

.aria2-bar-fill.aria2-bar-paused {
  background: linear-gradient(90deg, #c9922c 0%, #e5b755 100%);
  box-shadow: none;
}

.aria2-bar-fill.aria2-bar-complete {
  background: linear-gradient(90deg, #5ba32b 0%, #75c93b 100%);
  box-shadow: 0 0 10px rgba(91, 163, 43, 0.4);
}

.aria2-bar-fill.aria2-bar-extracting {
  background: linear-gradient(90deg, #16a34a 0%, #4ade80 100%);
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.45);
}

.aria2-bar-fill.aria2-bar-error {
  background: #ef4444;
  box-shadow: none;
}

.aria2-hero-progress-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-variant-numeric: tabular-nums;
}

.aria2-dl-bytes {
  color: #aeb8c4;
}

.aria2-dl-pct {
  color: #1a9fff;
}

.aria2-dl-pct.aria2-pct-paused {
  color: #f5c96b;
}

.aria2-dl-pct.aria2-pct-complete {
  color: #8ee052;
}

.aria2-dl-pct.aria2-pct-error {
  color: #fca5a5;
}

.aria2-hero-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.aria2-steam-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.08);
  color: #eef3f8;
  font-size: 12.5px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.aria2-steam-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.aria2-steam-btn-primary {
  background: rgba(26, 159, 255, 0.22);
  border-color: rgba(26, 159, 255, 0.55);
  color: #8ed2ff;
}

.aria2-steam-btn-primary:hover {
  background: rgba(26, 159, 255, 0.36);
  color: #ffffff;
}

.aria2-steam-btn-icon {
  width: 36px;
  padding: 0;
}

.aria2-steam-btn-danger:hover {
  background: rgba(239, 68, 68, 0.28);
  border-color: rgba(239, 68, 68, 0.55);
  color: #fecaca;
}

.aria2-steam-btn-scheduled {
  background: rgba(124, 92, 255, 0.22);
  border-color: rgba(124, 92, 255, 0.55);
  color: #c4b5fd;
}

.aria2-steam-btn-scheduled:hover {
  background: rgba(124, 92, 255, 0.34);
  color: #ffffff;
}

.aria2-schedule-bar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 9px 12px;
  border-radius: 7px;
  background: rgba(124, 92, 255, 0.12);
  border: 1px solid rgba(124, 92, 255, 0.32);
  font-size: 12px;
  color: #e2e8f0;
}

.aria2-schedule-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.aria2-schedule-chip {
  height: 26px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  color: #f1f5f9;
  font-size: 11.5px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.aria2-schedule-chip:hover {
  background: rgba(124, 92, 255, 0.38);
  border-color: rgba(124, 92, 255, 0.7);
  color: #ffffff;
}

.aria2-schedule-time-input {
  height: 26px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(0, 0, 0, 0.35);
  color: #ffffff;
  font-size: 12px;
  font-family: inherit;
  color-scheme: dark;
}

.aria2-schedule-countdown {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: #c4b5fd;
  font-variant-numeric: tabular-nums;
}

/* Additional Queue Rows (styled like Steam's Scheduled / Up Next game rows) */
.aria2-queue-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.aria2-queue-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #e2e8f0;
  padding: 0 2px;
}

.aria2-queue-count {
  color: #8f98a0;
  font-weight: 500;
}

.aria2-queue-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 14px;
  border-radius: 8px;
  background: #171a21;
  border: 1px solid rgba(255, 255, 255, 0.07);
  transition: background 0.15s ease, border-color 0.15s ease;
}

.aria2-queue-row:hover {
  background: #1c212b;
  border-color: rgba(255, 255, 255, 0.13);
}

.aria2-thumb-wrap {
  width: 118px;
  height: 55px;
  border-radius: 5px;
  overflow: hidden;
  flex-shrink: 0;
  background: #0f141c;
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
}

.aria2-queue-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.aria2-queue-title {
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.aria2-queue-sub {
  font-size: 11.5px;
  color: #8f98a0;
  font-variant-numeric: tabular-nums;
}

.aria2-queue-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.aria2-queue-pct {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #cbd5e1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
`;

function getSteamDocuments(): Document[] {
  const docs: Document[] = [];
  const addDoc = (d?: Document | null) => {
    if (d && !docs.includes(d)) docs.push(d);
  };

  try {
    const popupManager = Reflect.get(globalThis, "g_PopupManager") as
      | {
          GetExistingPopup?: (name: string) => { window?: Window } | undefined;
          GetPopups?: () => Array<{ window?: Window }>;
          m_mapPopups?: Map<string, { window?: Window }>;
        }
      | undefined;

    if (popupManager) {
      const desktopWin = popupManager.GetExistingPopup?.("SP Desktop_uid0")?.window;
      if (desktopWin && !desktopWin.closed) addDoc(desktopWin.document);

      const bpmWin = popupManager.GetExistingPopup?.("SP BPM_uid0")?.window;
      if (bpmWin && !bpmWin.closed) addDoc(bpmWin.document);

      const allPopups = popupManager.GetPopups?.();
      if (Array.isArray(allPopups)) {
        for (const p of allPopups) {
          if (p?.window && !p.window.closed) addDoc(p.window.document);
        }
      }

      const mapPopups = popupManager.m_mapPopups;
      if (mapPopups && typeof mapPopups.forEach === "function") {
        mapPopups.forEach((p) => {
          if (p?.window && !p.window.closed) addDoc(p.window.document);
        });
      }
    }
  } catch {
    // Ignore popup manager lookup errors
  }

  if (typeof document !== "undefined" && document) {
    addDoc(document);
  }

  return docs;
}

function ensureStyles(doc: Document): void {
  if (!doc || !doc.head) return;
  let styleEl = doc.getElementById(OVERLAY_STYLE_ID) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = doc.createElement("style");
    styleEl.id = OVERLAY_STYLE_ID;
    doc.head.appendChild(styleEl);
  }
  if (styleEl.textContent !== ARIA2_OVERLAY_CSS) {
    styleEl.textContent = ARIA2_OVERLAY_CSS;
  }
}

function restoreHiddenNativeNodes(docs: Document[]): void {
  for (const doc of docs) {
    doc.querySelectorAll<HTMLElement>(`[${HIDE_TOP_ATTR}="1"]`).forEach((el) => {
      el.removeAttribute(HIDE_TOP_ATTR);
    });
    doc.querySelectorAll<HTMLElement>(`[${HIDE_STATUS_ATTR}="1"]`).forEach((el) => {
      el.removeAttribute(HIDE_STATUS_ATTR);
    });
  }
}

function restoreHiddenTopSections(docs: Document[]): void {
  for (const doc of docs) {
    const hidden = doc.querySelectorAll<HTMLElement>(`[${HIDE_TOP_ATTR}="1"]`);
    hidden.forEach((el) => el.removeAttribute(HIDE_TOP_ATTR));
  }
}

function restoreHiddenStatusNodes(docs: Document[]): void {
  for (const doc of docs) {
    const hidden = doc.querySelectorAll<HTMLElement>(`[${HIDE_STATUS_ATTR}="1"]`);
    hidden.forEach((el) => el.removeAttribute(HIDE_STATUS_ATTR));
  }
}

function removeElementById(docs: Document[], id: string): void {
  for (const doc of docs) {
    const el = doc.getElementById(id);
    if (el?.parentNode) el.parentNode.removeChild(el);
  }
}

function isElementVisible(el: HTMLElement): boolean {
  try {
    const win = el.ownerDocument?.defaultView;
    const rect = el.getBoundingClientRect();
    if (rect.width < 40 || rect.height < 14) return false;

    // Must actually lie inside the visible window viewport (rejects off-screen/scrolled-away elements)
    if (win) {
      if (rect.right <= 0 || rect.bottom <= 0 || rect.left >= win.innerWidth || rect.top >= win.innerHeight) {
        return false;
      }
      const style = win.getComputedStyle(el);
      if (style && (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) <= 0.05)) {
        return false;
      }
    }

    // Chromium checkVisibility verifies ALL ancestor display/visibility/opacity rules
    const checkVis = (el as unknown as {
      checkVisibility?: (opts?: { checkOpacity?: boolean; checkVisibilityCSS?: boolean }) => boolean;
    }).checkVisibility;
    if (typeof checkVis === "function") {
      if (!checkVis.call(el, { checkOpacity: true, checkVisibilityCSS: true })) {
        return false;
      }
    }

    // Also confirm the center point isn't completely covered by an unrelated overlay/panel
    const doc = el.ownerDocument;
    if (doc && typeof doc.elementFromPoint === "function") {
      const cx = Math.max(1, Math.min((win?.innerWidth || 1000) - 1, rect.left + rect.width / 2));
      const cy = Math.max(1, Math.min((win?.innerHeight || 800) - 1, rect.top + rect.height / 2));
      const hit = doc.elementFromPoint(cx, cy);
      if (hit && hit !== el && !el.contains(hit) && !hit.contains(el)) {
        return false;
      }
    }

    return true;
  } catch {
    return false;
  }
}

interface BottomBarTarget {
  doc: Document;
  container: HTMLElement;
  insertAfter?: HTMLElement;
  insertBefore?: HTMLElement;
  hideCenterEl?: HTMLElement | null;
  flexOrder?: string;
  stacked: boolean;
  centered?: boolean;
  floating?: boolean;
  floatRect?: { left: number; top: number; width: number };
}

function getAccountMenuClass(): string {
  try {
    if (typeof findClassModule === "function") {
      const mod = findClassModule(
        (m: Record<string, unknown>) =>
          Boolean(
            m &&
              typeof m.AccountMenu === "string" &&
              (typeof m.NotificationsButton === "string" ||
                typeof m.AnnouncementButton === "string" ||
                typeof m.TitleBarControls === "string" ||
                typeof m.Avatar === "string")
          )
      ) as { AccountMenu?: string } | undefined;
      if (mod?.AccountMenu) return mod.AccountMenu;
    }
  } catch {
    // Fallback to avatar geometry
  }
  return "";
}

/**
 * Find the User Profile card in the bottom-left sidebar (SpaceTheme) so we can insert our own
 * custom download bar directly underneath it (between User Profile and the Notifications row).
 */
function findBottomLeftProfileBar(
  docs: Document[]
): { doc: Document; profileEl: HTMLElement } | null {
  const accountClass = getAccountMenuClass();

  // 1. Direct AccountMenu class match in the bottom-left quadrant
  if (accountClass) {
    for (const doc of docs) {
      const win = doc.defaultView;
      if (!win) continue;
      const el = doc.querySelector<HTMLElement>(`.${accountClass}`);
      if (!el || !isElementVisible(el)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.left < win.innerWidth * 0.35 && rect.bottom >= win.innerHeight - 220 && rect.height >= 24 && rect.height <= 80) {
        return { doc, profileEl: el };
      }
    }
  }

  // 2. Fallback: locate the user's Steam avatar <img> in the bottom-left sidebar and walk up to its profile card
  for (const doc of docs) {
    const win = doc.defaultView;
    if (!win) continue;
    const imgs = doc.querySelectorAll<HTMLImageElement>("img");
    for (let i = 0; i < imgs.length; i++) {
      const img = imgs[i];
      const src = (img.currentSrc || img.src || "").toLowerCase();
      const rect = img.getBoundingClientRect();
      // Avatar is a square ~24-52px image near the bottom-left above the notification icons
      if (rect.width < 20 || rect.width > 56 || rect.height < 20 || rect.height > 56) continue;
      if (Math.abs(rect.width - rect.height) > 8) continue;
      if (rect.left > 120 || rect.bottom < win.innerHeight - 200 || rect.bottom > win.innerHeight - 24) {
        continue;
      }
      if (src && !src.includes("avatar") && !src.includes("steamcommunity") && !src.includes("steamstatic")) {
        continue;
      }

      // Walk up from avatar <img> to the rounded profile bar container (width ~140-340px, height ~30-72px)
      let card: HTMLElement = img;
      let cur: HTMLElement | null = img.parentElement;
      for (let depth = 0; depth < 6 && cur && cur !== doc.body; depth++) {
        const pRect = cur.getBoundingClientRect();
        if (pRect.width <= 360 && pRect.height <= 76 && pRect.left < 140) {
          card = cur;
          cur = cur.parentElement;
        } else {
          break;
        }
      }

      const finalRect = card.getBoundingClientRect();
      if (finalRect.width >= 120 && finalRect.height >= 26 && isElementVisible(card)) {
        return { doc, profileEl: card };
      }
    }
  }

  return null;
}

function findBottomBarContainer(docs: Document[]): BottomBarTarget | null {
  // 0. Exact SpaceTheme Userpanel match:
  //    SpaceTheme creates `.userpanel-buttoncontainer` (the 5 notification/settings buttons)
  //    inside its bottom-left flex-column Userpanel right below the User Profile card.
  //    Inserting directly before `.userpanel-buttoncontainer` places our bar cleanly between
  //    User Profile and Notifications with 100% matching width and zero overlap!
  for (const doc of docs) {
    const btnRow = doc.querySelector<HTMLElement>(".userpanel-buttoncontainer");
    if (btnRow && btnRow.parentElement && isElementVisible(btnRow)) {
      return {
        doc,
        container: btnRow.parentElement,
        insertBefore: btnRow,
        stacked: true,
      };
    }
  }

  // 1. Secondary SpaceTheme / sidebar profile match if `.userpanel-buttoncontainer` isn't present
  const profileHit = findBottomLeftProfileBar(docs);
  if (profileHit) {
    const { doc, profileEl } = profileHit;
    const win = doc.defaultView;
    const parent = profileEl.parentElement;
    if (parent && win) {
      const pStyle = win.getComputedStyle(profileEl);
      const parentStyle = win.getComputedStyle(parent);
      const isPositionedOutOfFlow = pStyle.position === "fixed" || pStyle.position === "absolute";
      const parentIsFlexRowNoWrap =
        parentStyle.display.includes("flex") &&
        parentStyle.flexDirection === "row" &&
        parentStyle.flexWrap === "nowrap";

      if (!isPositionedOutOfFlow && !parentIsFlexRowNoWrap) {
        return {
          doc,
          container: parent,
          insertAfter: profileEl,
          flexOrder: pStyle.order && pStyle.order !== "0" ? pStyle.order : "",
          stacked: true,
        };
      }

      // If profileEl is absolutely/fixed positioned, anchor cleanly right underneath its rect
      const rect = profileEl.getBoundingClientRect();
      return {
        doc,
        container: doc.body,
        stacked: true,
        floating: true,
        floatRect: {
          left: Math.max(6, Math.round(rect.left)),
          top: Math.round(rect.bottom + 4),
          width: Math.max(180, Math.round(rect.width)),
        },
      };
    }
  }

  // 2. Vanilla Steam fallback: horizontal BottomBar at bottom of window
  const bbClasses = getBottomBarClasses();
  const barSelectors = [
    bbClasses.BottomBar ? `.${bbClasses.BottomBar}` : "",
    bbClasses.BottomBarContainer ? `.${bbClasses.BottomBarContainer}` : "",
    '[class*="bottombar_BottomBar_"]',
  ].filter(Boolean);

  for (const doc of docs) {
    const winH = doc.defaultView?.innerHeight || 0;
    for (const selector of barSelectors) {
      const el = doc.querySelector<HTMLElement>(selector);
      if (el && isElementVisible(el)) {
        const rect = el.getBoundingClientRect();
        if (winH > 0 && rect.bottom < winH - 260) continue;
        const isStacked = rect.width > 0 && rect.width < 380;

        // In Vanilla Steam's wide horizontal BottomBar, find the centered "Manage Downloads" slot
        // so our pill replaces it dead-center without pushing Add a Game or Friends & Chat!
        let hideCenterEl: HTMLElement | null = null;
        if (!isStacked) {
          if (bbClasses.DownloadStatus) {
            hideCenterEl = el.querySelector<HTMLElement>(`.${bbClasses.DownloadStatus}`);
          }
          if (!hideCenterEl) {
            hideCenterEl = el.querySelector<HTMLElement>('[class*="DownloadStatus"]');
          }
          if (!hideCenterEl) {
            const kids = Array.from(el.children) as HTMLElement[];
            for (const kid of kids) {
              if (kid.id === BOTTOM_BAR_ID) continue;
              const txt = (kid.textContent || "").trim();
              if (/manage downloads|downloading|starting download/i.test(txt)) {
                hideCenterEl = kid;
                break;
              }
            }
          }
        }

        return {
          doc,
          container: el,
          hideCenterEl,
          stacked: isStacked,
          centered: !isStacked,
        };
      }
    }
  }

  // 3. Guaranteed visible fallback in SP Desktop_uid0
  for (const doc of docs) {
    if (doc.body && doc.defaultView && doc.defaultView.innerWidth >= 400 && doc.defaultView.innerHeight >= 300) {
      return {
        doc,
        container: doc.body,
        stacked: true,
        floating: true,
      };
    }
  }

  return null;
}

function findDownloadsPageContainer(
  docs: Document[]
): { doc: Document; container: HTMLElement; topSection: HTMLElement | null } | null {
  const dlClasses = getDownloadsClasses();
  const pageSelectors = [
    dlClasses.DownloadsPage ? `.${dlClasses.DownloadsPage}` : "",
    `.${FALLBACK_DOWNLOADS_CLASSES.DownloadsPage}`,
    '[class*="downloads_DownloadsPage_"]',
    '[class*="downloadgraph_"]',
  ].filter(Boolean);

  const topSelectors = [
    dlClasses.TopSection ? `:scope > .${dlClasses.TopSection}` : "",
    `:scope > .${FALLBACK_DOWNLOADS_CLASSES.TopSection}`,
    dlClasses.TopSection ? `.${dlClasses.TopSection}` : "",
    `.${FALLBACK_DOWNLOADS_CLASSES.TopSection}`,
  ].filter(Boolean);

  for (const doc of docs) {
    for (const selector of pageSelectors) {
      const container = doc.querySelector<HTMLElement>(selector);
      if (container) {
        let topSection: HTMLElement | null = null;
        for (const topSel of topSelectors) {
          topSection = container.querySelector<HTMLElement>(topSel);
          if (topSection) break;
        }
        return { doc, container, topSection };
      }
    }
  }
  return null;
}

/**
 * Returns true if Steam's native TopSection is currently idle (no native Steam game downloading).
 */
function isNativeTopSectionIdle(topSection: HTMLElement): boolean {
  const text = (topSection.textContent || "").replace(/\s+/g, " ").trim();
  if (!text) return true;
  // If Steam's TopSection has an active game download, it shows non-zero network/disk or a Play/Pause/Downloading state
  const hasZeroNet = /NETWORK\s*0\s*B\/s/i.test(text);
  const hasZeroDisk = /DISK USAGE\s*0\s*B\/s/i.test(text);
  const hasActiveProgress = /\b\d+%\b/.test(text) && /DOWNLOADING|VERIFYING|INSTALLING|PATCHING/i.test(text);
  return hasZeroNet && hasZeroDisk && !hasActiveProgress;
}

function normalizeDownloads(raw: unknown): Aria2DownloadItem[] {
  let data = raw;
  if (typeof raw === "string") {
    try {
      data = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(data)) return [];

  return data
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item) => ({
      gid: String(item.gid ?? ""),
      name: String(item.name ?? "Download"),
      dir: item.dir ? String(item.dir) : "",
      extract_dir: item.extract_dir ? String(item.extract_dir) : "",
      extracted: Boolean(item.extracted),
      game_title: item.game_title ? String(item.game_title) : "",
      app_id: item.app_id ? String(item.app_id) : "",
      image_url: item.image_url ? String(item.image_url) : "",
      status: String(item.status ?? "waiting").toLowerCase(),
      total_bytes: Number(item.total_bytes ?? 0) || 0,
      completed_bytes: Number(item.completed_bytes ?? 0) || 0,
      speed_bps: Math.max(0, Number(item.speed_bps ?? 0) || 0),
      progress: Math.max(0, Math.min(100, Number(item.progress ?? 0) || 0)),
    }))
    .filter((item) => item.gid.length > 0 && item.status !== "removed");
}

function createSvgIcon(
  doc: Document,
  kind: "pause" | "play" | "cancel" | "download" | "clock"
): SVGSVGElement {
  const ns = "http://www.w3.org/2000/svg";
  const svg = doc.createElementNS(ns, "svg");
  svg.setAttribute("width", "15");
  svg.setAttribute("height", "15");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  if (kind === "clock") {
    const circle = doc.createElementNS(ns, "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "12");
    circle.setAttribute("r", "9");
    const poly = doc.createElementNS(ns, "polyline");
    poly.setAttribute("points", "12 7 12 12 15.5 14");
    svg.appendChild(circle);
    svg.appendChild(poly);
    return svg;
  }

  if (kind === "pause") {
    const r1 = doc.createElementNS(ns, "rect");
    r1.setAttribute("x", "6");
    r1.setAttribute("y", "4");
    r1.setAttribute("width", "4");
    r1.setAttribute("height", "16");
    r1.setAttribute("fill", "currentColor");
    const r2 = doc.createElementNS(ns, "rect");
    r2.setAttribute("x", "14");
    r2.setAttribute("y", "4");
    r2.setAttribute("width", "4");
    r2.setAttribute("height", "16");
    r2.setAttribute("fill", "currentColor");
    svg.appendChild(r1);
    svg.appendChild(r2);
  } else if (kind === "play") {
    const poly = doc.createElementNS(ns, "polygon");
    poly.setAttribute("points", "6 4 20 12 6 20 6 4");
    poly.setAttribute("fill", "currentColor");
    svg.appendChild(poly);
  } else if (kind === "cancel") {
    const l1 = doc.createElementNS(ns, "line");
    l1.setAttribute("x1", "18");
    l1.setAttribute("y1", "6");
    l1.setAttribute("x2", "6");
    l1.setAttribute("y2", "18");
    const l2 = doc.createElementNS(ns, "line");
    l2.setAttribute("x1", "6");
    l2.setAttribute("y1", "6");
    l2.setAttribute("x2", "18");
    l2.setAttribute("y2", "18");
    svg.appendChild(l1);
    svg.appendChild(l2);
  } else {
    const p = doc.createElementNS(ns, "path");
    p.setAttribute("d", "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4");
    const poly = doc.createElementNS(ns, "polyline");
    poly.setAttribute("points", "7 10 12 15 17 10");
    const l = doc.createElementNS(ns, "line");
    l.setAttribute("x1", "12");
    l.setAttribute("y1", "15");
    l.setAttribute("x2", "12");
    l.setAttribute("y2", "3");
    svg.appendChild(p);
    svg.appendChild(poly);
    svg.appendChild(l);
  }

  return svg;
}

function createSpeedGraph(doc: Document, history: number[], peakBps: number, paused: boolean): SVGSVGElement {
  const ns = "http://www.w3.org/2000/svg";
  const svg = doc.createElementNS(ns, "svg");
  svg.setAttribute("class", "aria2-graph-svg");
  svg.setAttribute("viewBox", `0 0 ${GRAPH_SAMPLES * 4} 36`);
  svg.setAttribute("preserveAspectRatio", "none");

  const maxVal = Math.max(peakBps, ...history, 1);
  const fillColor = paused ? "#d9a441" : "#1a9fff";

  for (let i = 0; i < history.length; i++) {
    const ratio = Math.max(0, Math.min(1, history[i] / maxVal));
    const h = history[i] > 0 ? Math.max(2, Math.round(ratio * 34)) : 1;
    const rect = doc.createElementNS(ns, "rect");
    rect.setAttribute("x", String(i * 4));
    rect.setAttribute("y", String(36 - h));
    rect.setAttribute("width", "2.6");
    rect.setAttribute("height", String(h));
    rect.setAttribute("rx", "1");
    rect.setAttribute("fill", fillColor);
    rect.setAttribute("opacity", history[i] > 0 ? String(0.45 + 0.55 * ratio) : "0.14");
    svg.appendChild(rect);
  }

  return svg;
}

function createCoverArt(
  doc: Document,
  item: Aria2DownloadItem,
  small: boolean,
  onResolvedImage?: (url: string) => void
): HTMLElement {
  const wrap = doc.createElement("div");
  wrap.className = small ? "aria2-thumb-wrap" : "aria2-cover-wrap";

  const candidates = getImageCandidates(item);
  let idx = 0;

  const showFallback = () => {
    wrap.textContent = "";
    const ph = doc.createElement("div");
    ph.className = "aria2-cover-placeholder";
    ph.appendChild(createSvgIcon(doc, "download"));
    wrap.appendChild(ph);
  };

  if (candidates.length === 0) {
    showFallback();
    return wrap;
  }

  const img = doc.createElement("img");
  img.className = "aria2-cover-img";
  img.alt = getDisplayTitle(item);
  img.src = candidates[0];

  img.addEventListener("load", () => {
    if (onResolvedImage && img.src) {
      onResolvedImage(img.src);
    }
  });

  img.addEventListener("error", () => {
    idx += 1;
    if (idx < candidates.length) {
      img.src = candidates[idx];
    } else {
      showFallback();
    }
  });

  wrap.appendChild(img);
  return wrap;
}

// ---------------------------------------------------------------------------
// Bottom Bar Pill (In-Place Flicker-Free Updates)
// ---------------------------------------------------------------------------

interface BottomPillRefs {
  sig: string;
  nameEl: HTMLElement;
  fillEl: HTMLElement;
  pctEl: HTMLElement;
  speedEl: HTMLElement;
  extraEl: HTMLElement;
}

let cachedPillRefs: BottomPillRefs | null = null;

function renderBottomBarPill(
  docs: Document[],
  downloads: Aria2DownloadItem[],
  controls: Aria2OverlayControls,
  refreshNow: () => void
): void {
  const inProgress = downloads.filter(
    (d) =>
      d.status === "active" ||
      d.status === "extracting" ||
      d.status === "waiting" ||
      d.status === "paused"
  );
  if (inProgress.length === 0) {
    cachedPillRefs = null;
    restoreHiddenStatusNodes(docs);
    removeElementById(docs, BOTTOM_BAR_ID);
    return;
  }

  const target = findBottomBarContainer(docs);
  if (!target) {
    cachedPillRefs = null;
    restoreHiddenStatusNodes(docs);
    removeElementById(docs, BOTTOM_BAR_ID);
    return;
  }

  const { doc, container, insertAfter, insertBefore, hideCenterEl, flexOrder, stacked, centered, floating, floatRect } = target;
  ensureStyles(doc);

  for (const otherDoc of docs) {
    if (otherDoc !== doc) {
      const stale = otherDoc.getElementById(BOTTOM_BAR_ID);
      if (stale?.parentNode) stale.parentNode.removeChild(stale);
      otherDoc.querySelectorAll<HTMLElement>(`[${HIDE_STATUS_ATTR}="1"]`).forEach((el) => {
        el.removeAttribute(HIDE_STATUS_ATTR);
      });
    }
  }

  // On Vanilla Steam horizontal BottomBar, hide idle "Manage Downloads" cleanly (preserving 3-col layout)
  // and position our pill dead-center without shifting Add a Game or Friends & Chat.
  doc.querySelectorAll<HTMLElement>(`[${HIDE_STATUS_ATTR}="1"]`).forEach((el) => {
    if (el !== hideCenterEl) el.removeAttribute(HIDE_STATUS_ATTR);
  });
  if (centered) {
    const win = doc.defaultView;
    if (win && win.getComputedStyle(container).position === "static") {
      container.style.position = "relative";
    }
    if (hideCenterEl) {
      hideCenterEl.setAttribute(HIDE_STATUS_ATTR, "1");
    }
  }

  const primary =
    inProgress.find((d) => d.status === "active" || d.status === "extracting") || inProgress[0];
  const displayName = getDisplayTitle(primary);
  const isPaused = primary.status === "paused";
  const isExtracting = primary.status === "extracting";
  const totalSpeed = inProgress.reduce(
    (sum, d) => sum + (d.status === "active" || d.status === "extracting" ? d.speed_bps : 0),
    0
  );
  const locale = detectSteamLocale(doc);
  const pctText = formatPercent(primary.progress, false);
  const speedText = isPaused
    ? t("ov_paused_label", undefined, doc)
    : isExtracting
      ? totalSpeed > 0
        ? `${formatBytes(totalSpeed)}/s`
        : t("ov_extracting_label", undefined, doc)
      : `${formatBytes(totalSpeed)}/s`;
  const sig = `${locale}|${primary.gid}|${primary.status}|${stacked ? "S" : "H"}|${centered ? "C" : "N"}|${floating ? "F" : "I"}`;

  const mountPill = (el: HTMLElement) => {
    if (insertBefore && insertBefore.parentNode === container) {
      if (el.nextSibling !== insertBefore) {
        insertBefore.insertAdjacentElement("beforebegin", el);
      }
    } else if (insertAfter && insertAfter.parentNode === container) {
      if (insertAfter.nextSibling !== el) {
        insertAfter.insertAdjacentElement("afterend", el);
      }
    } else if (el.parentNode !== container) {
      container.appendChild(el);
    }
    el.style.order = flexOrder || "";
    if (floating && floatRect) {
      el.style.setProperty("left", `${floatRect.left}px`, "important");
      el.style.setProperty("top", `${floatRect.top}px`, "important");
      el.style.setProperty("bottom", "auto", "important");
      el.style.setProperty("width", `${floatRect.width}px`, "important");
    } else {
      el.style.removeProperty("left");
      el.style.removeProperty("top");
      el.style.removeProperty("bottom");
      el.style.removeProperty("width");
    }
  };

  let pill = doc.getElementById(BOTTOM_BAR_ID);
  if (!pill || pill.parentNode !== container || !cachedPillRefs || cachedPillRefs.sig !== sig) {
    if (!pill) {
      pill = doc.createElement("div");
      pill.id = BOTTOM_BAR_ID;
      pill.setAttribute("role", "status");
      pill.addEventListener("click", () => {
        try {
          const sc = Reflect.get(globalThis, "SteamClient") as
            | { URL?: { ExecuteSteamURL?: (url: string) => void } }
            | undefined;
          sc?.URL?.ExecuteSteamURL?.("steam://open/downloads");
        } catch {
          // Ignore navigation errors
        }
      });
    }
    mountPill(pill);

    pill.className = stacked
      ? floating
        ? "aria2-pill-stacked aria2-pill-floating"
        : "aria2-pill-stacked"
      : centered
        ? "aria2-pill-centered"
        : "";
    pill.textContent = "";

    const nameEl = doc.createElement("span");
    nameEl.className = "aria2-pill-name";

    const track = doc.createElement("span");
    track.className = "aria2-pill-track";
    const fillEl = doc.createElement("span");
    fillEl.className = `aria2-pill-fill${
      isExtracting ? " aria2-fill-extracting" : isPaused ? " aria2-fill-paused" : ""
    }`;
    track.appendChild(fillEl);

    const pctEl = doc.createElement("span");
    pctEl.className = "aria2-pill-pct";

    const speedEl = doc.createElement("span");
    speedEl.className = `aria2-pill-speed${
      isExtracting ? " aria2-speed-extracting" : isPaused ? " aria2-speed-paused" : ""
    }`;

    const toggleBtn = doc.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "aria2-pill-toggle";
    toggleBtn.title = isPaused ? t("ov_resume_tip", undefined, doc) : t("ov_pause_tip", undefined, doc);
    toggleBtn.setAttribute("aria-label", toggleBtn.title);
    toggleBtn.textContent = isPaused ? "▶" : "❚❚";
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      const action = isPaused ? controls.resume(primary.gid) : controls.pause(primary.gid);
      void action.finally(refreshNow);
    });

    const extraEl = doc.createElement("span");
    extraEl.className = "aria2-pill-extra";

    if (stacked) {
      // SpaceTheme / narrow sidebar layout:
      // Row 1: Game Title .......... 12% · 42 MB/s [❚❚]
      // Row 2: [========= progress bar =========]
      const topRow = doc.createElement("div");
      topRow.className = "aria2-stacked-top";
      const rightGroup = doc.createElement("div");
      rightGroup.className = "aria2-stacked-right";
      rightGroup.appendChild(speedEl);
      rightGroup.appendChild(pctEl);
      rightGroup.appendChild(extraEl);
      rightGroup.appendChild(toggleBtn);
      topRow.appendChild(nameEl);
      topRow.appendChild(rightGroup);
      pill.appendChild(topRow);
      pill.appendChild(track);
    } else {
      const badge = doc.createElement("span");
      badge.className = "aria2-badge";
      badge.textContent = "aria2";
      pill.appendChild(badge);
      pill.appendChild(nameEl);
      pill.appendChild(track);
      pill.appendChild(pctEl);
      pill.appendChild(speedEl);
      pill.appendChild(toggleBtn);
      pill.appendChild(extraEl);
    }

    cachedPillRefs = { sig, nameEl, fillEl, pctEl, speedEl, extraEl };
  } else {
    mountPill(pill);
  }

  pill.title = `${displayName} — ${formatBytes(primary.completed_bytes)}${
    primary.total_bytes > 0 ? ` / ${formatBytes(primary.total_bytes)}` : ""
  } (${pctText} · ${speedText})`;

  cachedPillRefs.nameEl.textContent = displayName;
  cachedPillRefs.fillEl.style.width = `${primary.progress}%`;
  cachedPillRefs.pctEl.textContent = pctText;
  cachedPillRefs.speedEl.textContent = speedText;
  cachedPillRefs.extraEl.textContent = inProgress.length > 1 ? `+${inProgress.length - 1}` : "";
  cachedPillRefs.extraEl.style.display = inProgress.length > 1 ? "" : "none";
}

// ---------------------------------------------------------------------------
// Steam Downloads Page Hero & Queue (In-Place Flicker-Free Updates)
// ---------------------------------------------------------------------------

interface QueueRowRefs {
  gid: string;
  subEl: HTMLElement;
  fillEl: HTMLElement;
  pctEl: HTMLElement;
}

interface DownloadsCardRefs {
  sig: string;
  netVal: HTMLElement;
  peakVal: HTMLElement;
  etaVal: HTMLElement;
  graphWrap: HTMLElement;
  barFill: HTMLElement;
  bytesSpan: HTMLElement;
  pctSpan: HTMLElement;
  schedCountdownEl: HTMLElement | null;
  queueRows: Map<string, QueueRowRefs>;
}

let cachedCardRefs: DownloadsCardRefs | null = null;

function renderDownloadsPageCard(
  docs: Document[],
  downloads: Aria2DownloadItem[],
  controls: Aria2OverlayControls,
  refreshNow: () => void
): void {
  if (downloads.length === 0) {
    cachedCardRefs = null;
    restoreHiddenTopSections(docs);
    removeElementById(docs, DOWNLOADS_CARD_ID);
    return;
  }

  const target = findDownloadsPageContainer(docs);
  if (!target) {
    cachedCardRefs = null;
    restoreHiddenTopSections(docs);
    removeElementById(docs, DOWNLOADS_CARD_ID);
    return;
  }

  const { doc, container, topSection } = target;
  ensureStyles(doc);

  for (const otherDoc of docs) {
    if (otherDoc !== doc) {
      const stale = otherDoc.getElementById(DOWNLOADS_CARD_ID);
      if (stale?.parentNode) stale.parentNode.removeChild(stale);
      const staleHidden = otherDoc.querySelectorAll<HTMLElement>(`[${HIDE_TOP_ATTR}="1"]`);
      staleHidden.forEach((el) => el.removeAttribute(HIDE_TOP_ATTR));
    }
  }

  // Seamlessly take over Steam's idle 0 B/s TopSection so there's only ONE hero banner!
  if (topSection) {
    if (isNativeTopSectionIdle(topSection)) {
      topSection.setAttribute(HIDE_TOP_ATTR, "1");
    } else {
      topSection.removeAttribute(HIDE_TOP_ATTR);
    }
  }

  let card = doc.getElementById(DOWNLOADS_CARD_ID);
  if (!card) {
    card = doc.createElement("section");
    card.id = DOWNLOADS_CARD_ID;
    card.setAttribute("aria-label", "Active Download");
    container.prepend(card);
  } else if (card.parentNode !== container || container.firstElementChild !== card) {
    container.prepend(card);
  }

  const rank = (s: string) =>
    s === "active"
      ? 0
      : s === "extracting"
        ? 1
        : s === "paused"
          ? 2
          : s === "waiting"
            ? 3
            : s === "complete"
              ? 4
              : 5;
  const sorted = [...downloads].sort((a, b) => rank(a.status) - rank(b.status));
  const heroItem = sorted[0];
  const queueItems = sorted.slice(1);

  const locale = detectSteamLocale(doc);
  const heroHasSchedule = scheduledStartByGid.has(heroItem.gid);
  const popoverOpen = schedulePopoverGid === heroItem.gid;
  const structuralSig =
    locale +
    "|" +
    (heroHasSchedule ? "S1" : "S0") +
    "|" +
    (popoverOpen ? "P1" : "P0") +
    "|" +
    sorted
      .map(
        (d) =>
          `${d.gid}:${d.status}:${d.extracted ? "1" : "0"}:${d.image_url || ""}:${d.game_title || d.name}`
      )
      .join("|");

  const isActive = heroItem.status === "active";
  const isExtracting = heroItem.status === "extracting";
  const isPaused = heroItem.status === "paused";
  const isComplete = heroItem.status === "complete";
  const isError = heroItem.status === "error";
  const telemetry = telemetryByGid.get(heroItem.gid) || {
    peakBps: heroItem.speed_bps,
    history: new Array(GRAPH_SAMPLES).fill(0),
  };

  // Rebuild DOM ONLY when the list, statuses, or artwork change (zero flicker on 1s updates!)
  if (!cachedCardRefs || cachedCardRefs.sig !== structuralSig || card.childElementCount === 0) {
    card.textContent = "";

    const hero = doc.createElement("div");
    hero.className = "aria2-hero";

    const bg = doc.createElement("div");
    bg.className = "aria2-hero-bg";
    const initialBg = getImageCandidates(heroItem)[0];
    if (initialBg) {
      bg.style.backgroundImage = `url("${initialBg}")`;
    }
    hero.appendChild(bg);

    const heroTop = doc.createElement("div");
    heroTop.className = "aria2-hero-top";

    const heroLeft = doc.createElement("div");
    heroLeft.className = "aria2-hero-left";
    heroLeft.appendChild(
      createCoverArt(doc, heroItem, false, (resolvedUrl) => {
        bg.style.backgroundImage = `url("${resolvedUrl}")`;
      })
    );

    const heroInfo = doc.createElement("div");
    heroInfo.className = "aria2-hero-info";

    const kicker = doc.createElement("div");
    kicker.className = `aria2-hero-kicker${
      isExtracting
        ? " aria2-kicker-extracting"
        : isPaused
          ? " aria2-kicker-paused"
          : isComplete
            ? " aria2-kicker-complete"
            : isError
              ? " aria2-kicker-error"
              : ""
    }`;
    kicker.textContent = isActive
      ? t("ov_downloading", undefined, doc)
      : isExtracting
        ? t("ov_extracting", undefined, doc)
        : isPaused
          ? t("ov_paused", undefined, doc)
          : isComplete
            ? t("ov_completed", undefined, doc)
            : isError
              ? t("ov_error", undefined, doc)
              : t("ov_queued", undefined, doc);

    const titleEl = doc.createElement("h2");
    titleEl.className = "aria2-hero-title";
    const heroDisplayTitle = getDisplayTitle(heroItem);
    titleEl.textContent = heroDisplayTitle;
    titleEl.title = `${heroDisplayTitle}\n${heroItem.name}`;

    const subEl = doc.createElement("div");
    subEl.className = "aria2-hero-sub";
    subEl.textContent = formatSubtitle(heroItem);
    subEl.title = heroItem.name;

    heroInfo.appendChild(kicker);
    heroInfo.appendChild(titleEl);
    heroInfo.appendChild(subEl);
    heroLeft.appendChild(heroInfo);

    // Telemetry
    const telemetryEl = doc.createElement("div");
    telemetryEl.className = "aria2-telemetry";

    const statGroup = doc.createElement("div");
    statGroup.className = "aria2-stat-group";

    const makeStat = (label: string, dotClass: string) => {
      const box = doc.createElement("div");
      box.className = "aria2-stat";
      const lbl = doc.createElement("div");
      lbl.className = "aria2-stat-label";
      const dot = doc.createElement("span");
      dot.className = dotClass;
      lbl.appendChild(dot);
      lbl.appendChild(doc.createTextNode(label));
      const val = doc.createElement("div");
      val.className = "aria2-stat-value";
      box.appendChild(lbl);
      box.appendChild(val);
      return { box, val };
    };

    const netStat = makeStat(
      isExtracting ? t("ov_disk", undefined, doc) : t("ov_network", undefined, doc),
      isExtracting ? "aria2-stat-dot-eta" : "aria2-stat-dot-net"
    );
    const peakStat = makeStat(t("ov_peak", undefined, doc), "aria2-stat-dot-peak");
    const etaStat = makeStat(t("ov_time_left", undefined, doc), "aria2-stat-dot-eta");

    statGroup.appendChild(netStat.box);
    statGroup.appendChild(peakStat.box);
    statGroup.appendChild(etaStat.box);

    const graphWrap = doc.createElement("div");
    graphWrap.className = "aria2-graph-wrap";

    telemetryEl.appendChild(statGroup);
    telemetryEl.appendChild(graphWrap);

    heroTop.appendChild(heroLeft);
    heroTop.appendChild(telemetryEl);
    hero.appendChild(heroTop);

    // Bottom progress bar + actions
    const heroBottom = doc.createElement("div");
    heroBottom.className = "aria2-hero-bottom";

    const progCol = doc.createElement("div");
    progCol.className = "aria2-hero-progress-col";

    const barTrack = doc.createElement("div");
    barTrack.className = "aria2-bar-track";
    const barFill = doc.createElement("div");
    barFill.className = `aria2-bar-fill${
      isExtracting
        ? " aria2-bar-extracting"
        : isComplete
          ? " aria2-bar-complete"
          : isPaused
            ? " aria2-bar-paused"
            : isError
              ? " aria2-bar-error"
              : ""
    }`;
    barTrack.appendChild(barFill);

    const progMeta = doc.createElement("div");
    progMeta.className = "aria2-hero-progress-meta";

    const bytesSpan = doc.createElement("span");
    bytesSpan.className = "aria2-dl-bytes";

    const pctSpan = doc.createElement("span");
    pctSpan.className = `aria2-dl-pct${
      isPaused
        ? " aria2-pct-paused"
        : isComplete
          ? " aria2-pct-complete"
          : isError
            ? " aria2-pct-error"
            : ""
    }`;

    progMeta.appendChild(bytesSpan);
    progMeta.appendChild(pctSpan);

    progCol.appendChild(barTrack);
    progCol.appendChild(progMeta);

    const actions = doc.createElement("div");
    actions.className = "aria2-hero-actions";

    if (isActive || heroItem.status === "waiting") {
      const pauseBtn = doc.createElement("button");
      pauseBtn.type = "button";
      pauseBtn.className = "aria2-steam-btn";
      pauseBtn.title = t("ov_pause_tip", undefined, doc);
      pauseBtn.appendChild(createSvgIcon(doc, "pause"));
      pauseBtn.appendChild(doc.createTextNode(t("ov_pause", undefined, doc)));
      pauseBtn.addEventListener("click", () => {
        void controls.pause(heroItem.gid).finally(refreshNow);
      });
      actions.appendChild(pauseBtn);
    } else if (isPaused) {
      const resumeBtn = doc.createElement("button");
      resumeBtn.type = "button";
      resumeBtn.className = "aria2-steam-btn aria2-steam-btn-primary";
      resumeBtn.title = t("ov_resume_tip", undefined, doc);
      resumeBtn.appendChild(createSvgIcon(doc, "play"));
      resumeBtn.appendChild(doc.createTextNode(t("ov_resume", undefined, doc)));
      resumeBtn.addEventListener("click", () => {
        scheduledStartByGid.delete(heroItem.gid);
        saveSchedules();
        void controls.resume(heroItem.gid).finally(refreshNow);
      });
      actions.appendChild(resumeBtn);
    } else if (isError && controls.retry) {
      const retryBtn = doc.createElement("button");
      retryBtn.type = "button";
      retryBtn.className = "aria2-steam-btn aria2-steam-btn-primary";
      retryBtn.title = t("ov_retry_tip", undefined, doc);
      retryBtn.appendChild(createSvgIcon(doc, "play"));
      retryBtn.appendChild(doc.createTextNode(t("ov_retry", undefined, doc)));
      retryBtn.addEventListener("click", () => {
        void controls.retry?.(heroItem.gid).finally(refreshNow);
      });
      actions.appendChild(retryBtn);
    } else if (isComplete && controls.openFolder && (heroItem.extract_dir || heroItem.dir)) {
      const openBtn = doc.createElement("button");
      openBtn.type = "button";
      openBtn.className = "aria2-steam-btn aria2-steam-btn-primary";
      openBtn.title = heroItem.extract_dir || heroItem.dir || "";
      openBtn.textContent = t("ov_open_folder", undefined, doc);
      openBtn.addEventListener("click", () => {
        void controls.openFolder?.(heroItem.extract_dir || heroItem.dir || "");
      });
      actions.appendChild(openBtn);
    }

    // Schedule Download button (active/paused/waiting)
    if (isActive || isPaused || heroItem.status === "waiting") {
      const schedBtn = doc.createElement("button");
      schedBtn.type = "button";
      schedBtn.className = `aria2-steam-btn aria2-steam-btn-icon${
        heroHasSchedule || popoverOpen ? " aria2-steam-btn-scheduled" : ""
      }`;
      schedBtn.title = t("ov_schedule_tip", undefined, doc);
      schedBtn.setAttribute("aria-label", schedBtn.title);
      schedBtn.appendChild(createSvgIcon(doc, "clock"));
      schedBtn.addEventListener("click", () => {
        schedulePopoverGid = schedulePopoverGid === heroItem.gid ? null : heroItem.gid;
        refreshNow();
      });
      actions.appendChild(schedBtn);
    }

    const cancelBtn = doc.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger";
    cancelBtn.title = isComplete || isError ? t("ov_remove_tip", undefined, doc) : t("ov_cancel_tip", undefined, doc);
    cancelBtn.setAttribute("aria-label", cancelBtn.title);
    cancelBtn.appendChild(createSvgIcon(doc, "cancel"));
    cancelBtn.addEventListener("click", () => {
      scheduledStartByGid.delete(heroItem.gid);
      if (schedulePopoverGid === heroItem.gid) schedulePopoverGid = null;
      saveSchedules();
      void controls.remove(heroItem.gid).finally(refreshNow);
    });
    actions.appendChild(cancelBtn);

    heroBottom.appendChild(progCol);
    heroBottom.appendChild(actions);
    hero.appendChild(heroBottom);

    // Inline Schedule Countdown Banner or Time Picker Bar
    let schedCountdownEl: HTMLElement | null = null;
    if (heroHasSchedule || popoverOpen) {
      const schedBar = doc.createElement("div");
      schedBar.className = "aria2-schedule-bar";

      const applySchedule = (targetMs: number) => {
        scheduledStartByGid.set(heroItem.gid, targetMs);
        schedulePopoverGid = null;
        saveSchedules();
        if (heroItem.status === "active" || heroItem.status === "waiting") {
          void controls.pause(heroItem.gid).finally(refreshNow);
        } else {
          refreshNow();
        }
      };

      if (popoverOpen) {
        const presetsGroup = doc.createElement("div");
        presetsGroup.className = "aria2-schedule-group";
        const lbl = doc.createElement("span");
        lbl.textContent = t("ov_schedule_pick", undefined, doc);
        presetsGroup.appendChild(lbl);

        for (const [label, mins] of [
          ["15m", 15],
          ["30m", 30],
          ["1h", 60],
          ["2h", 120],
          ["4h", 240],
        ] as const) {
          const chip = doc.createElement("button");
          chip.type = "button";
          chip.className = "aria2-schedule-chip";
          chip.textContent = label;
          chip.addEventListener("click", () => applySchedule(Date.now() + mins * 60 * 1000));
          presetsGroup.appendChild(chip);
        }

        const timeGroup = doc.createElement("div");
        timeGroup.className = "aria2-schedule-group";
        const atLbl = doc.createElement("span");
        atLbl.textContent = t("ov_schedule_at", undefined, doc);
        const timeInput = doc.createElement("input");
        timeInput.type = "time";
        timeInput.className = "aria2-schedule-time-input";
        const defDate = new Date(Date.now() + 60 * 60 * 1000);
        timeInput.value = `${String(defDate.getHours()).padStart(2, "0")}:${String(defDate.getMinutes()).padStart(2, "0")}`;

        const setBtn = doc.createElement("button");
        setBtn.type = "button";
        setBtn.className = "aria2-schedule-chip";
        setBtn.textContent = t("ov_schedule_set", undefined, doc);
        setBtn.addEventListener("click", () => {
          const [hh, mm] = (timeInput.value || "").split(":").map((v) => Number.parseInt(v, 10));
          if (Number.isNaN(hh) || Number.isNaN(mm)) return;
          const target = new Date();
          target.setHours(hh, mm, 0, 0);
          if (target.getTime() <= Date.now() + 5000) {
            target.setDate(target.getDate() + 1);
          }
          applySchedule(target.getTime());
        });

        timeGroup.appendChild(atLbl);
        timeGroup.appendChild(timeInput);
        timeGroup.appendChild(setBtn);

        schedBar.appendChild(presetsGroup);
        schedBar.appendChild(timeGroup);
      } else if (heroHasSchedule) {
        schedCountdownEl = doc.createElement("span");
        schedCountdownEl.className = "aria2-schedule-countdown";
        const clearBtn = doc.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "aria2-schedule-chip";
        clearBtn.textContent = t("ov_schedule_clear", undefined, doc);
        clearBtn.addEventListener("click", () => {
          scheduledStartByGid.delete(heroItem.gid);
          saveSchedules();
          refreshNow();
        });
        schedBar.appendChild(schedCountdownEl);
        schedBar.appendChild(clearBtn);
      }

      hero.appendChild(schedBar);
    }

    card.appendChild(hero);

    const queueRows = new Map<string, QueueRowRefs>();
    if (queueItems.length > 0) {
      const queueSection = doc.createElement("div");
      queueSection.className = "aria2-queue-section";

      const qHead = doc.createElement("div");
      qHead.className = "aria2-queue-heading";
      qHead.appendChild(doc.createTextNode(`${t("ov_up_next", undefined, doc)} `));
      const qCount = doc.createElement("span");
      qCount.className = "aria2-queue-count";
      qCount.textContent = `(${queueItems.length})`;
      qHead.appendChild(qCount);
      queueSection.appendChild(qHead);

      for (const item of queueItems) {
        const qActive = item.status === "active";
        const qPaused = item.status === "paused";
        const qComplete = item.status === "complete";
        const qError = item.status === "error";

        const row = doc.createElement("div");
        row.className = "aria2-queue-row";
        row.appendChild(createCoverArt(doc, item, true));

        const info = doc.createElement("div");
        info.className = "aria2-queue-info";

        const qTitle = doc.createElement("div");
        qTitle.className = "aria2-queue-title";
        qTitle.textContent = getDisplayTitle(item);
        qTitle.title = item.name;

        const subEl = doc.createElement("div");
        subEl.className = "aria2-queue-sub";

        const qTrack = doc.createElement("div");
        qTrack.className = "aria2-bar-track";
        qTrack.style.height = "5px";
        const fillEl = doc.createElement("div");
        fillEl.className = `aria2-bar-fill${
          qComplete
            ? " aria2-bar-complete"
            : qPaused
              ? " aria2-bar-paused"
              : qError
                ? " aria2-bar-error"
                : ""
        }`;
        qTrack.appendChild(fillEl);

        info.appendChild(qTitle);
        info.appendChild(subEl);
        info.appendChild(qTrack);

        const right = doc.createElement("div");
        right.className = "aria2-queue-right";

        const pctEl = doc.createElement("span");
        pctEl.className = "aria2-queue-pct";
        right.appendChild(pctEl);

        if (qActive || item.status === "waiting") {
          const pBtn = doc.createElement("button");
          pBtn.type = "button";
          pBtn.className = "aria2-steam-btn aria2-steam-btn-icon";
          pBtn.title = t("ov_pause_tip", undefined, doc);
          pBtn.appendChild(createSvgIcon(doc, "pause"));
          pBtn.addEventListener("click", () => {
            void controls.pause(item.gid).finally(refreshNow);
          });
          right.appendChild(pBtn);
        } else if (qPaused) {
          const rBtn = doc.createElement("button");
          rBtn.type = "button";
          rBtn.className = "aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-primary";
          rBtn.title = t("ov_resume_tip", undefined, doc);
          rBtn.appendChild(createSvgIcon(doc, "play"));
          rBtn.addEventListener("click", () => {
            void controls.resume(item.gid).finally(refreshNow);
          });
          right.appendChild(rBtn);
        }

        const cBtn = doc.createElement("button");
        cBtn.type = "button";
        cBtn.className = "aria2-steam-btn aria2-steam-btn-icon aria2-steam-btn-danger";
        cBtn.title = qComplete || qError ? t("ov_remove_tip", undefined, doc) : t("ov_cancel_tip", undefined, doc);
        cBtn.appendChild(createSvgIcon(doc, "cancel"));
        cBtn.addEventListener("click", () => {
          void controls.remove(item.gid).finally(refreshNow);
        });
        right.appendChild(cBtn);

        row.appendChild(info);
        row.appendChild(right);
        queueSection.appendChild(row);
        queueRows.set(item.gid, { gid: item.gid, subEl, fillEl, pctEl });
      }

      card.appendChild(queueSection);
    }

    cachedCardRefs = {
      sig: structuralSig,
      netVal: netStat.val,
      peakVal: peakStat.val,
      etaVal: etaStat.val,
      graphWrap,
      barFill,
      bytesSpan,
      pctSpan,
      schedCountdownEl,
      queueRows,
    };
  }

  // Update live schedule countdown text if active
  if (cachedCardRefs.schedCountdownEl) {
    const targetTs = scheduledStartByGid.get(heroItem.gid);
    if (targetTs) {
      const eta = formatCountdownMs(targetTs - Date.now());
      cachedCardRefs.schedCountdownEl.textContent = t("ov_scheduled_in", { eta }, doc);
    }
  }

  // Smooth in-place dynamic updates (zero image/button flicker!)
  cachedCardRefs.netVal.textContent =
    isActive || isExtracting ? `${formatBytes(heroItem.speed_bps)}/s` : "0 B/s";
  cachedCardRefs.peakVal.textContent = `${formatBytes(telemetry.peakBps)}/s`;
  cachedCardRefs.etaVal.textContent = isComplete
    ? t("ov_done", undefined, doc)
    : isActive || isExtracting
      ? formatEta(heroItem.total_bytes, heroItem.completed_bytes, heroItem.speed_bps)
      : "--";

  cachedCardRefs.graphWrap.textContent = "";
  cachedCardRefs.graphWrap.appendChild(
    createSpeedGraph(doc, telemetry.history, telemetry.peakBps, isPaused)
  );

  cachedCardRefs.barFill.style.width = `${isComplete ? 100 : heroItem.progress}%`;
  const downloadedLbl = isExtracting
    ? t("ov_unpacked", undefined, doc)
    : t("ov_downloaded", undefined, doc);
  const completeLbl = t("ov_complete", undefined, doc);
  cachedCardRefs.bytesSpan.textContent =
    heroItem.total_bytes > 0
      ? `${formatBytes(heroItem.completed_bytes)} / ${formatBytes(heroItem.total_bytes)} ${downloadedLbl}`
      : `${formatBytes(heroItem.completed_bytes)} ${downloadedLbl}`;
  cachedCardRefs.pctSpan.textContent = `${formatPercent(heroItem.progress, isComplete)} ${completeLbl}`;

  for (const item of queueItems) {
    const rowRef = cachedCardRefs.queueRows.get(item.gid);
    if (!rowRef) continue;
    const qActive = item.status === "active";
    const qPaused = item.status === "paused";
    const qComplete = item.status === "complete";
    const sizeSummary =
      item.total_bytes > 0
        ? `${formatBytes(item.completed_bytes)} / ${formatBytes(item.total_bytes)}`
        : formatBytes(item.completed_bytes);
    rowRef.subEl.textContent = qActive
      ? `${sizeSummary} · ${formatBytes(item.speed_bps)}/s`
      : qComplete
        ? `${sizeSummary} · ${t("ov_completed_label", undefined, doc)}`
        : qPaused
          ? `${sizeSummary} · ${t("ov_paused_label", undefined, doc)}`
          : sizeSummary;
    rowRef.fillEl.style.width = `${qComplete ? 100 : item.progress}%`;
    rowRef.pctEl.textContent = `${formatPercent(item.progress, qComplete)} ${completeLbl}`;
  }
}

/**
 * Sync bridge with Steam's native Downloads API & the `download-timer` Millennium plugin:
 * When `download-timer` triggers EnableAllDownloads(true) or ResumeAppUpdate(appId),
 * matching paused aria2c downloads automatically resume in sync (and pause on PauseAppUpdate).
 */
function installDownloadTimerBridge(
  controls: Aria2OverlayControls,
  refreshNow: () => void
): () => void {
  try {
    const sc = Reflect.get(globalThis, "SteamClient") as
      | {
          Downloads?: {
            EnableAllDownloads?: (enable: boolean, clientId?: string) => unknown;
            ResumeAppUpdate?: (appId: number, clientId?: string) => unknown;
            PauseAppUpdate?: (appId: number, clientId?: string) => unknown;
          };
        }
      | undefined;
    const dl = sc?.Downloads;
    if (!dl) return () => {};

    const origEnableAll = dl.EnableAllDownloads;
    const origResumeApp = dl.ResumeAppUpdate;
    const origPauseApp = dl.PauseAppUpdate;

    if (typeof origEnableAll === "function") {
      dl.EnableAllDownloads = function (enable: boolean, clientId?: string) {
        const res = origEnableAll.apply(this, arguments as unknown as [boolean, string?]);
        try {
          if (enable === true) {
            const pausedItems = lastKnownDownloads.filter((d) => d.status === "paused");
            for (const item of pausedItems) {
              scheduledStartByGid.delete(item.gid);
              void controls.resume(item.gid).finally(refreshNow);
            }
            if (pausedItems.length > 0) saveSchedules();
          } else if (enable === false) {
            const activeItems = lastKnownDownloads.filter((d) => d.status === "active");
            for (const item of activeItems) {
              void controls.pause(item.gid).finally(refreshNow);
            }
          }
        } catch {
          // Never interfere with Steam's native call
        }
        return res;
      };
    }

    if (typeof origResumeApp === "function") {
      dl.ResumeAppUpdate = function (appId: number, clientId?: string) {
        const res = origResumeApp.apply(this, arguments as unknown as [number, string?]);
        try {
          const appStr = String(appId || "");
          for (const item of lastKnownDownloads) {
            if (item.status === "paused" && item.app_id && item.app_id === appStr) {
              scheduledStartByGid.delete(item.gid);
              saveSchedules();
              void controls.resume(item.gid).finally(refreshNow);
            }
          }
        } catch {
          // Ignore sync errors
        }
        return res;
      };
    }

    if (typeof origPauseApp === "function") {
      dl.PauseAppUpdate = function (appId: number, clientId?: string) {
        const res = origPauseApp.apply(this, arguments as unknown as [number, string?]);
        try {
          const appStr = String(appId || "");
          for (const item of lastKnownDownloads) {
            if (item.status === "active" && item.app_id && item.app_id === appStr) {
              void controls.pause(item.gid).finally(refreshNow);
            }
          }
        } catch {
          // Ignore sync errors
        }
        return res;
      };
    }

    return () => {
      try {
        if (origEnableAll) dl.EnableAllDownloads = origEnableAll;
        if (origResumeApp) dl.ResumeAppUpdate = origResumeApp;
        if (origPauseApp) dl.PauseAppUpdate = origPauseApp;
      } catch {
        // Ignore restore errors
      }
    };
  } catch {
    return () => {};
  }
}

/**
 * Start polling aria2c downloads every 1000ms and rendering live progress + controls
 * in Steam's bottom status bar and Downloads page. Returns a cleanup function.
 */
export function startAria2Overlay(controls: Aria2OverlayControls): () => void {
  let stopped = false;
  let inFlight = false;
  loadSchedules();

  const refreshNow = () => {
    window.setTimeout(() => {
      void tick();
    }, 120);
  };

  const uninstallBridge = installDownloadTimerBridge(controls, refreshNow);

  const tick = async () => {
    if (stopped || inFlight) return;
    inFlight = true;
    try {
      const raw = await controls.getDownloads();
      if (stopped) return;
      const downloads = normalizeDownloads(raw);
      lastKnownDownloads = downloads;

      const liveGids = new Set<string>();
      const now = Date.now();
      let schedulesChanged = false;

      for (const d of downloads) {
        liveGids.add(d.gid);
        updateTelemetry(d);

        // Fire due scheduled start timers automatically
        const dueAt = scheduledStartByGid.get(d.gid);
        if (dueAt !== undefined) {
          if (d.status === "complete" || d.status === "extracting" || d.status === "error") {
            scheduledStartByGid.delete(d.gid);
            schedulesChanged = true;
          } else if (now >= dueAt) {
            scheduledStartByGid.delete(d.gid);
            schedulesChanged = true;
            if (d.status === "paused") {
              void controls.resume(d.gid).finally(refreshNow);
            }
          }
        }
      }

      // Prune schedules for removed gids
      scheduledStartByGid.forEach((_ts, gid) => {
        if (!liveGids.has(gid)) {
          scheduledStartByGid.delete(gid);
          schedulesChanged = true;
        }
      });
      if (schedulesChanged) saveSchedules();

      pruneTelemetry(liveGids);

      const docs = getSteamDocuments();
      renderBottomBarPill(docs, downloads, controls, refreshNow);
      renderDownloadsPageCard(docs, downloads, controls, refreshNow);
    } catch {
      // Quietly retry on next 1s tick if backend/daemon isn't ready yet
    } finally {
      inFlight = false;
    }
  };

  void tick();
  const intervalId = window.setInterval(() => {
    void tick();
  }, POLL_MS);

  return () => {
    stopped = true;
    window.clearInterval(intervalId);
    uninstallBridge();
    telemetryByGid.clear();
    lastKnownDownloads = [];
    schedulePopoverGid = null;
    cachedPillRefs = null;
    cachedCardRefs = null;
    const docs = getSteamDocuments();
    restoreHiddenNativeNodes(docs);
    removeElementById(docs, BOTTOM_BAR_ID);
    removeElementById(docs, DOWNLOADS_CARD_ID);
  };
}
