/**
 * Steam External DL - GitHub Release Update Notification Toast (SteamUI)
 *
 * Checks GitHub Releases once shortly after Steam starts (and every 6 hours while Steam stays open).
 * When a newer release exists, shows a clean, dismissible floating toast in Steam's main desktop
 * window with a 1-click "Update Now" button that updates all plugin files while preserving
 * `config.json` and `sources/`.
 *
 * Note: Never injects onto Steam Library game pages.
 */

import { t } from "./i18n";
import type { PluginUpdateCheckResponse, PluginUpdateInstallResponse } from "./matcher";

const TOAST_ID = "sedl-update-toast";
const STYLE_ID = "sedl-update-toast-style";
const DISMISS_STORAGE_KEY = "sedl_dismissed_update_ver";

export interface UpdateNotifierControls {
  checkUpdate: (force?: boolean) => Promise<string | PluginUpdateCheckResponse>;
  installUpdate: (downloadUrl?: string) => Promise<string | PluginUpdateInstallResponse>;
  openUrl: (url: string) => Promise<unknown>;
}

const TOAST_CSS = `
#${TOAST_ID} {
  position: fixed !important;
  right: 18px !important;
  bottom: 58px !important;
  z-index: 99998 !important;
  width: 336px !important;
  max-width: calc(100vw - 36px) !important;
  padding: 12px 14px !important;
  border-radius: 10px !important;
  background: rgba(18, 22, 30, 0.96) !important;
  border: 1px solid rgba(26, 159, 255, 0.42) !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.58) !important;
  color: #e5e7eb !important;
  font-family: "Motiva Sans", "Segoe UI", system-ui, sans-serif !important;
  font-size: 12.5px !important;
  line-height: 1.4 !important;
  box-sizing: border-box !important;
  backdrop-filter: blur(10px) !important;
}
#${TOAST_ID} * {
  box-sizing: border-box;
}
#${TOAST_ID} .sedl-ut-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
#${TOAST_ID} .sedl-ut-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: #f8fafc;
  font-size: 13px;
}
#${TOAST_ID} .sedl-ut-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.75);
  flex-shrink: 0;
}
#${TOAST_ID} .sedl-ut-close {
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 2px 5px;
  border-radius: 4px;
}
#${TOAST_ID} .sedl-ut-close:hover {
  color: #f8fafc;
  background: rgba(255, 255, 255, 0.08);
}
#${TOAST_ID} .sedl-ut-sub {
  color: #94a3b8;
  font-size: 11.5px;
  margin-bottom: 10px;
}
#${TOAST_ID} .sedl-ut-status {
  font-size: 11.5px;
  margin-bottom: 8px;
  color: #66c0f4;
}
#${TOAST_ID} .sedl-ut-status.ok {
  color: #4ade80;
}
#${TOAST_ID} .sedl-ut-status.err {
  color: #f87171;
}
#${TOAST_ID} .sedl-ut-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
#${TOAST_ID} .sedl-ut-btn {
  padding: 6px 11px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.07);
  color: #e2e8f0;
  transition: background 0.15s ease, border-color 0.15s ease;
}
#${TOAST_ID} .sedl-ut-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.13);
}
#${TOAST_ID} .sedl-ut-btn-primary {
  background: #1a9fff;
  border-color: #38bdf8;
  color: #ffffff;
}
#${TOAST_ID} .sedl-ut-btn-primary:hover:not(:disabled) {
  background: #0d8ce8;
}
#${TOAST_ID} .sedl-ut-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}
`;

function parseJsonSafe<T>(raw: unknown): T | null {
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }
  if (raw && typeof raw === "object") {
    return raw as T;
  }
  return null;
}

function getMainSteamDocument(): Document | null {
  try {
    const pm = Reflect.get(globalThis, "g_PopupManager") as
      | { m_mapPopups?: Map<string, { m_popup?: Window }> }
      | undefined;
    if (pm?.m_mapPopups && typeof pm.m_mapPopups.forEach === "function") {
      let best: Document | null = null;
      pm.m_mapPopups.forEach((popup, key) => {
        const doc = popup?.m_popup?.document;
        if (!doc || !doc.body) return;
        if (String(key).includes("SP Desktop_uid0") || !best) {
          best = doc;
        }
      });
      if (best) return best;
    }
  } catch {
    // Fall back to global document
  }
  return typeof document !== "undefined" && document.body ? document : null;
}

