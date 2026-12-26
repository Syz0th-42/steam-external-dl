/**
 * Steam External DL - Dual Theme Styling & Theme Auto-Detection
 * Provides scoped CSS for Vanilla Steam (`sedl-theme-vanilla`) and
 * SpaceTheme (`sedl-theme-spacetheme`), plus Settings/Sources panel styles.
 */

import type { ResolvedTheme, ThemePreference } from "./matcher";

export const STYLE_ELEMENT_ID = "sedl-injected-styles";

/**
 * Parse an rgb(...) / rgba(...) computed color string into RGB components.
 */
function parseRgb(colorStr: string): { r: number; g: number; b: number } | null {
  const match = colorStr.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!match) return null;
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
  };
}

/**
 * Inspect the active Steam Store / Millennium document to automatically choose
 * between `spacetheme` and `vanilla`, falling back safely to `vanilla`.
 */
export function detectActiveTheme(doc: Document = document): ResolvedTheme {
  try {
    const html = doc.documentElement;
    const body = doc.body;
    const win = doc.defaultView || window;

    // 1. Check explicit theme attributes or classes on <html> / <body>
    const classTokens = `${html?.className || ""} ${body?.className || ""}`.toLowerCase();
    const dataTheme = (
      html?.getAttribute("data-theme") ||
      body?.getAttribute("data-theme") ||
      html?.getAttribute("data-millennium-theme") ||
      ""
    ).toLowerCase();

    if (
      classTokens.includes("spacetheme") ||
      classTokens.includes("space-theme") ||
      dataTheme.includes("space")
    ) {
      return "spacetheme";
    }

    // 2. Check injected <link> / <style> tags for SpaceTheme identifiers
    const styleNodes = doc.querySelectorAll('link[rel="stylesheet"], style');
    for (let i = 0; i < styleNodes.length; i++) {
      const node = styleNodes[i];
      const href = (node.getAttribute("href") || "").toLowerCase();
      const id = (node.getAttribute("id") || "").toLowerCase();
      const dataName = (node.getAttribute("data-theme") || "").toLowerCase();
      if (
        href.includes("spacetheme") ||
        href.includes("space-theme") ||
        id.includes("spacetheme") ||
        id.includes("space-theme") ||
        dataName.includes("space")
      ) {
        return "spacetheme";
      }
      if (node.tagName === "STYLE" && node.id !== STYLE_ELEMENT_ID) {
        const snippet = (node.textContent || "").slice(0, 600).toLowerCase();
        if (snippet.includes("spacetheme") || snippet.includes("--spacetheme")) {
          return "spacetheme";
        }
      }
    }

    // 3. Check CSS custom properties on :root
    if (html && win?.getComputedStyle) {
      const rootStyle = win.getComputedStyle(html);
      const customVars = [
        "--spacetheme-bg",
        "--spacetheme-accent",
        "--space-bg",
        "--space-surface",
        "--millennium-theme-name",
      ];
      for (const prop of customVars) {
        const val = rootStyle.getPropertyValue(prop).trim().toLowerCase();
        if (val) {
          if (prop === "--millennium-theme-name") {
            return val.includes("space") ? "spacetheme" : "vanilla";
          }
          return "spacetheme";
        }
      }

      // 4. Heuristic on native Steam purchase card or body computed colors & border-radius
      const purchaseBox = doc.querySelector<HTMLElement>(".game_area_purchase_game");
      if (purchaseBox) {
        const cardStyle = win.getComputedStyle(purchaseBox);
        const radius = parseFloat(cardStyle.borderRadius || "0");
        const bgRgb = parseRgb(cardStyle.backgroundColor || "");
        const isNeutralDark =
          bgRgb !== null &&
          bgRgb.r <= 36 &&
          bgRgb.g <= 36 &&
          bgRgb.b <= 36 &&
          Math.abs(bgRgb.b - bgRgb.r) <= 10;

        if (radius >= 8 && isNeutralDark) {
          return "spacetheme";
        }
      }

      if (body) {
        const bodyBg = parseRgb(win.getComputedStyle(body).backgroundColor || "");
        // Vanilla Steam body is #1b2838 (r:27, g:40, b:56 => b - r = 29).
        // SpaceTheme uses near-black neutral charcoal (r≈g≈b <= 26).
        if (
          bodyBg &&
          bodyBg.r <= 24 &&
          bodyBg.g <= 24 &&
          bodyBg.b <= 26 &&
          Math.abs(bodyBg.b - bodyBg.r) <= 6
        ) {
          return "spacetheme";
        }
      }
    }
  } catch {
    // Fall back safely to vanilla if DOM inspection fails
  }

  return "vanilla";
}

