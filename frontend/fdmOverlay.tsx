/**
 * Steam External DL - Live Free Download Manager (FDM) Steam UI Overlay
 *
 * Strictly scoped to ONLY two Steam UI locations (never injects onto Library game pages):
 *   1. Steam's bottom status bar (`#fdm-steam-bottom-bar`) — compact live progress pill
 *      shown only while at least one FDM download has `status === "downloading"`.
 *   2. Steam's Downloads page (`#fdm-steam-downloads-card`) — "Free Download Manager Queue"
 *      card prepended above Steam's native download queue whenever tracked items exist.
 */

import { findClassModule } from "@steambrew/client";

export interface FDMDownloadItem {
  dl_id: string;
  name: string;
  file_path?: string;
  url?: string;
  total_bytes: number;
  downloaded_bytes: number;
  progress: number;
  speed_bps: number;
  status: "queued" | "downloading" | "completed" | string;
  started_at?: number;
  updated_at?: number;
}

const BOTTOM_BAR_ID = "fdm-steam-bottom-bar";
const DOWNLOADS_CARD_ID = "fdm-steam-downloads-card";
const OVERLAY_STYLE_ID = "fdm-steam-overlay-styles";
const POLL_MS = 1000;

// Fallback Steam Desktop hashed class names (dynamically resolved via findClassModule when available)
const FALLBACK_DOWNLOADS_CLASSES = {
  DownloadsPage: "_1bq4x9pa4-9RLY-dXWUZTp",
  TopSection: "_373v1eWNyaPKhgnea9FZSt",
  SectionList: "OINnOU8K5HzPe2nzczpZi",
  ItemLists: "_1ugNiylO2vKXhirsGocAxa",
};

interface SteamDownloadsClasses {
  DownloadsPage?: string;
  TopSection?: string;
  SectionList?: string;
  ItemLists?: string;
}

interface SteamBottomBarClasses {
  BottomBar?: string;
  DownloadStatus?: string;
  DownloadStatusContent?: string;
}

let cachedDownloadsClasses: SteamDownloadsClasses | null = null;
let cachedBottomBarClasses: SteamBottomBarClasses | null = null;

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
    // Fall back to static hashes
  }
  return FALLBACK_DOWNLOADS_CLASSES;
}

function getBottomBarClasses(): SteamBottomBarClasses {
  if (cachedBottomBarClasses) return cachedBottomBarClasses;
  try {
    if (typeof findClassModule === "function") {
      const found = findClassModule(
        (m: Record<string, unknown>) =>
          Boolean(
            m &&
              typeof m.BottomBar === "string" &&
              (typeof m.DownloadStatus === "string" ||
                typeof m.DownloadStatusContent === "string" ||
                typeof m.AddGameButton === "string")
          )
      ) as SteamBottomBarClasses | undefined;
      if (found?.BottomBar) {
        cachedBottomBarClasses = found;
        return found;
      }
    }
  } catch {
    // Fall back to attribute substring selectors
  }
  return {};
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

  if (unitIdx === 0) {
    return `${Math.round(scaled)} B`;
  }
  const decimals = scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2;
  return `${scaled.toFixed(decimals)} ${units[unitIdx]}`;
}

