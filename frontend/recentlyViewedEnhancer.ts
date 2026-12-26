/**
 * Steam External DL - Steam Store Search "Recently viewed" Enhancer
 *
 * Upgrades Steam Store's plain text-link "Recently viewed" row inside the search
 * dropdown so each recently viewed game displays box art (header capsule), bold
 * game title, and live price / discount badge matching the search items above it.
 */

import { t } from "./i18n";

const STYLE_ID = "sedl-recently-viewed-styles";
const CACHE_KEY = "sedl_rv_app_cache_v1";
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const APP_URL_RE = /\/app\/(\d+)(?:\/|$|\?)/i;

interface CachedAppMeta {
  appId: string;
  name: string;
  image: string;
  isFree: boolean;
  comingSoon: boolean;
  releaseDate: string;
  discountPercent: number;
  initialFormatted: string;
  finalFormatted: string;
  fetchedAt: number;
}

const memoryCache = new Map<string, CachedAppMeta>();
const inFlightFetches = new Map<string, Promise<CachedAppMeta | null>>();
let storageLoaded = false;

const RECENTLY_VIEWED_CSS = `
.sedl-rv-list {
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  margin-top: 6px !important;
  padding: 0 !important;
  font-size: 0 !important; /* cleanly collapses raw ", " separator text nodes */
  line-height: 0 !important;
}

.sedl-rv-item {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  width: 100% !important;
  padding: 4px 6px !important;
  margin: 0 !important;
  border-radius: 6px !important;
  text-decoration: none !important;
  color: #ffffff !important;
  background: transparent !important;
  box-sizing: border-box !important;
  transition: background 0.14s ease !important;
  font-family: "Motiva Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
  line-height: normal !important;
}

.sedl-rv-item:hover {
  background: rgba(255, 255, 255, 0.08) !important;
  text-decoration: none !important;
}

.sedl-rv-thumb-wrap {
  width: 120px !important;
  height: 56px !important;
  border-radius: 6px !important;
  overflow: hidden !important;
  flex-shrink: 0 !important;
  background: linear-gradient(135deg, #1b2838 0%, #121822 100%) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

.sedl-rv-thumb {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
}

.sedl-rv-info {
  display: flex !important;
  flex-direction: column !important;
  justify-content: center !important;
  gap: 4px !important;
  min-width: 0 !important;
  flex: 1 !important;
}

.sedl-rv-title {
  font-size: 14px !important;
  font-weight: 600 !important;
  color: #ffffff !important;
  line-height: 1.25 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}

.sedl-rv-price-row {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
  font-size: 13px !important;
  line-height: 1.2 !important;
  min-height: 18px !important;
}

.sedl-rv-discount {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 2px 6px !important;
  border-radius: 3px !important;
  background: #4c6b22 !important;
  color: #beee11 !important;
  font-size: 12.5px !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em !important;
}

.sedl-rv-orig {
  color: #738895 !important;
  text-decoration: line-through !important;
  font-size: 12px !important;
}

.sedl-rv-final {
  color: #e5ecf4 !important;
  font-size: 13px !important;
  font-weight: 600 !important;
}

.sedl-rv-free {
  color: #c6d4df !important;
  font-size: 13px !important;
  font-weight: 500 !important;
}

.sedl-rv-muted {
  color: #8f98a0 !important;
  font-size: 12px !important;
  font-weight: 500 !important;
}
`;

