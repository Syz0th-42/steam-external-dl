/**
 * Steam External DL - Title Normalization & Fuzzy Matching Helper
 * Shared types and client-side matching / label formatting utilities.
 */

export type ThemePreference = "auto" | "vanilla" | "spacetheme";
export type ResolvedTheme = "vanilla" | "spacetheme";
export type OpenMode = "manager" | "aria2" | "external_browser";
export type DebridProvider = "none" | "torbox" | "realdebrid" | "alldebrid";

export interface DebridConfig {
  provider: DebridProvider;
  api_key: string;
  configured: boolean;
  auto_download: boolean;
  add_only_if_cached?: boolean;
}

export interface ActiveDebridJob {
  provider: DebridProvider;
  job_id: string;
  title: string;
  magnet: string;
  created_at: string;
}

export interface DebridStatusResponse {
  ok: boolean;
  provider?: DebridProvider;
  provider_label?: string;
  job_id?: string;
  name?: string;
  status?: string;
  progress?: number;
  speed_bps?: number;
  seeders?: number;
  size_bytes?: number;
  file_count?: number;
  ready?: boolean;
  error?: string;
}

export interface HydraDownloadEntry {
  title: string;
  uris: string[];
  fileSize?: string;
  uploadDate?: string;
}

export interface GameDownloadMatch {
  source_id: string;
  source_name: string;
  title: string;
  uris: string[];
  fileSize: string;
  uploadDate: string;
  score: number;
}

export interface SourceRecord {
  id: string;
  name: string;
  path_or_url: string;
  type: "local" | "remote";
  enabled: boolean;
  entry_count: number;
  last_updated: string;
  error?: string;
}

export interface DownloadManagerConfig {
  id: string;
  name: string;
  exe_path: string;
  args_template: string;
  found: boolean;
}

export interface DetectedDownloadManager {
  id: string;
  name: string;
  exe_path: string;
  args_template: string;
  found: boolean;
  source: string;
}

export interface HatchZipConfig {
  enabled: boolean;
  exe_path: string;
  resolved_exe?: string;
  found: boolean;
  keep_archive: boolean;
}

export interface PluginUpdateCheckResponse {
  ok: boolean;
  repo?: string;
  repo_url?: string;
  current_version?: string;
  latest_version?: string;
  tag_name?: string;
  update_available?: boolean;
  release_name?: string;
  release_notes?: string;
  release_url?: string;
  download_url?: string;
  asset_name?: string;
  asset_size?: number;
  published_at?: string;
  message?: string;
  error?: string;
}

export interface PluginUpdateInstallResponse {
  ok: boolean;
  previous_version?: string;
  new_version?: string;
  updated_files?: number;
  skipped_locked?: number;
  requires_restart?: boolean;
  message?: string;
  error?: string;
}

export interface PluginConfigResponse {
  ok: boolean;
  plugin_version?: string;
  github_repo?: string;
  theme: ThemePreference;
  open_mode?: OpenMode;
  fdm_path: string;
  fdm_found: boolean;
  aria2_path?: string;
  download_dir?: string;
  download_dirs?: string[];
  download_manager?: DownloadManagerConfig;
  debrid?: DebridConfig;
  hatchzip?: HatchZipConfig;
  sources_dir: string;
  sources: SourceRecord[];
  error?: string;
}

export interface GameSourcesResponse {
  ok: boolean;
  game_title: string;
  normalized_title: string;
  theme: ThemePreference;
  open_mode?: OpenMode;
  download_dir?: string;
  download_dirs?: string[];
  fdm_found: boolean;
  download_manager?: DownloadManagerConfig;
  debrid?: DebridConfig;
  active_debrid_job?: ActiveDebridJob | null;
  enabled_source_count: number;
  matches: GameDownloadMatch[];
  error?: string;
}

export interface FdmActionResponse {
  ok: boolean;
  message?: string;
  error?: string;
  url?: string;
  fdm_path?: string;
  manager_name?: string;
  sent_count?: number;
  total?: number;
}

export interface ResolveDownloadResponse extends FdmActionResponse {
  requires_browser?: boolean;
  original_url?: string;
  resolved_url?: string;
  status_code?: number;
  content_type?: string;
}