const OVERLAY_CSS = `
/* ==========================================================================
   Steam External DL - FDM Live Progress Overlay (Vanilla Steam & SpaceTheme)
   ========================================================================== */
#${BOTTOM_BAR_ID} {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 24px;
  max-width: 340px;
  padding: 0 10px;
  margin: 0 8px;
  border-radius: 999px;
  background: rgba(18, 22, 29, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  font-size: 11.5px;
  line-height: 1;
  flex-shrink: 1;
  min-width: 0;
  box-sizing: border-box;
  z-index: 20;
}

#${BOTTOM_BAR_ID} * {
  box-sizing: border-box;
}

.fdm-pill-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border-radius: 999px;
  background: rgba(26, 159, 255, 0.18);
  border: 1px solid rgba(26, 159, 255, 0.45);
  color: #66c0f4;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  flex-shrink: 0;
}

.fdm-pill-name {
  max-width: 115px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #f1f5f9;
  font-weight: 500;
}

.fdm-pill-track {
  width: 58px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
  flex-shrink: 0;
}

.fdm-pill-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #1a9fff 0%, #58c2ff 100%);
  transition: width 0.35s ease;
}

.fdm-pill-pct {
  color: #cbd5e1;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.fdm-pill-speed {
  color: #1a9fff;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.fdm-pill-extra {
  color: #94a3b8;
  font-size: 10.5px;
  flex-shrink: 0;
}

/* Downloads Page Queue Card */
#${DOWNLOADS_CARD_ID} {
  margin: 12px 24px 16px 24px;
  padding: 16px 18px;
  border-radius: 8px;
  background: rgba(18, 22, 29, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
  color: #e5ecf4;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
}

#${DOWNLOADS_CARD_ID} * {
  box-sizing: border-box;
}

.fdm-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.fdm-card-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fdm-card-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
  letter-spacing: 0.02em;
}

.fdm-card-count {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
}

.fdm-queue-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fdm-queue-row {
  padding: 10px 12px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.fdm-queue-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.fdm-queue-name {
  font-size: 13px;
  font-weight: 600;
  color: #f8fafc;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
}

.fdm-queue-meta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.fdm-queue-bytes {
  color: #94a3b8;
}

.fdm-queue-speed {
  color: #1a9fff;
  font-weight: 600;
}

.fdm-queue-completed {
  color: #5ba32b;
  font-weight: 600;
}

.fdm-queue-queued {
  color: #94a3b8;
  font-weight: 500;
}

.fdm-queue-bar-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.fdm-queue-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: #1a9fff;
  transition: width 0.35s ease;
}

.fdm-queue-bar-fill.fdm-bar-complete {
  background: #5ba32b;
}
`;

/**
 * Collect candidate Steam UI documents (supports both single-document SteamUI
 * and Steam's desktop popup window manager when running inside Steam Client).
 */
function getSteamDocuments(): Document[] {
  const docs: Document[] = [];
  const addDoc = (d?: Document | null) => {
    if (d && !docs.includes(d)) {
      docs.push(d);
    }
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
      // Prefer Steam's primary Desktop & Big Picture windows first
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
    // Ignore if popup manager is unavailable
  }

  if (typeof document !== "undefined" && document) {
    addDoc(document);
  }

  return docs;
}

function ensureOverlayStyles(doc: Document): void {
  if (!doc || !doc.head) return;
  let styleEl = doc.getElementById(OVERLAY_STYLE_ID) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = doc.createElement("style");
    styleEl.id = OVERLAY_STYLE_ID;
    doc.head.appendChild(styleEl);
  }
  if (styleEl.textContent !== OVERLAY_CSS) {
    styleEl.textContent = OVERLAY_CSS;
  }
}

function removeElementById(docs: Document[], id: string): void {
  for (const doc of docs) {
    const el = doc.getElementById(id);
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  }
}

function findBottomBarContainer(docs: Document[]): { doc: Document; container: HTMLElement } | null {
  const bbClasses = getBottomBarClasses();
  const selectors = [
    bbClasses.BottomBar ? `.${bbClasses.BottomBar}` : "",
    '[class*="bottombar_BottomBar_"]',
    '[class*="footer_"]',
  ].filter(Boolean);

  for (const doc of docs) {
    for (const selector of selectors) {
      const container = doc.querySelector<HTMLElement>(selector);
      if (container) {
        return { doc, container };
      }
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

function normalizeDownloadsPayload(raw: unknown): FDMDownloadItem[] {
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
      dl_id: String(item.dl_id ?? ""),
      name: String(item.name ?? "Download"),
      file_path: typeof item.file_path === "string" ? item.file_path : "",
      url: typeof item.url === "string" ? item.url : "",
      total_bytes: Number(item.total_bytes ?? 0) || 0,
      downloaded_bytes: Number(item.downloaded_bytes ?? 0) || 0,
      progress: Math.max(0, Math.min(100, Number(item.progress ?? 0) || 0)),
      speed_bps: Math.max(0, Number(item.speed_bps ?? 0) || 0),
      status: String(item.status ?? "queued"),
      started_at: Number(item.started_at ?? 0) || 0,
      updated_at: Number(item.updated_at ?? 0) || 0,
    }));
}

