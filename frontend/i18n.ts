/**
 * Steam External DL - Automatic Steam Language Detection & i18n (English + Turkish)
 *
 * Automatically follows Steam's active UI/Store language without manual config:
 *   1. Steam Store global `window.g_strLanguage` ("turkish", "english", ...)
 *   2. Steam Store cookie `Steam_Language=turkish`
 *   3. SteamUI `LocalizationManager` preferred locales
 *   4. `<html lang="...">` on the active document or Steam Desktop popup (`SP Desktop_uid0`)
 *   5. SteamUI navigation text fallback (`MAĞAZA` / `KÜTÜPHANE` / `İndirmeleri Yönet`)
 */

export type SupportedLocale = "en" | "tr";

function isTurkishCode(raw: unknown): boolean {
  if (typeof raw !== "string") return false;
  const val = raw.trim().toLowerCase();
  return val === "tr" || val === "turkish" || val.startsWith("tr-") || val.startsWith("tr_");
}

function getDesktopDocument(): Document | null {
  try {
    const pm = Reflect.get(globalThis, "g_PopupManager") as
      | { GetExistingPopup?: (name: string) => { window?: Window } | undefined }
      | undefined;
    const win = pm?.GetExistingPopup?.("SP Desktop_uid0")?.window;
    if (win && !win.closed && win.document) return win.document;
  } catch {
    // Ignore popup lookup errors
  }
  return null;
}

/**
 * Detect Steam's active language ("tr" for Turkish, "en" otherwise).
 */
export function detectSteamLocale(doc?: Document | null): SupportedLocale {
  try {
    // 1. Steam Store JS global
    const gLang = Reflect.get(globalThis, "g_strLanguage");
    if (typeof gLang === "string" && gLang.trim()) {
      return isTurkishCode(gLang) ? "tr" : "en";
    }

    // 2. Steam Store language cookie (authoritative on store.steampowered.com)
    const targetDoc = doc || (typeof document !== "undefined" ? document : null);
    if (targetDoc && typeof targetDoc.cookie === "string" && targetDoc.cookie) {
      const m = targetDoc.cookie.match(/(?:^|;\s*)Steam_Language=([^;]+)/i);
      if (m && m[1]) {
        return isTurkishCode(decodeURIComponent(m[1])) ? "tr" : "en";
      }
    }

    // 3. SteamUI LocalizationManager
    const locMgr = Reflect.get(globalThis, "LocalizationManager") as
      | {
          m_rgLocalesToUse?: string[];
          GetPreferredLocales?: () => string[];
        }
      | undefined;
    const locales = locMgr?.GetPreferredLocales?.() || locMgr?.m_rgLocalesToUse;
    if (Array.isArray(locales) && locales.length > 0) {
      return isTurkishCode(locales[0]) ? "tr" : "en";
    }

    // 4. <html lang="..."> on target document or Steam Desktop window
    const desktopDoc = getDesktopDocument();
    const htmlLang =
      targetDoc?.documentElement?.lang || desktopDoc?.documentElement?.lang || "";
    if (htmlLang) {
      return isTurkishCode(htmlLang) ? "tr" : "en";
    }

    // 5. SteamUI DOM language marker probe (for SP Desktop_uid0 if <html lang> is unset)
    const probeDoc = desktopDoc || targetDoc;
    if (probeDoc?.body) {
      const sample = (probeDoc.body.textContent || "").slice(0, 1200);
      if (
        sample.includes("MAĞAZA") ||
        sample.includes("KÜTÜPHANE") ||
        sample.includes("TOPLULUK") ||
        sample.includes("İndirmeleri Yönet")
      ) {
        return "tr";
      }
    }
  } catch {
    // Fallback to English on any unexpected environment error
  }
  return "en";
}