function loadStorageCache(): void {
  if (storageLoaded) return;
  storageLoaded = true;
  try {
    const raw = window.localStorage?.getItem(CACHE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, CachedAppMeta>;
    if (!parsed || typeof parsed !== "object") return;
    const now = Date.now();
    for (const [k, v] of Object.entries(parsed)) {
      if (v && typeof v === "object" && now - (v.fetchedAt || 0) < CACHE_TTL_MS) {
        memoryCache.set(k, v);
      }
    }
  } catch {
    // Ignore storage read errors
  }
}

function persistStorageCache(): void {
  try {
    const entries = Array.from(memoryCache.entries())
      .sort((a, b) => (b[1].fetchedAt || 0) - (a[1].fetchedAt || 0))
      .slice(0, 60);
    const obj: Record<string, CachedAppMeta> = {};
    for (const [k, v] of entries) {
      obj[k] = v;
    }
    window.localStorage?.setItem(CACHE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore quota/storage errors
  }
}

function ensureStyles(doc: Document): void {
  if (!doc || !doc.head) return;
  let el = doc.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = doc.createElement("style");
    el.id = STYLE_ID;
    doc.head.appendChild(el);
  }
  if (el.textContent !== RECENTLY_VIEWED_CSS) {
    el.textContent = RECENTLY_VIEWED_CSS;
  }
}

/**
 * Snapshot the current /app/<id>/ Store page into our local cache immediately
 * so it appears instantaneously in "Recently viewed" with exact image & price.
 */
function captureCurrentAppPage(doc: Document): void {
  const m = (window.location.pathname || "").match(APP_URL_RE);
  if (!m) return;
  const appId = m[1];
  const titleEl =
    doc.querySelector<HTMLElement>(".apphub_AppName") ||
    doc.querySelector<HTMLElement>("#appHubAppName");
  const imgEl =
    doc.querySelector<HTMLImageElement>("img.game_header_image_full") ||
    doc.querySelector<HTMLImageElement>(".game_header_image_ctn img");
  const ogImg = doc.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content || "";

  const name = titleEl?.textContent?.trim() || "";
  const image = imgEl?.currentSrc || imgEl?.src || ogImg || "";
  if (!name && !image) return;

  // Read primary purchase box price if present on page
  const firstPurchase = doc.querySelector<HTMLElement>(
    "#game_area_purchase .game_area_purchase_game_wrapper, #game_area_purchase .game_area_purchase_game"
  );
  const discPctRaw = firstPurchase?.querySelector<HTMLElement>(".discount_pct")?.textContent?.trim() || "";
  const discPct = Math.abs(Number.parseInt(discPctRaw.replace(/[^0-9-]/g, ""), 10)) || 0;
  const origText =
    firstPurchase?.querySelector<HTMLElement>(".discount_original_price")?.textContent?.trim() || "";
  const finalText =
    firstPurchase?.querySelector<HTMLElement>(".discount_final_price")?.textContent?.trim() ||
    firstPurchase?.querySelector<HTMLElement>(".game_purchase_price")?.textContent?.trim() ||
    "";

  const isFree = /^free(\s+to\s+play)?$/i.test(finalText);
  const comingSoonEl = doc.querySelector<HTMLElement>(".game_area_comingsoon");
  const comingSoon = Boolean(comingSoonEl) && !finalText;
  const releaseDate =
    doc.querySelector<HTMLElement>(".release_date .date")?.textContent?.trim() || "";

  // Only save if we got either price info or don't already have richer API metadata
  const existing = memoryCache.get(appId);
  if (existing && !finalText && !isFree && !comingSoon && existing.finalFormatted) {
    if (image && !existing.image) {
      existing.image = image;
      persistStorageCache();
    }
    return;
  }

  memoryCache.set(appId, {
    appId,
    name: name || existing?.name || "",
    image: image || existing?.image || "",
    isFree,
    comingSoon,
    releaseDate,
    discountPercent: discPct,
    initialFormatted: origText,
    finalFormatted: isFree ? "" : finalText,
    fetchedAt: Date.now(),
  });
  persistStorageCache();
}

async function fetchAppMeta(appId: string, fallbackName: string): Promise<CachedAppMeta | null> {
  loadStorageCache();
  const cached = memoryCache.get(appId);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS && cached.image) {
    return cached;
  }

  const pending = inFlightFetches.get(appId);
  if (pending) return pending;

  const promise = (async (): Promise<CachedAppMeta | null> => {
    try {
      const resp = await fetch(
        `/api/appdetails?appids=${encodeURIComponent(appId)}&filters=basic,price_overview,release_date`,
        { credentials: "same-origin" }
      );
      if (!resp.ok) return cached || null;
      const json = (await resp.json()) as Record<
        string,
        {
          success?: boolean;
          data?: {
            name?: string;
            header_image?: string;
            capsule_image?: string;
            is_free?: boolean;
            release_date?: { coming_soon?: boolean; date?: string };
            price_overview?: {
              discount_percent?: number;
              initial_formatted?: string;
              final_formatted?: string;
            };
          };
        }
      >;
      const entry = json?.[appId];
      if (!entry?.success || !entry.data) {
        return cached || null;
      }
      const d = entry.data;
      const po = d.price_overview;
      const meta: CachedAppMeta = {
        appId,
        name: (d.name || fallbackName || "").trim(),
        image: (d.header_image || d.capsule_image || cached?.image || "").trim(),
        isFree: Boolean(d.is_free),
        comingSoon: Boolean(d.release_date?.coming_soon),
        releaseDate: String(d.release_date?.date || "").trim(),
        discountPercent: Number(po?.discount_percent || 0) || 0,
        initialFormatted: String(po?.initial_formatted || "").trim(),
        finalFormatted: String(po?.final_formatted || "").trim(),
        fetchedAt: Date.now(),
      };
      memoryCache.set(appId, meta);
      persistStorageCache();
      return meta;
    } catch {
      return cached || null;
    } finally {
      inFlightFetches.delete(appId);
    }
  })();

  inFlightFetches.set(appId, promise);
  return promise;
}