function renderBottomBarPill(docs: Document[], downloads: FDMDownloadItem[]): void {
  const active = downloads.filter((d) => d.status === "downloading");
  if (active.length === 0) {
    removeElementById(docs, BOTTOM_BAR_ID);
    return;
  }

  const target = findBottomBarContainer(docs);
  if (!target) {
    removeElementById(docs, BOTTOM_BAR_ID);
    return;
  }

  const { doc, container } = target;
  ensureOverlayStyles(doc);

  // Clean up any duplicate pills in other popup documents
  for (const otherDoc of docs) {
    if (otherDoc !== doc) {
      const stale = otherDoc.getElementById(BOTTOM_BAR_ID);
      if (stale?.parentNode) stale.parentNode.removeChild(stale);
    }
  }

  const primary = active[0];
  const totalSpeed = active.reduce((acc, item) => acc + (item.speed_bps || 0), 0);
  const pctText = `${primary.progress.toFixed(1)}%`;
  const speedText = `${formatBytes(totalSpeed)}/s`;

  let pill = doc.getElementById(BOTTOM_BAR_ID);
  if (!pill) {
    pill = doc.createElement("div");
    pill.id = BOTTOM_BAR_ID;
    pill.setAttribute("role", "status");
    container.appendChild(pill);
  } else if (pill.parentNode !== container) {
    container.appendChild(pill);
  }

  pill.title = `${primary.name} — ${formatBytes(primary.downloaded_bytes)}${
    primary.total_bytes > 0 ? ` / ${formatBytes(primary.total_bytes)}` : ""
  } (${pctText} · ${speedText})`;

  pill.textContent = "";

  const badge = doc.createElement("span");
  badge.className = "fdm-pill-badge";
  badge.textContent = "FDM";

  const nameEl = doc.createElement("span");
  nameEl.className = "fdm-pill-name";
  nameEl.textContent = primary.name;

  const track = doc.createElement("span");
  track.className = "fdm-pill-track";
  const fill = doc.createElement("span");
  fill.className = "fdm-pill-fill";
  fill.style.width = `${primary.progress}%`;
  track.appendChild(fill);

  const pctEl = doc.createElement("span");
  pctEl.className = "fdm-pill-pct";
  pctEl.textContent = pctText;

  const speedEl = doc.createElement("span");
  speedEl.className = "fdm-pill-speed";
  speedEl.textContent = speedText;

  pill.appendChild(badge);
  pill.appendChild(nameEl);
  pill.appendChild(track);
  pill.appendChild(pctEl);
  pill.appendChild(speedEl);

  if (active.length > 1) {
    const extra = doc.createElement("span");
    extra.className = "fdm-pill-extra";
    extra.textContent = `+${active.length - 1}`;
    pill.appendChild(extra);
  }
}