export function resolveTheme(
  preference: ThemePreference,
  doc: Document = document
): ResolvedTheme {
  if (preference === "vanilla" || preference === "spacetheme") {
    return preference;
  }
  return detectActiveTheme(doc);
}

export function getThemeClass(theme: ResolvedTheme): string {
  return theme === "spacetheme" ? "sedl-theme-spacetheme" : "sedl-theme-vanilla";
}

export const SEDL_CSS = `
/* ==========================================================================
   Steam External DL - Shared Purchase Card Layout
   ========================================================================== */
.sedl-purchase-wrapper {
  position: relative;
  margin-top: 16px;
  margin-bottom: 28px;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  box-sizing: border-box;
  z-index: 25;
}

.sedl-purchase-wrapper *,
.sedl-purchase-wrapper *::before,
.sedl-purchase-wrapper *::after {
  box-sizing: border-box;
}

.sedl-card {
  position: relative;
  padding: 16px 16px 26px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.sedl-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

/* Direct vs Torrents segmented switcher inside the Store card */
.sedl-kind-switcher {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.sedl-kind-pill {
  border: 1px solid transparent;
  background: transparent;
  color: #9fb0bf;
  font-size: 11.5px;
  font-weight: 500;
  font-family: inherit;
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}

.sedl-kind-pill:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
}

.sedl-kind-pill.sedl-kind-active {
  color: #ffffff;
  font-weight: 600;
}

.sedl-kind-count {
  font-size: 10px;
  padding: 0 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
}

/* Live Debrid Cloud Download Progress Tracker on Store Card */
.sedl-debrid-tracker {
  margin-top: 4px;
  padding: 10px 12px;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.sedl-tracker-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.sedl-tracker-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #f3f4f6;
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.sedl-tracker-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sedl-tracker-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.sedl-tracker-btn {
  height: 24px;
  padding: 0 9px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.08);
  color: #e5e7eb;
  font-size: 11px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.sedl-tracker-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.sedl-tracker-btn-ready {
  background: #2ea043;
  border-color: #2ea043;
  color: #ffffff;
}

.sedl-tracker-btn-ready:hover:not(:disabled) {
  background: #16a34a;
}

.sedl-progress-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.45);
  overflow: hidden;
}

.sedl-progress-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.35s ease;
}

.sedl-tracker-stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
  color: #94a3b8;
  flex-wrap: wrap;
}

.sedl-card-title {
  margin: 0;
  font-size: 21px;
  font-weight: 400;
  line-height: 1.25;
  color: #ffffff;
  letter-spacing: 0.01em;
}

.sedl-card-footer-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 22px;
  flex-wrap: wrap;
}

.sedl-link-picker-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 2px;
}

.sedl-link-picker-label {
  font-size: 12px;
  color: #9fb0bf;
  white-space: nowrap;
}

.sedl-link-select {
  height: 28px;
  min-width: 210px;
  max-width: 420px;
  padding: 0 10px;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  outline: none;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.sedl-win-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  opacity: 0.72;
  color: #c6d4df;
  flex-shrink: 0;
}

.sedl-status-text {
  font-size: 12px;
  line-height: 1.3;
  color: #8f98a0;
}

.sedl-status-text.sedl-status-success {
  color: #a4d007;
}

.sedl-status-text.sedl-status-error {
  color: #f87171;
}

.sedl-settings-link {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  font-family: inherit;
}

/* Action bar anchored to bottom-right like Steam's .game_purchase_action */
.sedl-action-bar {
  position: absolute;
  right: 16px;
  bottom: -17px;
  display: inline-flex;
  align-items: center;
  z-index: 40;
}

.sedl-dropdown-anchor {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sedl-dropdown-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 32px;
  min-width: 225px;
  max-width: 340px;
  padding: 0 12px;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.sedl-dropdown-trigger:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.sedl-dropdown-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  flex: 1;
}

.sedl-dropdown-caret {
  font-size: 11px;
  line-height: 1;
  opacity: 0.85;
  flex-shrink: 0;
  transition: transform 0.15s ease;
}

.sedl-dropdown-trigger[aria-expanded="true"] .sedl-dropdown-caret {
  transform: rotate(180deg);
}

.sedl-download-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 18px;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  border: none;
  white-space: nowrap;
  transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.08s ease, opacity 0.15s ease;
}

.sedl-download-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
  filter: grayscale(0.35);
}

.sedl-download-btn:not(:disabled):active {
  transform: translateY(1px);
}

.sedl-secondary-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  width: 32px;
  padding: 0;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}

.sedl-secondary-action-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Stacked Dropdown Menu directly beneath selector */
.sedl-dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 100%;
  width: 360px;
  max-width: min(440px, 85vw);
  max-height: 290px;
  overflow-y: auto;
  z-index: 9999;
  display: flex;
  flex-direction: column;
}

.sedl-dropdown-option {
  width: 100%;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  padding: 9px 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-family: inherit;
  transition: background 0.12s ease, border-color 0.12s ease;
}

.sedl-option-primary {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sedl-option-secondary {
  font-size: 11px;
  line-height: 1.25;
  opacity: 0.72;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sedl-option-links-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  flex-shrink: 0;
}

.sedl-option-badges {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

.sedl-cache-pill {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  line-height: 1.35;
  white-space: nowrap;
  flex-shrink: 0;
}

.sedl-cache-pill-cached {
  background: rgba(91, 163, 43, 0.22);
  color: #9be85e;
  border: 1px solid rgba(91, 163, 43, 0.58);
}

.sedl-cache-pill-uncached {
  background: rgba(148, 163, 184, 0.14);
  color: #94a3b8;
  border: 1px solid rgba(148, 163, 184, 0.28);
}

/* ==========================================================================
   THEME 1: Vanilla Steam (sedl-theme-vanilla)
   Matches Steam Store .game_area_purchase_game aesthetic
   ========================================================================== */
.sedl-theme-vanilla.sedl-card {
  border-radius: 4px;
  background: linear-gradient(
      135deg,
      rgba(97, 100, 101, 0.30) 0%,
      rgba(226, 244, 255, 0.22) 100%
    ),
    linear-gradient(to right, #2a475e 0%, #1b2838 100%);
  border: 1px solid rgba(103, 193, 245, 0.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
}

.sedl-theme-vanilla .sedl-settings-link {
  color: #66c0f4;
}

.sedl-theme-vanilla .sedl-settings-link:hover {
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-action-bar {
  background: #000000;
  padding: 2px;
  border-radius: 2px;
  gap: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

.sedl-theme-vanilla .sedl-dropdown-trigger {
  background: #16202d;
  color: #c6d4df;
  border: 1px solid #2a475e;
  border-radius: 2px;
}

.sedl-theme-vanilla .sedl-dropdown-trigger:not(:disabled):hover,
.sedl-theme-vanilla .sedl-dropdown-trigger[aria-expanded="true"] {
  background: #22364a;
  border-color: #66c0f4;
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-download-btn {
  border-radius: 2px;
  color: #d2efa9;
  background: linear-gradient(to right, #75b022 5%, #588a1b 95%);
  text-shadow: 1px 1px 0px rgba(0, 0, 0, 0.3);
}

.sedl-theme-vanilla .sedl-download-btn:not(:disabled):hover {
  color: #ffffff;
  background: linear-gradient(to right, #8ed629 5%, #6aa621 95%);
}

.sedl-theme-vanilla .sedl-secondary-action-btn {
  border-radius: 2px;
  background: #16202d;
  color: #66c0f4;
  border-color: #2a475e;
}

.sedl-theme-vanilla .sedl-secondary-action-btn:not(:disabled):hover {
  background: #22364a;
  color: #ffffff;
  border-color: #66c0f4;
}

.sedl-theme-vanilla .sedl-dropdown-menu {
  background: #1b2838;
  border: 1px solid #2a475e;
  border-radius: 2px;
  padding: 4px 0;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.72);
}

.sedl-theme-vanilla .sedl-dropdown-option {
  color: #c6d4df;
  border-bottom: 1px solid rgba(103, 193, 245, 0.08);
}

.sedl-theme-vanilla .sedl-dropdown-option:last-child {
  border-bottom: none;
}

.sedl-theme-vanilla .sedl-dropdown-option:hover,
.sedl-theme-vanilla .sedl-dropdown-option.sedl-selected {
  background: #2a475e;
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-dropdown-option.sedl-selected {
  border-left: 3px solid #75b022;
  padding-left: 9px;
}

.sedl-theme-vanilla .sedl-option-links-badge {
  background: rgba(102, 192, 244, 0.16);
  color: #66c0f4;
}

.sedl-theme-vanilla .sedl-link-select {
  background: #16202d;
  color: #c6d4df;
  border: 1px solid #2a475e;
  border-radius: 2px;
}

.sedl-theme-vanilla .sedl-link-select:hover,
.sedl-theme-vanilla .sedl-link-select:focus {
  background: #22364a;
  border-color: #66c0f4;
  color: #ffffff;
}

.sedl-theme-vanilla .sedl-kind-pill.sedl-kind-active {
  background: #2a475e;
  border-color: rgba(102, 192, 244, 0.45);
}

.sedl-theme-vanilla .sedl-debrid-tracker {
  background: rgba(14, 20, 27, 0.65);
  border: 1px solid rgba(103, 193, 245, 0.2);
}

.sedl-theme-vanilla .sedl-progress-fill {
  background: linear-gradient(to right, #75b022, #8ed629);
}

/* ==========================================================================
   THEME 2: SpaceTheme (sedl-theme-spacetheme)
   Modern rounded dark matte charcoal aesthetic
   ========================================================================== */
.sedl-theme-spacetheme.sedl-card {
  border-radius: 12px;
  background: linear-gradient(180deg, #1a1a1a 0%, #121212 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow:
    0 10px 28px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.03),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  padding: 18px 20px 30px 20px;
}

.sedl-theme-spacetheme .sedl-card-title {
  font-weight: 600;
  color: #f3f4f6;
}

.sedl-theme-spacetheme .sedl-win-icon {
  color: #9ca3af;
}

.sedl-theme-spacetheme .sedl-settings-link {
  color: #4ade80;
}

.sedl-theme-spacetheme .sedl-settings-link:hover {
  color: #86efac;
}

.sedl-theme-spacetheme .sedl-action-bar {
  background: #0d0d0d;
  padding: 4px;
  border-radius: 10px;
  gap: 6px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65);
  bottom: -20px;
}

.sedl-theme-spacetheme .sedl-dropdown-trigger {
  background: #181818;
  color: #e5e7eb;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  height: 34px;
}

.sedl-theme-spacetheme .sedl-dropdown-trigger:not(:disabled):hover,
.sedl-theme-spacetheme .sedl-dropdown-trigger[aria-expanded="true"] {
  background: #202020;
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-download-btn {
  height: 34px;
  padding: 0 20px;
  border-radius: 8px;
  font-weight: 600;
  color: #ffffff;
  background: #2ea043;
  box-shadow: 0 2px 10px rgba(46, 160, 67, 0.28);
}

.sedl-theme-spacetheme .sedl-download-btn:not(:disabled):hover {
  background: #16a34a;
  box-shadow: 0 4px 16px rgba(22, 163, 74, 0.42);
}

.sedl-theme-spacetheme .sedl-secondary-action-btn {
  height: 34px;
  width: 34px;
  border-radius: 8px;
  background: #181818;
  color: #d1d5db;
  border-color: rgba(255, 255, 255, 0.1);
}

.sedl-theme-spacetheme .sedl-secondary-action-btn:not(:disabled):hover {
  background: #222222;
  color: #ffffff;
  border-color: rgba(46, 160, 67, 0.65);
}

.sedl-theme-spacetheme .sedl-dropdown-menu {
  background: #141414;
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-radius: 10px;
  padding: 6px;
  gap: 4px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.8);
}

.sedl-theme-spacetheme .sedl-dropdown-option {
  color: #e5e7eb;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.04);
  background: #191919;
}

.sedl-theme-spacetheme .sedl-dropdown-option:hover {
  background: linear-gradient(90deg, #1a241d 0%, rgba(46, 160, 67, 0.18) 100%);
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-dropdown-option.sedl-selected {
  background: rgba(46, 160, 67, 0.16);
  border-color: #2ea043;
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-option-links-badge {
  background: rgba(46, 160, 67, 0.2);
  color: #4ade80;
}

.sedl-theme-spacetheme .sedl-link-picker-label {
  color: #9ca3af;
}

.sedl-theme-spacetheme .sedl-link-select {
  background: #181818;
  color: #e5e7eb;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 7px;
}

.sedl-theme-spacetheme .sedl-link-select:hover,
.sedl-theme-spacetheme .sedl-link-select:focus {
  background: #202020;
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
}

.sedl-theme-spacetheme .sedl-kind-switcher {
  border-radius: 9px;
  background: #0d0d0d;
}

.sedl-theme-spacetheme .sedl-kind-pill {
  border-radius: 7px;
}

.sedl-theme-spacetheme .sedl-kind-pill.sedl-kind-active {
  background: rgba(46, 160, 67, 0.22);
  border-color: rgba(46, 160, 67, 0.6);
}

.sedl-theme-spacetheme .sedl-debrid-tracker {
  background: rgba(10, 10, 10, 0.72);
  border: 1px solid rgba(46, 160, 67, 0.35);
  border-radius: 9px;
}

.sedl-theme-spacetheme .sedl-progress-fill {
  background: linear-gradient(to right, #2ea043, #4ade80);
}

/* ==========================================================================
   Hydra-Style Download Sources Settings Panel & Modal Overlay
   ========================================================================== */
.sedl-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(4px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.sedl-modal-container {
  width: 100%;
  max-width: 720px;
  max-height: 86vh;
  overflow-y: auto;
  border-radius: 12px;
  background: #14181f;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8);
}

.sedl-settings-root {
  color: #e2e8f0;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 13px;
}

.sedl-settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding-bottom: 12px;
}

.sedl-settings-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
}

.sedl-settings-subtitle {
  margin: 3px 0 0 0;
  font-size: 12px;
  color: #94a3b8;
}

.sedl-panel-section {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sedl-section-heading {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sedl-theme-switcher {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.sedl-theme-pill {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(15, 23, 42, 0.55);
  color: #cbd5e1;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  text-align: center;
  font-family: inherit;
  transition: all 0.15s ease;
}

.sedl-theme-pill:hover {
  border-color: rgba(102, 192, 244, 0.5);
  color: #ffffff;
}

.sedl-theme-pill.sedl-active {
  background: rgba(46, 160, 67, 0.18);
  border-color: #2ea043;
  color: #ffffff;
  font-weight: 600;
}

.sedl-input-row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.sedl-text-input {
  flex: 1;
  min-width: 200px;
  height: 34px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #0d1117;
  color: #f1f5f9;
  font-size: 12.5px;
  font-family: inherit;
  outline: none;
}

.sedl-text-input:focus {
  border-color: #66c0f4;
}

.sedl-btn {
  height: 34px;
  padding: 0 13px;
  border-radius: 7px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #1f2937;
  color: #f1f5f9;
  font-size: 12.5px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
}

.sedl-btn:hover:not(:disabled) {
  background: #2b384c;
  border-color: rgba(255, 255, 255, 0.22);
}

.sedl-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.sedl-btn-primary {
  background: #2ea043;
  border-color: #2ea043;
  color: #ffffff;
}

.sedl-btn-primary:hover:not(:disabled) {
  background: #16a34a;
  border-color: #16a34a;
}

.sedl-btn-danger {
  background: rgba(239, 68, 68, 0.14);
  border-color: rgba(239, 68, 68, 0.35);
  color: #fca5a5;
}

.sedl-btn-danger:hover:not(:disabled) {
  background: rgba(239, 68, 68, 0.26);
  color: #ffffff;
}

.sedl-btn-icon {
  height: 30px;
  width: 30px;
  padding: 0;
}

.sedl-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
}

.sedl-badge-found {
  background: rgba(34, 197, 94, 0.16);
  color: #4ade80;
  border: 1px solid rgba(34, 197, 94, 0.35);
}

.sedl-badge-missing {
  background: rgba(239, 68, 68, 0.16);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.35);
}

.sedl-badge-local {
  background: rgba(56, 189, 248, 0.15);
  color: #7dd3fc;
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.sedl-badge-remote {
  background: rgba(168, 85, 247, 0.16);
  color: #d8b4fe;
  border: 1px solid rgba(168, 85, 247, 0.32);
}

.sedl-source-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sedl-source-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 13px;
  border-radius: 8px;
  background: rgba(13, 17, 23, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: border-color 0.15s ease, opacity 0.15s ease;
}

.sedl-source-card.sedl-source-disabled {
  opacity: 0.6;
}

.sedl-source-info {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sedl-source-top {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.sedl-source-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #f8fafc;
}

.sedl-source-path {
  font-size: 11px;
  color: #94a3b8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sedl-source-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  color: #94a3b8;
  flex-wrap: wrap;
}

.sedl-source-error {
  font-size: 11px;
  color: #f87171;
}

.sedl-source-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

/* Toggle Switch */
.sedl-toggle {
  position: relative;
  display: inline-block;
  width: 38px;
  height: 20px;
  flex-shrink: 0;
}

.sedl-toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}

.sedl-toggle-slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background: #334155;
  border-radius: 999px;
  transition: background 0.18s ease;
}

.sedl-toggle-slider::before {
  content: "";
  position: absolute;
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background: #ffffff;
  border-radius: 50%;
  transition: transform 0.18s ease;
}

.sedl-toggle input:checked + .sedl-toggle-slider {
  background: #2ea043;
}

.sedl-toggle input:checked + .sedl-toggle-slider::before {
  transform: translateX(18px);
}

.sedl-banner {
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.35;
}

.sedl-banner-info {
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: #bae6fd;
}

.sedl-banner-success {
  background: rgba(34, 197, 94, 0.12);
  border: 1px solid rgba(34, 197, 94, 0.35);
  color: #bbf7d0;
}

.sedl-banner-error {
  background: rgba(239, 68, 68, 0.14);
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: #fecaca;
}

.sedl-muted-hint {
  font-size: 11px;
  color: #94a3b8;
  word-break: break-all;
}

.sedl-empty-state {
  padding: 20px 14px;
  text-align: center;
  border-radius: 8px;
  border: 1px dashed rgba(255, 255, 255, 0.12);
  color: #94a3b8;
  font-size: 12.5px;
  line-height: 1.5;
}

@keyframes sedl-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.sedl-spinning svg {
  animation: sedl-spin 0.85s linear infinite;
}

/* Settings Tab Navigation */
.sedl-tabs {
  display: flex;
  gap: 6px;
  background: rgba(13, 17, 23, 0.72);
  padding: 5px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.sedl-tab-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 36px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: #94a3b8;
  font-size: 13px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}

.sedl-tab-btn:hover {
  color: #f1f5f9;
  background: rgba(255, 255, 255, 0.05);
}

.sedl-tab-btn.sedl-tab-active {
  background: rgba(46, 160, 67, 0.18);
  border-color: rgba(46, 160, 67, 0.65);
  color: #ffffff;
  font-weight: 600;
}

.sedl-tab-count {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: #e2e8f0;
}

.sedl-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sedl-field-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.sedl-field-label {
  font-size: 11.5px;
  font-weight: 600;
  color: #cbd5e1;
}

.sedl-preset-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.sedl-preset-chip {
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(15, 23, 42, 0.65);
  color: #cbd5e1;
  font-size: 11px;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
}

.sedl-preset-chip:hover {
  border-color: #66c0f4;
  color: #ffffff;
  background: rgba(56, 189, 248, 0.12);
}

/* Download Manager Discovery Grid */
.sedl-dm-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sedl-dm-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 13px;
  border-radius: 8px;
  background: rgba(13, 17, 23, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.09);
  transition: border-color 0.15s ease, background 0.15s ease;
}

.sedl-dm-card.sedl-dm-active {
  border-color: rgba(46, 160, 67, 0.7);
  background: rgba(46, 160, 67, 0.08);
}

.sedl-dm-info {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sedl-dm-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #f8fafc;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.sedl-dm-path {
  font-size: 11px;
  color: #94a3b8;
  word-break: break-all;
}

.sedl-dm-args {
  font-size: 11px;
  color: #7dd3fc;
}

/* Live Theme Preview Cards */
.sedl-preview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 10px;
}

.sedl-preview-tile {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: transform 0.12s ease, box-shadow 0.15s ease;
}

.sedl-preview-tile:hover {
  transform: translateY(-1px);
}

.sedl-preview-vanilla {
  border-radius: 4px;
  background: linear-gradient(to right, #2a475e 0%, #1b2838 100%);
  border: 1px solid rgba(103, 193, 245, 0.25);
  color: #ffffff;
}

.sedl-preview-space {
  border-radius: 12px;
  background: linear-gradient(180deg, #1a1a1a 0%, #121212 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f3f4f6;
}

.sedl-preview-bar {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}

.sedl-preview-select {
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.45);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.sedl-preview-btn-vanilla {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 2px;
  background: linear-gradient(to right, #75b022 5%, #588a1b 95%);
  color: #d2efa9;
  font-weight: 600;
}

.sedl-preview-btn-space {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 7px;
  background: #2ea043;
  color: #ffffff;
  font-weight: 600;
}

.sedl-update-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: 8px;
  background: rgba(26, 159, 255, 0.08);
  border: 1px solid rgba(26, 159, 255, 0.28);
}

.sedl-update-bar.sedl-update-ready {
  background: rgba(34, 197, 94, 0.12);
  border-color: rgba(34, 197, 94, 0.42);
}

.sedl-update-bar-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sedl-update-bar-title {
  font-size: 12.5px;
  font-weight: 600;
  color: #f8fafc;
}

.sedl-update-bar-sub {
  font-size: 11.5px;
  color: #94a3b8;
}

.sedl-update-bar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.sedl-update-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(34, 197, 94, 0.18);
  border: 1px solid rgba(74, 222, 128, 0.45);
  color: #86efac;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.sedl-update-pill:hover {
  background: rgba(34, 197, 94, 0.28);
  border-color: rgba(74, 222, 128, 0.72);
}
`;

/**
 * Idempotently inject the plugin stylesheet into the target document.
 */
export function injectStyles(doc: Document = document): void {
  if (!doc || !doc.head) return;
  let styleEl = doc.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = doc.createElement("style");
    styleEl.id = STYLE_ELEMENT_ID;
    doc.head.appendChild(styleEl);
  }
  if (styleEl.textContent !== SEDL_CSS) {
    styleEl.textContent = SEDL_CSS;
  }
}