const EDITION_PATTERNS: RegExp[] = [
  /\bgame\s+of\s+the\s+year(?:\s+edition)?\b/gi,
  /\bgoty(?:\s+edition)?\b/gi,
  /\bdefinitive(?:\s+edition)?\b/gi,
  /\bultimate(?:\s+edition)?\b/gi,
  /\bcomplete(?:\s+edition)?\b/gi,
  /\bcollector'?s(?:\s+edition)?\b/gi,
  /\bdigital\s+deluxe(?:\s+edition)?\b/gi,
  /\bdeluxe(?:\s+edition)?\b/gi,
  /\bspecial(?:\s+edition)?\b/gi,
  /\bstandard(?:\s+edition)?\b/gi,
  /\banniversary(?:\s+edition)?\b/gi,
  /\benhanced(?:\s+edition)?\b/gi,
  /\bgold(?:\s+edition)?\b/gi,
  /\bsilver(?:\s+edition)?\b/gi,
  /\bplatinum(?:\s+edition)?\b/gi,
  /\bdirector'?s\s+cut\b/gi,
  /\bremastered\b/gi,
  /\bremake\b/gi,
  /\bhd\s+collection\b/gi,
  /\bextended\s+cut\b/gi,
  /\bexpanded(?:\s+edition)?\b/gi,
  /\broyale\s+edition\b/gi,
  /\bday\s+one(?:\s+edition)?\b/gi,
  /\bpre[\s-]*order(?:\s+edition)?\b/gi,
  /\bpc\s+edition\b/gi,
  /\bsteam\s+edition\b/gi,
  /\bfull\s+unlocked\b/gi,
  /\bportable\b/gi,
  /\brepack\b/gi,
  /\bincl\.?\s*(?:all\s*)?dlcs?\b/gi,
  /\bwith\s+all\s+dlcs?\b/gi,
  /\ball\s+dlcs?\b/gi,
  /\bmulti\d+\b/gi,
  /\bbuild\s*\d+\b/gi,
  /\bv?\d+\.\d+(?:\.\d+)*(?:[a-z0-9._-]*)?\b/gi,
];

const ROMAN_NUMERALS: Record<string, string> = {
  ii: "2",
  iii: "3",
  iv: "4",
  vi: "6",
  vii: "7",
  viii: "8",
  ix: "9",
  xi: "11",
  xii: "12",
  xiii: "13",
  xiv: "14",
  xv: "15",
  xvi: "16",
};

/**
 * Normalize a game title or release name by removing trademarks, accents,
 * bracketed repack tags, edition labels, and punctuation.
 */
export function normalizeTitle(raw: string): string {
  if (!raw) return "";

  let text = raw
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[™®©℠]/g, " ")
    .replace(/\[[^\]]*\]|\([^)]*\)|\{[^}]*\}/g, " ")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[_/|\\:+–—-]+/g, " ");

  for (const pattern of EDITION_PATTERNS) {
    text = text.replace(pattern, " ");
  }

  text = text
    .replace(/[^a-z0-9\s]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!text) return "";

  const tokens = text.split(" ").map((tok, idx, arr) => {
    if (ROMAN_NUMERALS[tok]) return ROMAN_NUMERALS[tok];
    if (tok === "v" && idx === arr.length - 1 && arr.length > 1) return "5";
    return tok;
  });

  return tokens.join(" ");
}

export function tokenizeTitle(normalized: string): string[] {
  return normalized ? normalized.split(" ").filter(Boolean) : [];
}

function diceCoefficient(a: string, b: string): number {
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;

  const bigrams = new Map<string, number>();
  for (let i = 0; i < a.length - 1; i++) {
    const bg = a.slice(i, i + 2);
    bigrams.set(bg, (bigrams.get(bg) ?? 0) + 1);
  }

  let matches = 0;
  for (let i = 0; i < b.length - 1; i++) {
    const bg = b.slice(i, i + 2);
    const count = bigrams.get(bg) ?? 0;
    if (count > 0) {
      bigrams.set(bg, count - 1);
      matches++;
    }
  }

  return (2 * matches) / (a.length - 1 + (b.length - 1));
}

function extractSequelNumbers(normalized: string): Set<string> {
  const nums = new Set<string>();
  for (const tok of tokenizeTitle(normalized)) {
    if (/^\d+$/.test(tok) && !/^(19|20)\d{2}$/.test(tok)) {
      nums.add(tok);
    }
  }
  return nums;
}

function hasSequelConflict(normGame: string, normCandidate: string): boolean {
  const gNums = extractSequelNumbers(normGame);
  const cNums = extractSequelNumbers(normCandidate);

  if (gNums.size === 0 && cNums.size === 0) return false;
  if (gNums.size > 0 && cNums.size > 0) {
    if (gNums.size !== cNums.size) return true;
    for (const n of gNums) {
      if (!cNums.has(n)) return true;
    }
    return false;
  }
  if (gNums.size === 0 && cNums.size > 0 && tokenizeTitle(normGame).length >= 2) {
    return true;
  }
  return gNums.size > 0 && cNums.size === 0;
}