function renderDownloadsPageCard(docs: Document[], downloads: FDMDownloadItem[]): void {
  if (downloads.length === 0) {
    removeElementById(docs, DOWNLOADS_CARD_ID);
    return;
  }

  const target = findDownloadsPageContainer(docs);
  if (!target) {
    removeElementById(docs, DOWNLOADS_CARD_ID);
    return;
  }

  const { doc, container, topSection } = target;
  ensureOverlayStyles(doc);

  for (const otherDoc of docs) {
    if (otherDoc !== doc) {
      const stale = otherDoc.getElementById(DOWNLOADS_CARD_ID);
      if (stale?.parentNode) stale.parentNode.removeChild(stale);
    }
  }

  let card = doc.getElementById(DOWNLOADS_CARD_ID);
  if (!card) {
    card = doc.createElement("section");
    card.id = DOWNLOADS_CARD_ID;
    card.setAttribute("aria-label", "Free Download Manager Queue");
    if (topSection && topSection.parentNode === container) {
      topSection.insertAdjacentElement("afterend", card);
    } else {
      container.prepend(card);
    }
  } else if (card.parentNode !== container) {
    if (topSection && topSection.parentNode === container) {
      topSection.insertAdjacentElement("afterend", card);
    } else {
      container.prepend(card);
    }
  }

  card.textContent = "";

  const header = doc.createElement("div");
  header.className = "fdm-card-header";

  const titleGroup = doc.createElement("div");
  titleGroup.className = "fdm-card-title-group";

  const badge = doc.createElement("span");
  badge.className = "fdm-pill-badge";
  badge.textContent = "FDM";

  const heading = doc.createElement("h3");
  heading.className = "fdm-card-title";
  heading.textContent = "Free Download Manager Queue";

  titleGroup.appendChild(badge);
  titleGroup.appendChild(heading);

  const count = doc.createElement("span");
  count.className = "fdm-card-count";
  const activeCount = downloads.filter((d) => d.status === "downloading").length;
  count.textContent =
    activeCount > 0
      ? `${activeCount} active · ${downloads.length} total`
      : `${downloads.length} ${downloads.length === 1 ? "item" : "items"}`;

  header.appendChild(titleGroup);
  header.appendChild(count);
  card.appendChild(header);

  const list = doc.createElement("div");
  list.className = "fdm-queue-list";

  for (const item of downloads) {
    const isCompleted = item.status === "completed";
    const isDownloading = item.status === "downloading";

    const row = doc.createElement("div");
    row.className = "fdm-queue-row";

    const top = doc.createElement("div");
    top.className = "fdm-queue-row-top";

    const name = doc.createElement("div");
    name.className = "fdm-queue-name";
    name.textContent = item.name;
    if (item.file_path) {
      name.title = item.file_path;
    }

    const meta = doc.createElement("div");
    meta.className = "fdm-queue-meta";

    const bytesEl = doc.createElement("span");
    bytesEl.className = "fdm-queue-bytes";
    bytesEl.textContent =
      item.total_bytes > 0
        ? `${formatBytes(item.downloaded_bytes)} / ${formatBytes(item.total_bytes)}`
        : formatBytes(item.downloaded_bytes);

    const statusEl = doc.createElement("span");
    if (isCompleted) {
      statusEl.className = "fdm-queue-completed";
      statusEl.textContent = "Completed";
    } else if (isDownloading) {
      statusEl.className = "fdm-queue-speed";
      statusEl.textContent = `${item.progress.toFixed(1)}% · ${formatBytes(item.speed_bps)}/s`;
    } else {
      statusEl.className = "fdm-queue-queued";
      statusEl.textContent = "Queued";
    }

    meta.appendChild(bytesEl);
    meta.appendChild(statusEl);
    top.appendChild(name);
    top.appendChild(meta);

    const barTrack = doc.createElement("div");
    barTrack.className = "fdm-queue-bar-track";
    const barFill = doc.createElement("div");
    barFill.className = `fdm-queue-bar-fill${isCompleted ? " fdm-bar-complete" : ""}`;
    barFill.style.width = `${isCompleted ? 100 : item.progress}%`;
    barTrack.appendChild(barFill);

    row.appendChild(top);
    row.appendChild(barTrack);
    list.appendChild(row);
  }

  card.appendChild(list);
}

/**
 * Start polling FDM downloads every 1000ms and rendering live progress in
 * Steam's bottom status bar and Downloads page. Returns a cleanup function.
 */
export function startFDMOverlay(
  fetchDownloads: () => Promise<FDMDownloadItem[] | string | unknown>
): () => void {
  let stopped = false;
  let inFlight = false;

  const tick = async () => {
    if (stopped || inFlight) return;
    inFlight = true;
    try {
      const raw = await fetchDownloads();
      if (stopped) return;
      const downloads = normalizeDownloadsPayload(raw);
      const docs = getSteamDocuments();
      renderBottomBarPill(docs, downloads);
      renderDownloadsPageCard(docs, downloads);
    } catch {
      // Fail quietly if backend isn't ready yet; next 1s tick will retry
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
    const docs = getSteamDocuments();
    removeElementById(docs, BOTTOM_BAR_ID);
    removeElementById(docs, DOWNLOADS_CARD_ID);
  };
}