function renderPriceRow(doc: Document, container: HTMLElement, meta: CachedAppMeta | null): void {
  container.textContent = "";
  if (!meta) {
    const loading = doc.createElement("span");
    loading.className = "sedl-rv-muted";
    loading.textContent = t("rv_loading", undefined, doc);
    container.appendChild(loading);
    return;
  }

  if (meta.discountPercent > 0 && meta.finalFormatted) {
    const disc = doc.createElement("span");
    disc.className = "sedl-rv-discount";
    disc.textContent = `-${meta.discountPercent}%`;
    container.appendChild(disc);

    if (meta.initialFormatted) {
      const orig = doc.createElement("span");
      orig.className = "sedl-rv-orig";
      orig.textContent = meta.initialFormatted;
      container.appendChild(orig);
    }

    const fin = doc.createElement("span");
    fin.className = "sedl-rv-final";
    fin.textContent = meta.finalFormatted;
    container.appendChild(fin);
    return;
  }

  if (meta.isFree) {
    const free = doc.createElement("span");
    free.className = "sedl-rv-free";
    free.textContent = t("rv_free", undefined, doc);
    container.appendChild(free);
    return;
  }

  if (meta.finalFormatted) {
    const fin = doc.createElement("span");
    fin.className = "sedl-rv-final";
    fin.textContent = meta.finalFormatted;
    container.appendChild(fin);
    return;
  }

  if (meta.comingSoon) {
    const cs = doc.createElement("span");
    cs.className = "sedl-rv-muted";
    cs.textContent = meta.releaseDate
      ? t("rv_coming_date", { date: meta.releaseDate }, doc)
      : t("rv_coming_soon", undefined, doc);
    container.appendChild(cs);
  }
}

function applyMetaToLink(doc: Document, link: HTMLAnchorElement, appId: string, fallbackTitle: string, meta: CachedAppMeta | null): void {
  const thumb = link.querySelector<HTMLImageElement>(".sedl-rv-thumb");
  const titleEl = link.querySelector<HTMLElement>(".sedl-rv-title");
  const priceRow = link.querySelector<HTMLElement>(".sedl-rv-price-row");

  if (titleEl) {
    titleEl.textContent = meta?.name || fallbackTitle;
  }

  if (thumb) {
    const primaryUrl =
      meta?.image ||
      `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`;
    if (thumb.getAttribute("data-sedl-src") !== primaryUrl) {
      thumb.setAttribute("data-sedl-src", primaryUrl);
      thumb.src = primaryUrl;
    }
  }

  if (priceRow) {
    renderPriceRow(doc, priceRow, meta);
  }
}

function upgradeLinkElement(doc: Document, link: HTMLAnchorElement, appId: string): void {
  if (link.dataset.sedlRvEnhanced === "1") return;
  const fallbackTitle = (link.textContent || "").trim() || `App ${appId}`;
  link.dataset.sedlRvEnhanced = "1";
  link.dataset.sedlRvTitle = fallbackTitle;
  link.classList.add("sedl-rv-item");

  link.textContent = "";

  const thumbWrap = doc.createElement("div");
  thumbWrap.className = "sedl-rv-thumb-wrap";
  const img = doc.createElement("img");
  img.className = "sedl-rv-thumb";
  img.alt = fallbackTitle;
  img.loading = "eager";
  const fallbacks = [
    `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`,
    `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`,
  ];
  let fbIdx = 0;
  img.addEventListener("error", () => {
    if (fbIdx < fallbacks.length) {
      const next = fallbacks[fbIdx++];
      if (img.src !== next) {
        img.src = next;
      }
    }
  });
  thumbWrap.appendChild(img);

  const info = doc.createElement("div");
  info.className = "sedl-rv-info";

  const titleEl = doc.createElement("div");
  titleEl.className = "sedl-rv-title";
  titleEl.textContent = fallbackTitle;

  const priceRow = doc.createElement("div");
  priceRow.className = "sedl-rv-price-row";

  info.appendChild(titleEl);
  info.appendChild(priceRow);

  link.appendChild(thumbWrap);
  link.appendChild(info);

  // Immediately paint cached metadata if available, then refresh via Steam API if needed
  loadStorageCache();
  const cached = memoryCache.get(appId) || null;
  applyMetaToLink(doc, link, appId, fallbackTitle, cached);

  if (!cached || !cached.image || Date.now() - cached.fetchedAt >= CACHE_TTL_MS) {
    void fetchAppMeta(appId, fallbackTitle).then((fresh) => {
      if (fresh && link.isConnected) {
        applyMetaToLink(doc, link, appId, fallbackTitle, fresh);
      }
    });
  }
}