function getDismissedVersion(): string {
  try {
    return window.localStorage.getItem(DISMISS_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function setDismissedVersion(ver: string): void {
  try {
    window.localStorage.setItem(DISMISS_STORAGE_KEY, ver);
  } catch {
    // Ignore storage errors
  }
}

function removeToast(doc: Document | null): void {
  if (!doc) return;
  const existing = doc.getElementById(TOAST_ID);
  if (existing?.parentNode) {
    existing.parentNode.removeChild(existing);
  }
}

function showUpdateToast(
  doc: Document,
  info: PluginUpdateCheckResponse,
  controls: UpdateNotifierControls
): void {
  if (!doc.head || !doc.body) return;
  if (!doc.getElementById(STYLE_ID)) {
    const style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent = TOAST_CSS;
    doc.head.appendChild(style);
  }

  removeToast(doc);

  const latest = info.latest_version || "";
  const current = info.current_version || "";

  const toast = doc.createElement("div");
  toast.id = TOAST_ID;
  toast.setAttribute("role", "status");

  const head = doc.createElement("div");
  head.className = "sedl-ut-head";

  const title = doc.createElement("div");
  title.className = "sedl-ut-title";
  const dot = doc.createElement("span");
  dot.className = "sedl-ut-dot";
  const titleText = doc.createElement("span");
  titleText.textContent = t("upd_available_title", { version: latest }, doc);
  title.appendChild(dot);
  title.appendChild(titleText);

  const closeBtn = doc.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "sedl-ut-close";
  closeBtn.title = t("upd_btn_dismiss", undefined, doc);
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => {
    if (latest) setDismissedVersion(latest);
    removeToast(doc);
  });

  head.appendChild(title);
  head.appendChild(closeBtn);

  const sub = doc.createElement("div");
  sub.className = "sedl-ut-sub";
  sub.textContent = t("upd_available_sub", { current, latest }, doc);

  const statusEl = doc.createElement("div");
  statusEl.className = "sedl-ut-status";
  statusEl.style.display = "none";

  const actions = doc.createElement("div");
  actions.className = "sedl-ut-actions";

  const updateBtn = doc.createElement("button");
  updateBtn.type = "button";
  updateBtn.className = "sedl-ut-btn sedl-ut-btn-primary";
  updateBtn.textContent = t("upd_btn_update", undefined, doc);
  updateBtn.addEventListener("click", async () => {
    updateBtn.disabled = true;
    updateBtn.textContent = t("upd_btn_updating", undefined, doc);
    statusEl.style.display = "block";
    statusEl.className = "sedl-ut-status";
    statusEl.textContent = t("upd_btn_updating", undefined, doc);

    try {
      const raw = await controls.installUpdate(info.download_url);
      const res = parseJsonSafe<PluginUpdateInstallResponse>(raw);
      if (res?.ok) {
        statusEl.className = "sedl-ut-status ok";
        statusEl.textContent = t(
          "upd_done_restart",
          { version: res.new_version || latest },
          doc
        );
        updateBtn.style.display = "none";
        if (latest) setDismissedVersion(latest);
      } else {
        statusEl.className = "sedl-ut-status err";
        statusEl.textContent = res?.error || "Update failed.";
        updateBtn.disabled = false;
        updateBtn.textContent = t("upd_btn_update", undefined, doc);
      }
    } catch (err) {
      statusEl.className = "sedl-ut-status err";
      statusEl.textContent = err instanceof Error ? err.message : "Update failed.";
      updateBtn.disabled = false;
      updateBtn.textContent = t("upd_btn_update", undefined, doc);
    }
  });

  actions.appendChild(updateBtn);

  if (info.release_url) {
    const ghBtn = doc.createElement("button");
    ghBtn.type = "button";
    ghBtn.className = "sedl-ut-btn";
    ghBtn.textContent = t("upd_btn_github", undefined, doc);
    ghBtn.addEventListener("click", () => {
      if (info.release_url) {
        void controls.openUrl(info.release_url);
      }
    });
    actions.appendChild(ghBtn);
  }

  toast.appendChild(head);
  toast.appendChild(sub);
  toast.appendChild(statusEl);
  toast.appendChild(actions);

  doc.body.appendChild(toast);
}

export function startUpdateNotifier(controls: UpdateNotifierControls): () => void {
  let stopped = false;
  let activeDoc: Document | null = null;

  const runCheck = async () => {
    if (stopped) return;
    try {
      const raw = await controls.checkUpdate(false);
      if (stopped) return;
      const info = parseJsonSafe<PluginUpdateCheckResponse>(raw);
      if (!info?.ok || !info.update_available || !info.latest_version) return;
      if (getDismissedVersion() === info.latest_version) return;

      const doc = getMainSteamDocument();
      if (!doc) return;
      activeDoc = doc;
      showUpdateToast(doc, info, controls);
    } catch {
      // Never interrupt Steam if offline or GitHub rate-limited
    }
  };

  // Run first check 4.5s after Steam startup, then every 6 hours
  const initialTimer = window.setTimeout(() => {
    void runCheck();
  }, 4500);
  const periodicTimer = window.setInterval(() => {
    void runCheck();
  }, 6 * 60 * 60 * 1000);

  return () => {
    stopped = true;
    window.clearTimeout(initialTimer);
    window.clearInterval(periodicTimer);
    removeToast(activeDoc);
  };
}