const TRANSLATIONS = {
  en: {
    // ---- Store Purchase Card ----
    card_title: "Download {game} (External)",
    tab_direct: "Direct",
    tab_torrents: "Torrents",
    choose_link: "Choose link ({count}):",
    all_links: "All Links ({count})",
    save_to: "Save to:",
    browse: "Browse...",
    browsing: "Browsing...",
    select_download_source: "Select a download source",
    select_torrent_source: "Select a torrent source",
    checking_sources: "Checking external sources...",
    no_direct_links: "No direct links found",
    no_torrents_found: "No torrents found",
    no_external_sources: "No external sources found.",
    open_plugin_settings: "Open Plugin Settings",
    plugin_settings: "Plugin Settings",
    configure_settings: "Configure Settings",
    debrid_settings: "Debrid Settings",
    setup_debrid: "Setup Debrid (TorBox / RD / AD)",
    direct_option_one: "{count} direct option",
    direct_option_many: "{count} direct options",
    torrent_option_one: "{count} torrent option",
    torrent_option_many: "{count} torrent options",
    btn_download: "Download",
    btn_aria2_queue: "aria2c (Steam Queue)",
    btn_open_browser: "Open in Browser",
    btn_send_to_provider: "Send to {provider}",
    btn_queueing: "Queueing...",
    btn_sending: "Sending...",
    btn_sending_to: "Sending to {provider}...",
    btn_opening: "Opening...",
    tip_send_magnet_dm: "Send magnet directly to {manager} instead of {provider}",
    tip_send_dm: "Send link directly to {manager}",
    badge_torrent: "Torrent",
    badge_cached: "⚡ Cached",
    badge_uncached: "Uncached",
    lbl_only_if_cached: "Only add cached torrents on TorBox",
    hint_only_if_cached:
      "Passes add_only_if_cached=true to TorBox so uncached torrents are rejected instead of queued.",
    badge_direct_link: "Direct link",
    badge_links_count: "{count} links",
    status_label: "Status:",
    status_checking: "Checking...",
    status_ready_direct: "Ready for direct download",
    status_seeders: "{count} seeders",
    tracker_zipping: "Zipping...",
    tracker_zip_download: "Zip & Download ({count} files)",
    tracker_download_via: "Download via {target}",
    tracker_refresh_tip: "Refresh Debrid status",
    tracker_dismiss_tip: "Dismiss tracker",
    msg_queued_aria2: "Queued in aria2c — track progress in Steam's bottom bar & Downloads page.",
    msg_queued_aria2_multi: "Queued {ok}/{total} links in aria2c (Steam Queue).",
    msg_queueing_aria2: "Queueing download in aria2c (Steam Queue)...",
    msg_queueing_aria2_multi: "Queueing {count} links in aria2c (Steam Queue)...",
    msg_save_folder_set: "Save folder set to {dir}",
    msg_sending_magnet: "Sending magnet to {provider}...",
    msg_added_torrent: "Added torrent to {provider}. Tracking progress below...",
    msg_zipping_torbox: "Zipping {count} files on TorBox & requesting download link...",
    msg_requesting_debrid: "Requesting download link from {provider}...",
    msg_sent_debrid: "Sent {provider} download link to {target}.",
    msg_opening_browser: "Opening in default browser...",
    msg_checking_link: "Checking link & sending to {manager}...",
    msg_sending_links: "Sending {count} links to {manager}...",
    msg_webpage_detected: "Web page detected (HTTP {status}) — opened in default browser.",
    msg_sent_to_manager: "Download sent to {manager}.",
    msg_sent_multi_manager: "Sent {count} links to {manager}.",
    msg_no_valid_links: "Selected entry has no valid download links.",

    // ---- Steam Downloads Hero & Bottom Bar Overlay ----
    ov_downloading: "DOWNLOADING",
    ov_extracting: "UNPACKING (HATCHZIP)",
    ov_paused: "PAUSED",
    ov_completed: "COMPLETED",
    ov_error: "DOWNLOAD ERROR",
    ov_queued: "QUEUED",
    ov_network: "NETWORK",
    ov_disk: "UNPACKING",
    ov_peak: "PEAK",
    ov_time_left: "TIME LEFT",
    ov_done: "Done",
    ov_downloaded: "DOWNLOADED",
    ov_unpacked: "UNPACKED",
    ov_complete: "COMPLETE",
    ov_paused_label: "Paused",
    ov_extracting_label: "Unpacking",
    ov_completed_label: "Completed",
    ov_direct_download: "Direct Download",
    ov_pause: "Pause",
    ov_resume: "Resume",
    ov_retry: "Retry",
    ov_retry_tip: "Refresh link and resume download",
    ov_schedule: "Schedule",
    ov_schedule_tip: "Schedule download start time",
    ov_scheduled_in: "Scheduled · starts in {eta}",
    ov_schedule_pick: "Start download in:",
    ov_schedule_at: "or at",
    ov_schedule_set: "Set Timer",
    ov_schedule_clear: "Cancel Timer",
    ov_open_folder: "Open Folder",
    ov_pause_tip: "Pause download",
    ov_resume_tip: "Resume download",
    ov_cancel_tip: "Cancel download",
    ov_remove_tip: "Remove from queue",
    ov_up_next: "Up Next",
    sec_hatchzip: "Auto-Extract Archives (HatchZip)",
    hint_hatchzip:
      "Automatically unpacks .zip / .7z / .rar downloads in-place with HatchZip as soon as aria2c finishes (progressively frees disk space so you don't need 2x storage).",
    lbl_hz_enable: "Auto-extract completed downloads with HatchZip",
    hint_hz_enable:
      "Runs HatchZip silently in the background right after a download hits 100% and tracks unpacking progress in Steam's Downloads page.",
    lbl_hz_keep: "Keep original archive (--keep-archive)",
    hint_hz_keep:
      "Off by default so HatchZip shrinks and removes the archive in-place while unpacking (saves disk space).",
    lbl_hz_path: "HatchZip Executable (hz.exe / hatchzip.exe)",
    btn_save_hz: "Save HatchZip Settings",
    badge_hz_found: "● HatchZip Ready",
    badge_hz_missing: "● Not Found",

    // ---- Recently Viewed Search Enhancer ----
    rv_free: "Free",
    rv_coming_soon: "Coming Soon",
    rv_coming_date: "Coming {date}",
    rv_loading: "Loading...",

    // ---- Settings Panel (SourcesView) ----
    settings_title: "Steam External DL — Plugin Settings",
    settings_subtitle:
      "Manage Hydra JSON sources, choose your download manager (aria2c, FDM, IDM, JDownloader, etc.), and customize card styling.",
    btn_close: "Close",
    tab_sources: "Download Sources",
    tab_manager: "Download Manager",
    tab_debrid: "Debrid / Torrents",
    tab_appearance: "Appearance",
    badge_ready: "Ready",
    badge_setup: "Setup",
    badge_on: "On",
    badge_active: "Active",
    badge_local: "Local",
    badge_remote: "Remote",
    sec_add_sources: "Add Hydra JSON Download Sources",
    btn_browse_json: "Browse .json File(s)...",
    btn_selecting: "Selecting...",
    btn_open_sources_dir: "Open sources/ Folder",
    btn_rescan_folder: "Rescan Local Folder",
    btn_scanning: "Scanning...",
    ph_add_source: "Paste a .json file path, a folder of .json files, or a remote https://... URL",
    btn_add_source: "Add URL / Path",
    btn_adding: "Adding...",
    hint_drop_folder: "Local drop folder:",
    sec_registered_sources: "Registered Sources ({count})",
    btn_refresh_all: "Refresh All",
    btn_refreshing: "Refreshing...",
    ph_filter_sources: "Filter registered sources by name or path...",
    empty_loading_sources: "Loading configured sources...",
    empty_no_sources:
      "No download sources added yet. Click Browse .json File(s)... above to pick Hydra JSON files from your PC, paste a remote source URL, or drop files into sources/ and click Rescan Local Folder.",
    empty_no_filter_match: "No sources match \"{query}\".",
    meta_entries: "{count} entries",
    meta_updated: "Updated: {time}",
    meta_never: "Never",
    sec_open_mode: "How Links Open When Clicking Download",
    hint_open_mode:
      "Use Download Manager (FDM, IDM, etc.) or aria2c (Steam Queue) for direct downloads tracked right inside Steam's bottom bar and Downloads page, or Default Browser for web landing pages.",
    opt_download_manager: "Download Manager",
    opt_aria2_queue: "aria2c (Steam Queue)",
    opt_default_browser: "Default Browser",
    sec_download_location: "Download Location (aria2c / Steam Queue)",
    hint_download_location:
      "Choose the folder where aria2c (Steam Queue) saves downloaded files (you can also switch drives per-game directly on the Steam Store card).",
    btn_save: "Save",
    btn_saving: "Saving...",
    sec_search_dm: "Search PC for Download Managers",
    badge_dm_active: "● Active: {name}",
    badge_dm_missing: "● Not Configured",
    hint_search_dm:
      "Automatically scans Windows install folders, Registry, and PATH for FDM, Internet Download Manager (IDM), JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent, and aria2c.",
    btn_search_dm: "Search for Download Managers",
    btn_searching_pc: "Searching PC...",
    btn_browse_exe: "Browse for .exe...",
    empty_no_dm:
      "No known download managers were automatically found on this PC. Click Browse for .exe... above to select any custom download manager executable.",
    btn_selected: "Selected",
    btn_use_this: "Use This",
    sec_active_dm_cfg: "Active Download Manager Configuration",
    lbl_display_name: "Display Name",
    lbl_exe_path: "Executable Path (.exe)",
    lbl_launch_args: "Launch Arguments (use {url} as placeholder)",
    btn_save_dm: "Save Download Manager",
    sec_debrid: "Cloud Debrid Service (for Torrents & Magnets)",
    badge_local_torrent: "Local Torrent Mode",
    hint_debrid:
      "Connect your own TorBox, Real-Debrid, or AllDebrid API key to cache/download magnets in the cloud, track live progress directly on the Steam Store page, and automatically send the finished direct link to your Download Manager.",
    lbl_debrid_provider: "Debrid Provider",
    opt_none_local: "None (Local)",
    lbl_api_key: "API Key ({provider})",
    ph_api_key: "Paste your API key here...",
    btn_show: "Show",
    btn_hide: "Hide",
    lbl_auto_send: "Auto-send to Download Manager when ready",
    hint_auto_send:
      "Automatically starts downloading the finished Debrid CDN link as soon as cloud progress reaches 100%.",
    btn_save_debrid: "Save Debrid Settings",
    btn_test_connection: "Test Connection",
    btn_testing: "Testing...",
    sec_card_theme: "Steam Store Card Theme",
    hint_auto_detected: "Auto-detected: {theme}",
    opt_theme_auto: "Auto",
    opt_theme_vanilla: "Vanilla Steam",
    opt_theme_space: "SpaceTheme",
    preview_title: "Download Example Game (External)",
    preview_vanilla_desc: "Vanilla Steam — Classic blue-slate gradient",
    preview_space_desc: "SpaceTheme — Matte dark charcoal & rounded controls",
    banner_open_mode_saved: "Primary button action set to \"{label}\".",
    banner_theme_saved: "Card theme set to \"{theme}\".",
    banner_dl_dir_saved: "Download folder set to {dir}",
    banner_removed_source: "Removed source \"{name}\".",
    upd_available_title: "Update Available: v{version}",
    upd_available_sub: "Current v{current} -> v{latest} on GitHub",
    upd_up_to_date: "Up to date (v{version})",
    upd_btn_check: "Check Updates",
    upd_btn_checking: "Checking...",
    upd_btn_update: "Update Now",
    upd_btn_updating: "Updating...",
    upd_btn_github: "GitHub",
    upd_btn_dismiss: "Dismiss",
    upd_done_restart: "Updated to v{version}! Restart Steam or reload plugins to apply.",
    upd_badge_pill: "↑ Update v{version}",
  },

  tr: {
    // ---- Store Purchase Card ----
    card_title: "{game} İndir (Harici)",
    tab_direct: "Doğrudan",
    tab_torrents: "Torrentler",
    choose_link: "Bağlantı seç ({count}):",
    all_links: "Tüm Bağlantılar ({count})",
    save_to: "Kaydet:",
    browse: "Gözat...",
    browsing: "Seçiliyor...",
    select_download_source: "İndirme kaynağı seçin",
    select_torrent_source: "Torrent kaynağı seçin",
    checking_sources: "Harici kaynaklar kontrol ediliyor...",
    no_direct_links: "Doğrudan bağlantı bulunamadı",
    no_torrents_found: "Torrent bulunamadı",
    no_external_sources: "Harici kaynak bulunamadı.",
    open_plugin_settings: "Eklenti Ayarlarını Aç",
    plugin_settings: "Eklenti Ayarları",
    configure_settings: "Ayarları Yapılandır",
    debrid_settings: "Debrid Ayarları",
    setup_debrid: "Debrid Kur (TorBox / RD / AD)",
    direct_option_one: "{count} doğrudan kaynak",
    direct_option_many: "{count} doğrudan kaynak",
    torrent_option_one: "{count} torrent kaynağı",
    torrent_option_many: "{count} torrent kaynağı",
    btn_download: "İndir",
    btn_aria2_queue: "aria2c (Steam Kuyruğu)",
    btn_open_browser: "Tarayıcıda Aç",
    btn_send_to_provider: "{provider} ile İndir",
    btn_queueing: "Ekleniyor...",
    btn_sending: "Gönderiliyor...",
    btn_sending_to: "{provider} servisine gönderiliyor...",
    btn_opening: "Açılıyor...",
    tip_send_magnet_dm: "Magnet bağlantısını {provider} yerine doğrudan {manager} uygulamasına gönder",
    tip_send_dm: "Bağlantıyı doğrudan {manager} uygulamasına gönder",
    badge_torrent: "Torrent",
    badge_cached: "⚡ Önbellekte",
    badge_uncached: "Önbelleksiz",
    lbl_only_if_cached: "TorBox'ta yalnızca önbellekteki torrentleri ekle",
    hint_only_if_cached:
      "TorBox'a add_only_if_cached=true gönderir; böylece önbellekte olmayan torrentler yanlışlıkla kuyruğa eklenmez.",
    badge_direct_link: "Doğrudan bağlantı",
    badge_links_count: "{count} bağlantı",
    status_label: "Durum:",
    status_checking: "Kontrol ediliyor...",
    status_ready_direct: "Doğrudan indirmeye hazır",
    status_seeders: "{count} kaynak",
    tracker_zipping: "Sıkıştırılıyor...",
    tracker_zip_download: "Sıkıştır ve İndir ({count} dosya)",
    tracker_download_via: "{target} ile İndir",
    tracker_refresh_tip: "Debrid durumunu yenile",
    tracker_dismiss_tip: "Takibi kapat",
    msg_queued_aria2: "aria2c kuyruğuna eklendi — ilerlemeyi Steam alt çubuğundan ve İndirmeler sayfasından takip edebilirsiniz.",
    msg_queued_aria2_multi: "{ok}/{total} bağlantı aria2c (Steam Kuyruğu) içine eklendi.",
    msg_queueing_aria2: "aria2c (Steam Kuyruğu) içine ekleniyor...",
    msg_queueing_aria2_multi: "{count} bağlantı aria2c kuyruğuna ekleniyor...",
    msg_save_folder_set: "İndirme klasörü ayarlandı: {dir}",
    msg_sending_magnet: "Magnet {provider} servisine gönderiliyor...",
    msg_added_torrent: "Torrent {provider} servisine eklendi. İlerleme aşağıda takip ediliyor...",
    msg_zipping_torbox: "TorBox üzerinde {count} dosya sıkıştırılıyor ve indirme bağlantısı alınıyor...",
    msg_requesting_debrid: "{provider} üzerinden indirme bağlantısı isteniyor...",
    msg_sent_debrid: "{provider} indirme bağlantısı {target} hedefine gönderildi.",
    msg_opening_browser: "Varsayılan tarayıcıda açılıyor...",
    msg_checking_link: "Bağlantı kontrol ediliyor ve {manager} uygulamasına gönderiliyor...",
    msg_sending_links: "{count} bağlantı {manager} uygulamasına gönderiliyor...",
    msg_webpage_detected: "Web sayfası algılandı (HTTP {status}) — varsayılan tarayıcıda açıldı.",
    msg_sent_to_manager: "İndirme {manager} uygulamasına gönderildi.",
    msg_sent_multi_manager: "{count} bağlantı {manager} uygulamasına gönderildi.",
    msg_no_valid_links: "Seçilen öğede geçerli indirme bağlantısı yok.",

    // ---- Steam Downloads Hero & Bottom Bar Overlay ----
    ov_downloading: "İNDİRİLİYOR",
    ov_extracting: "AYIKLANIYOR (HATCHZIP)",
    ov_paused: "DURAKLATILDI",
    ov_completed: "TAMAMLANDI",
    ov_error: "İNDİRME HATASI",
    ov_queued: "KUYRUKTA",
    ov_network: "AĞ",
    ov_disk: "AYIKLAMA",
    ov_peak: "EN YÜKSEK",
    ov_time_left: "KALAN SÜRE",
    ov_done: "Bitti",
    ov_downloaded: "İNDİRİLDİ",
    ov_unpacked: "AYIKLANDI",
    ov_complete: "TAMAMLANDI",
    ov_paused_label: "Duraklatıldı",
    ov_extracting_label: "Ayıklanıyor",
    ov_completed_label: "Tamamlandı",
    ov_direct_download: "Doğrudan İndirme",
    ov_pause: "Duraklat",
    ov_resume: "Devam Et",
    ov_retry: "Tekrar Dene",
    ov_retry_tip: "Bağlantıyı yenile ve kaldığı yerden devam et",
    ov_schedule: "Zamanla",
    ov_schedule_tip: "İndirme başlangıç zamanını ayarla",
    ov_scheduled_in: "Zamanlandı · {eta} sonra başlayacak",
    ov_schedule_pick: "İndirmeyi başlat:",
    ov_schedule_at: "veya saat",
    ov_schedule_set: "Ayarla",
    ov_schedule_clear: "Zamanlayıcıyı İptal Et",
    ov_open_folder: "Klasörü Aç",
    ov_pause_tip: "İndirmeyi duraklat",
    ov_resume_tip: "İndirmeye devam et",
    ov_cancel_tip: "İndirmeyi iptal et",
    ov_remove_tip: "Kuyruktan kaldır",
    ov_up_next: "Sıradaki",
    sec_hatchzip: "Arşivleri Otomatik Ayıkla (HatchZip)",
    hint_hatchzip:
      "aria2c indirmesi bittiği anda .zip / .7z / .rar dosyalarını HatchZip ile yerinde otomatik ayıklar (arşivi kademeli silerek 2 kat disk alanı gerektirmez).",
    lbl_hz_enable: "Tamamlanan indirmeleri HatchZip ile otomatik ayıkla",
    hint_hz_enable:
      "İndirme %100'e ulaştığında HatchZip'i arka planda sessizce başlatır ve ayıklama ilerlemesini Steam İndirmeler sayfasında gösterir.",
    lbl_hz_keep: "Orijinal arşivi koru (--keep-archive)",
    hint_hz_keep:
      "Varsayılan olarak kapalıdır; böylece HatchZip ayıklarken arşivi yerinde küçültüp silerek disk alanından tasarruf eder.",
    lbl_hz_path: "HatchZip Uygulaması (hz.exe / hatchzip.exe)",
    btn_save_hz: "HatchZip Ayarlarını Kaydet",
    badge_hz_found: "● HatchZip Hazır",
    badge_hz_missing: "● Bulunamadı",

    // ---- Recently Viewed Search Enhancer ----
    rv_free: "Ücretsiz",
    rv_coming_soon: "Çok Yakında",
    rv_coming_date: "Çıkış: {date}",
    rv_loading: "Yükleniyor...",

    // ---- Settings Panel (SourcesView) ----
    settings_title: "Steam External DL — Eklenti Ayarları",
    settings_subtitle:
      "Hydra JSON kaynaklarını yönetin, indirme yöneticinizi (aria2c, FDM, IDM, JDownloader vb.) seçin ve kart görünümünü özelleştirin.",
    btn_close: "Kapat",
    tab_sources: "İndirme Kaynakları",
    tab_manager: "İndirme Yöneticisi",
    tab_debrid: "Debrid / Torrentler",
    tab_appearance: "Görünüm",
    badge_ready: "Hazır",
    badge_setup: "Kurulum",
    badge_on: "Açık",
    badge_active: "Aktif",
    badge_local: "Yerel",
    badge_remote: "Uzak",
    sec_add_sources: "Hydra JSON İndirme Kaynağı Ekle",
    btn_browse_json: ".json Dosyası Seç...",
    btn_selecting: "Seçiliyor...",
    btn_open_sources_dir: "sources/ Klasörünü Aç",
    btn_rescan_folder: "Yerel Klasörü Tara",
    btn_scanning: "Taranıyor...",
    ph_add_source: "Yerel .json dosya yolu, klasör yolu veya uzak https://... bağlantısı yapıştırın",
    btn_add_source: "URL / Yol Ekle",
    btn_adding: "Ekleniyor...",
    hint_drop_folder: "Yerel kaynak klasörü:",
    sec_registered_sources: "Kayıtlı Kaynaklar ({count})",
    btn_refresh_all: "Tümünü Yenile",
    btn_refreshing: "Yenileniyor...",
    ph_filter_sources: "Kayıtlı kaynakları ada veya yola göre filtrele...",
    empty_loading_sources: "Yapılandırılmış kaynaklar yükleniyor...",
    empty_no_sources:
      "Henüz indirme kaynağı eklenmedi. Bilgisayarınızdan Hydra JSON dosyaları seçmek için yukarıdaki .json Dosyası Seç... düğmesine tıklayın, uzak URL yapıştırın veya sources/ klasörüne bırakıp Yerel Klasörü Tara deyin.",
    empty_no_filter_match: "\"{query}\" ile eşleşen kaynak yok.",
    meta_entries: "{count} kayıt",
    meta_updated: "Güncellendi: {time}",
    meta_never: "Hiç",
    sec_open_mode: "İndir'e Tıklandığında Bağlantı Nasıl Açılsın",
    hint_open_mode:
      "Steam içinde canlı takip edilen indirmeler için aria2c (Steam Kuyruğu), harici uygulamalar için İndirme Yöneticisi (FDM, IDM vb.) veya web sayfaları için Varsayılan Tarayıcı seçin.",
    opt_download_manager: "İndirme Yöneticisi",
    opt_aria2_queue: "aria2c (Steam Kuyruğu)",
    opt_default_browser: "Varsayılan Tarayıcı",
    sec_download_location: "İndirme Konumu (aria2c / Steam Kuyruğu)",
    hint_download_location:
      "aria2c (Steam Kuyruğu) indirmelerinin kaydedileceği klasörü seçin (oyun bazında Steam Mağaza kartından da değiştirebilirsiniz).",
    btn_save: "Kaydet",
    btn_saving: "Kaydediliyor...",
    sec_search_dm: "Bilgisayarda İndirme Yöneticisi Ara",
    badge_dm_active: "● Aktif: {name}",
    badge_dm_missing: "● Yapılandırılmadı",
    hint_search_dm:
      "Windows kurulum klasörlerini, Kayıt Defteri'ni ve PATH'i FDM, IDM, JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent ve aria2c için otomatik tarar.",
    btn_search_dm: "İndirme Yöneticilerini Ara",
    btn_searching_pc: "PC Taranıyor...",
    btn_browse_exe: ".exe Seç...",
    empty_no_dm:
      "Bilgisayarda bilinen bir indirme yöneticisi otomatik bulunamadı. Özel bir uygulama seçmek için yukarıdaki .exe Seç... düğmesini kullanın.",
    btn_selected: "Seçili",
    btn_use_this: "Bunu Kullan",
    sec_active_dm_cfg: "Aktif İndirme Yöneticisi Yapılandırması",
    lbl_display_name: "Görünen Ad",
    lbl_exe_path: "Uygulama Yolu (.exe)",
    lbl_launch_args: "Başlatma Argümanları (yer tutucu olarak {url} kullanın)",
    btn_save_dm: "İndirme Yöneticisini Kaydet",
    sec_debrid: "Bulut Debrid Servisi (Torrent ve Magnetler İçin)",
    badge_local_torrent: "Yerel Torrent Modu",
    hint_debrid:
      "Magnet bağlantılarını bulutta önbelleğe almak/indirmek, ilerlemeyi doğrudan Steam Mağaza sayfasında takip etmek ve bitince otomatik indirmek için kendi TorBox, Real-Debrid veya AllDebrid API anahtarınızı bağlayın.",
    lbl_debrid_provider: "Debrid Sağlayıcı",
    opt_none_local: "Yok (Yerel)",
    lbl_api_key: "API Anahtarı ({provider})",
    ph_api_key: "API anahtarınızı buraya yapıştırın...",
    btn_show: "Göster",
    btn_hide: "Gizle",
    lbl_auto_send: "Hazır olduğunda otomatik indir",
    hint_auto_send:
      "Bulut ilerlemesi %100'e ulaştığında tamamlanan Debrid CDN bağlantısını otomatik olarak indirmeye başlar.",
    btn_save_debrid: "Debrid Ayarlarını Kaydet",
    btn_test_connection: "Bağlantıyı Test Et",
    btn_testing: "Test Ediliyor...",
    sec_card_theme: "Steam Mağaza Kart Teması",
    hint_auto_detected: "Otomatik algılanan: {theme}",
    opt_theme_auto: "Otomatik",
    opt_theme_vanilla: "Vanilla Steam",
    opt_theme_space: "SpaceTheme",
    preview_title: "Örnek Oyun İndir (Harici)",
    preview_vanilla_desc: "Vanilla Steam — Klasik mavi-gri gradyan",
    preview_space_desc: "SpaceTheme — Mat koyu kömür ve yuvarlatılmış kontroller",
    banner_open_mode_saved: "Birincil indirme yöntemi \"{label}\" olarak ayarlandı.",
    banner_theme_saved: "Kart teması \"{theme}\" olarak ayarlandı.",
    banner_dl_dir_saved: "İndirme klasörü ayarlandı: {dir}",
    banner_removed_source: "\"{name}\" kaynağı kaldırıldı.",
    upd_available_title: "Güncelleme Mevcut: v{version}",
    upd_available_sub: "Mevcut v{current} -> GitHub'da v{latest}",
    upd_up_to_date: "Güncel (v{version})",
    upd_btn_check: "Güncellemeleri Denetle",
    upd_btn_checking: "Denetleniyor...",
    upd_btn_update: "Şimdi Güncelle",
    upd_btn_updating: "Güncelleniyor...",
    upd_btn_github: "GitHub",
    upd_btn_dismiss: "Kapat",
    upd_done_restart: "v{version} sürümüne güncellendi! Uygulamak için Steam'i yeniden başlatın.",
    upd_badge_pill: "↑ Güncelle v{version}",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.en;

export function t(
  key: TranslationKey,
  vars?: Record<string, string | number>,
  doc?: Document | null
): string {
  const locale = detectSteamLocale(doc);
  let text: string = TRANSLATIONS[locale][key] ?? TRANSLATIONS.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
  }
  return text;
}