/**
 * Computes a similarity score in [0, 1] between a Steam game title and a candidate entry title.
 */
export function computeMatchScore(gameTitle: string, candidateTitle: string): number {
  const normGame = normalizeTitle(gameTitle);
  const normCand = normalizeTitle(candidateTitle);
  if (!normGame || !normCand) return 0;
  if (normGame === normCand) return 1;
  if (hasSequelConflict(normGame, normCand)) return 0;

  const gameTokens = tokenizeTitle(normGame);
  const candTokens = tokenizeTitle(normCand);
  const gameSet = new Set(gameTokens);
  const candSet = new Set(candTokens);

  if (normCand.startsWith(`${normGame} `)) {
    return 0.96;
  }

  if (` ${normCand} `.includes(` ${normGame} `)) {
    const ratio = normGame.length / Math.max(normCand.length, 1);
    return Number((0.86 + Math.min(0.09, ratio * 0.09)).toFixed(4));
  }

  let shared = 0;
  for (const t of gameSet) {
    if (candSet.has(t)) shared++;
  }
  if (shared === 0) return 0;

  const coverage = shared / gameSet.size;
  const jaccard = shared / (gameSet.size + candSet.size - shared);
  const dice = diceCoefficient(normGame, normCand);

  if (gameTokens.length === 1) {
    if (gameTokens[0] === candTokens[0] && candTokens.length <= 3) {
      return Number((0.82 + 0.1 * dice).toFixed(4));
    }
    return dice >= 0.88 ? Number(dice.toFixed(4)) : 0;
  }

  if (coverage === 1) {
    return Number((0.82 + 0.14 * Math.max(jaccard, dice)).toFixed(4));
  }

  if (coverage >= 0.75) {
    return Number((0.5 * coverage + 0.25 * jaccard + 0.25 * dice).toFixed(4));
  }

  return dice >= 0.85 ? Number(dice.toFixed(4)) : 0;
}

/**
 * Filter and rank Hydra match entries on the frontend (e.g. for live search or re-sorting).
 */
export function filterAndRankMatches(
  gameTitle: string,
  entries: GameDownloadMatch[],
  threshold = 0.72
): GameDownloadMatch[] {
  return entries
    .map((entry) => ({
      ...entry,
      score: entry.score > 0 ? entry.score : computeMatchScore(gameTitle, entry.title),
    }))
    .filter((entry) => entry.score >= threshold)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (b.uploadDate || "").localeCompare(a.uploadDate || "");
    });
}

/**
 * Format an ISO or raw uploadDate string into a concise YYYY-MM-DD date string.
 */
export function formatUploadDate(rawDate?: string): string {
  if (!rawDate) return "";
  const trimmed = rawDate.trim();
  const isoPrefix = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
  if (isoPrefix) return isoPrefix[1];

  const parsed = Date.parse(trimmed);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().slice(0, 10);
  }
  return trimmed;
}

/**
 * Build display labels matching `[Source Name] - [Release Title / File Size]`
 * (e.g., `SourceA - 42.5 GB (2026-10-12)`).
 */
export function formatOptionDisplay(match: GameDownloadMatch): {
  headline: string;
  selectorLabel: string;
  releaseTitle: string;
  meta: string;
} {
  const sourceName = match.source_name || "External";
  const sizePart = match.fileSize?.trim() || "";
  const datePart = formatUploadDate(match.uploadDate);

  const sizeAndDate = [sizePart, datePart ? `(${datePart})` : ""]
    .filter(Boolean)
    .join(" ");

  const headline = sizeAndDate
    ? `${sourceName} - ${sizeAndDate}`
    : `${sourceName} - ${match.title}`;

  const selectorLabel = sizeAndDate
    ? `${sourceName} - ${sizeAndDate}`
    : `${sourceName} - ${match.title}`;

  const linkBadge =
    match.uris.length > 1 ? `${match.uris.length} links` : "Direct link";

  return {
    headline,
    selectorLabel,
    releaseTitle: match.title,
    meta: linkBadge,
  };
}

/**
 * Format an individual URI into a concise, readable label for the link picker.
 */