function isInsideSearchPopup(el: HTMLElement): boolean {
  let cur: HTMLElement | null = el;
  for (let depth = 0; depth < 8 && cur && cur !== document.body; depth++) {
    const cls = typeof cur.className === "string" ? cur.className.toLowerCase() : "";
    const id = (cur.id || "").toLowerCase();
    const role = (cur.getAttribute("role") || "").toLowerCase();
    if (
      cls.includes("search") ||
      cls.includes("suggest") ||
      cls.includes("popup") ||
      cls.includes("popover") ||
      cls.includes("dropdown") ||
      id.includes("search") ||
      role === "dialog" ||
      role === "listbox" ||
      role === "menu"
    ) {
      return true;
    }
    const style = window.getComputedStyle(cur);
    if (style.position === "fixed" || style.position === "absolute") {
      if (cur.querySelector('a[href*="/search"]')) {
        return true;
      }
    }
    cur = cur.parentElement;
  }
  return false;
}

function scanAndEnhanceRecentlyViewed(doc: Document): void {
  if (!doc || !doc.body) return;

  // Locate heading/label elements whose text is "Recently viewed" (EN) or "Son görüntülenenler" (TR)
  const candidates = doc.querySelectorAll<HTMLElement>("div, span, h1, h2, h3, h4, p, label");
  for (let i = 0; i < candidates.length; i++) {
    const heading = candidates[i];
    if (heading.childElementCount > 1) continue;
    const text = (heading.textContent || "").trim();
    if (!/^(recently viewed|son g[oö]r[uü]nt[uü]lenenler|son bak[ıi]lanlar)$/i.test(text)) continue;

    // Look in the heading's parent section for the list of /app/<id> links
    const section = heading.parentElement;
    if (!section || !isInsideSearchPopup(section)) continue;

    // Find the container holding the app links (either next sibling or section itself)
    let linkContainer: HTMLElement | null = null;
    let nextSib = heading.nextElementSibling as HTMLElement | null;
    while (nextSib) {
      if (nextSib.querySelector('a[href*="/app/"]')) {
        linkContainer = nextSib;
        break;
      }
      nextSib = nextSib.nextElementSibling as HTMLElement | null;
    }
    if (!linkContainer) {
      const directLinks = section.querySelectorAll<HTMLAnchorElement>('a[href*="/app/"]');
      if (directLinks.length > 0) {
        linkContainer = directLinks[0].parentElement;
      }
    }
    if (!linkContainer) continue;

    const appLinks = Array.from(linkContainer.querySelectorAll<HTMLAnchorElement>('a[href*="/app/"]'));
    if (appLinks.length === 0) continue;

    ensureStyles(doc);
    linkContainer.classList.add("sedl-rv-list");

    for (const link of appLinks) {
      const href = link.getAttribute("href") || link.href || "";
      const m = href.match(APP_URL_RE);
      if (!m) continue;
      upgradeLinkElement(doc, link, m[1]);
    }
  }
}

let initialized = false;

export function initRecentlyViewedEnhancer(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }
  const host = (window.location.hostname || "").toLowerCase();
  if (!host.includes("steampowered.com")) {
    return () => {};
  }
  if (initialized) {
    captureCurrentAppPage(document);
    scanAndEnhanceRecentlyViewed(document);
    return () => {};
  }
  initialized = true;

  loadStorageCache();
  ensureStyles(document);

  let scheduled = false;
  const runPass = () => {
    scheduled = false;
    captureCurrentAppPage(document);
    scanAndEnhanceRecentlyViewed(document);
  };
  const schedulePass = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(runPass);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedulePass, { once: true });
  } else {
    schedulePass();
  }

  const observer = new MutationObserver(schedulePass);
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener(
      "DOMContentLoaded",
      () => {
        if (document.body) {
          observer.observe(document.body, { childList: true, subtree: true });
        }
      },
      { once: true }
    );
  }

  return () => {
    initialized = false;
    observer.disconnect();
  };
}
