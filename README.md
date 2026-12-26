# Steam External DL (Millennium Plugin)

A Steam Millennium v3 plugin that adds a native-looking external download card on Steam Store game pages using user-supplied Hydra-format `.json` source files, featuring:

- **Built-in `aria2c (Steam Queue)`** (bundled `aria2c.exe` in GitHub Releases, zero manual setup) with a native Steam Downloads hero banner, live speed graph, Pause / Resume / Cancel / Retry (auto-deletes canceled partial files & auto-retries expired CDN tokens), per-game download folder picker, and SpaceTheme Userpanel + Vanilla Steam bottom status bar.
- **Built-in HatchZip In-Place Auto-Extraction** (bundled `hz.exe` in GitHub Releases, zero manual setup): automatically unpacks `.zip` / `.7z` / `.rar` / `.tar.*` downloads in-place right after `aria2c` hits 100%, including automatic `.zip` naming, ZIP magic-byte detection, smart 2-pass extraction when an archive contains *only* another archive (never touching archives alongside other files), live `UNPACKING` progress, and an **Open Folder** button.
- **Built-in GitHub Update Notifier & 1-Click Auto-Updater**: automatically checks [GitHub Releases](https://github.com/Syz0th-42/steam-external-dl/releases), notifies you inside Steam when a newer version is available, and updates all plugin files in one click while strictly preserving your `config.json` and `sources/`.
- **Built-in Download Scheduler** + automatic sync with the `download-timer` Millennium plugin.
- **External Download Manager support** (FDM, IDM, JDownloader 2, AB Download Manager, Motrix, qBittorrent, etc.) with automatic Windows detection.
- **Optional Cloud Debrid integration** (TorBox, Real-Debrid, AllDebrid) with live Store-page progress tracking, **TorBox instant cache checking** (`⚡ Cached` / `Uncached` badges with 45-min in-memory cache), optional **Add only if cached** guard, and full UTF-8 support for international torrent names.
- **Dual Theme support** (Auto-detects SpaceTheme vs Vanilla Steam) and **Automatic English / Turkish localization** following Steam's language.
- **Enhanced Steam Store "Recently viewed" / "Son görüntülenenler"** search dropdown with box art and live prices/discounts.

## Installation (Windows)

1. Download the latest `steam-external-dl-v*.zip` from [**GitHub Releases**](https://github.com/Syz0th-42/steam-external-dl/releases/latest).
2. Extract `steam-external-dl` into your Steam Millennium plugins folder:
   ```
   C:\Program Files (x86)\Steam\millennium\plugins\steam-external-dl
   ```
3. Restart Steam and enable **Steam External DL** in Millennium Settings.
4. Add your own Hydra-format `.json` files via **Plugin Settings -> Download Sources** (or drop them into `sources/` — they are auto-scanned on startup).
5. *(Optional)* Add a TorBox, Real-Debrid, or AllDebrid API key under **Plugin Settings -> Debrid / Torrents** to enable cloud torrent downloads and TorBox `⚡ Cached` badges.

## Building from Source

```bash
npm install
npm run typecheck
npm run build:all
```

Future updates can be installed in 1 click directly from the in-Steam update toast or **Plugin Settings -> Check Updates**.