export function formatUriLabel(
  uri: string,
  index: number
): { label: string; badge: string; detail: string } {
  const cleaned = (uri || "").trim();
  const lower = cleaned.toLowerCase();

  if (lower.startsWith("magnet:")) {
    const dnMatch = cleaned.match(/[?&]dn=([^&]+)/i);
    let dn = "";
    if (dnMatch && dnMatch[1]) {
      try {
        dn = decodeURIComponent(dnMatch[1].replace(/\+/g, " "));
      } catch {
        dn = dnMatch[1];
      }
    }
    return {
      label: `Link ${index + 1} · Magnet`,
      badge: "Magnet",
      detail: dn || cleaned,
    };
  }

  try {
    const parsed = new URL(cleaned);
    const host = parsed.hostname.replace(/^www\./i, "");
    const pathPart = parsed.pathname && parsed.pathname !== "/" ? parsed.pathname : "";
    const lastSegment = pathPart.split("/").filter(Boolean).pop() || "";
    const shortSeg = lastSegment.length > 28 ? `${lastSegment.slice(0, 25)}...` : lastSegment;

    return {
      label: shortSeg ? `Link ${index + 1} · ${host} (${shortSeg})` : `Link ${index + 1} · ${host}`,
      badge: host,
      detail: cleaned,
    };
  } catch {
    const fallback = cleaned.length > 42 ? `${cleaned.slice(0, 39)}...` : cleaned;
    return {
      label: `Link ${index + 1} · ${fallback || "Unknown"}`,
      badge: "Link",
      detail: cleaned,
    };
  }
}

export function isTorrentUri(uri: string): boolean {
  const low = (uri || "").trim().toLowerCase();
  return low.startsWith("magnet:") || /\.torrent(?:[?#].*)?$/i.test(low);
}

const B32_ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32ToHex40(b32: string): string | null {
  const upper = b32.toUpperCase();
  if (upper.length !== 32) return null;
  let bits = 0;
  let bitCount = 0;
  let out = "";
  for (let i = 0; i < 32; i++) {
    const idx = B32_ALPHA.indexOf(upper[i]);
    if (idx < 0) return null;
    bits = (bits << 5) | idx;
    bitCount += 5;
    while (bitCount >= 8) {
      bitCount -= 8;
      const byteVal = (bits >> bitCount) & 0xff;
      out += byteVal.toString(16).padStart(2, "0");
    }
  }
  return out.length === 40 ? out : null;
}

/**
 * Extract a 40-character lowercase hex BTIH info hash from either a raw hash
 * (40-char hex or 32-char base32) or a `magnet:?xt=urn:btih:...` URI.
 */
export function extractBtih(magnetOrHash: string): string | null {
  const raw = (magnetOrHash || "").trim();
  if (!raw) return null;
  if (/^[0-9a-fA-F]{40}$/.test(raw)) return raw.toLowerCase();
  if (/^[A-Za-z2-7]{32}$/.test(raw)) return base32ToHex40(raw);

  let candidate = raw;
  if (candidate.includes("%")) {
    try {
      candidate = decodeURIComponent(candidate);
    } catch {
      // Keep original if malformed percent-encoding
    }
  }
  const m = candidate.match(/urn:btih:([0-9a-fA-F]{40}|[A-Za-z2-7]{32})/i);
  if (!m || !m[1]) return null;
  const tok = m[1];
  if (tok.length === 40) return tok.toLowerCase();
  return base32ToHex40(tok);
}

/**
 * Split game download matches into separate Direct Links and Torrents lists.
 * Entries containing both magnet and direct URIs are cleanly separated by URI type.
 */
export function splitMatchesByKind(matches: GameDownloadMatch[]): {
  directMatches: GameDownloadMatch[];
  torrentMatches: GameDownloadMatch[];
} {
  const directMatches: GameDownloadMatch[] = [];
  const torrentMatches: GameDownloadMatch[] = [];

  for (const m of matches) {
    const cleanUris = (m.uris || []).filter((u) => Boolean(u && u.trim()));
    const torrentUris = cleanUris.filter(isTorrentUri);
    const directUris = cleanUris.filter((u) => !isTorrentUri(u));

    if (directUris.length > 0) {
      directMatches.push({ ...m, uris: directUris });
    }
    if (torrentUris.length > 0) {
      torrentMatches.push({ ...m, uris: torrentUris });
    }
  }

  return { directMatches, torrentMatches };
}

export function formatBytes(bytes?: number): string {
  const n = Number(bytes || 0);
  if (!n || n <= 0) return "";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let val = n;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val >= 10 ? val.toFixed(1) : val.toFixed(2)} ${units[idx]}`;
}

export function formatSpeed(bps?: number): string {
  const s = formatBytes(bps);
  return s ? `${s}/s` : "0 B/s";
}

export function getDebridProviderLabel(provider?: DebridProvider): string {
  switch (provider) {
    case "torbox":
      return "TorBox";
    case "realdebrid":
      return "Real-Debrid";
    case "alldebrid":
      return "AllDebrid";
    default:
      return "Debrid";
  }
}
