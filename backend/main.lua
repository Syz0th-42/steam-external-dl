-- Steam External DL - Millennium v3 Lua Backend
-- Provides Hydra-format JSON source management, automatic local sources/ scanning,
-- fuzzy game title matching, Windows download manager discovery (FDM, IDM,
-- JDownloader 2, AB Download Manager, Motrix, NeatDM, XDM, EagleGet, qBittorrent,
-- aria2c), native Windows file pickers, and direct download handoff.

-- Disable LuaJIT JIT trace compiler to prevent 0xC0000005 access violations in
-- millennium.luavm64.exe during heavy JSON/FFI/network operations (interpreter mode
-- remains fast and completely stable).
pcall(function()
    if jit then
        jit.off()
        jit.flush()
    end
end)

local millennium = require("millennium")
local fs = require("fs")
local raw_json = require("json")
local logger = require("logger")
local utils = require("utils")

local function has_non_ascii(str)
    if type(str) ~= "string" then return false end
    for i = 1, #str do
        if str:byte(i) >= 128 then
            return true
        end
    end
    return false
end

local sanitize_utf8 -- forward declaration (defined below)
local json = {
    decode = raw_json.decode,
    encode = function(val)
        local encoded = raw_json.encode(val)
        if type(encoded) == "string" and has_non_ascii(encoded) and type(sanitize_utf8) == "function" then
            return sanitize_utf8(encoded)
        end
        return encoded
    end,
}

-- Silent Win32 FFI bindings (LuaJIT) so background PowerShell/process calls NEVER flash a terminal window
local win32_ffi = nil
local win32_shell32 = nil
local ok_ffi, ffi = pcall(require, "ffi")
if ok_ffi and ffi then
    local ok_cdef = pcall(function()
        ffi.cdef([[
            typedef struct {
                uint32_t nLength;
                void*    lpSecurityDescriptor;
                int32_t  bInheritHandle;
            } SEDL_SECURITY_ATTRIBUTES;

            typedef struct {
                uint32_t    cb;
                const char* lpReserved;
                const char* lpDesktop;
                const char* lpTitle;
                uint32_t    dwX;
                uint32_t    dwY;
                uint32_t    dwXSize;
                uint32_t    dwYSize;
                uint32_t    dwXCountChars;
                uint32_t    dwYCountChars;
                uint32_t    dwFillAttribute;
                uint32_t    dwFlags;
                uint16_t    wShowWindow;
                uint16_t    cbReserved2;
                void*       lpReserved2;
                void*       hStdInput;
                void*       hStdOutput;
                void*       hStdError;
            } SEDL_STARTUPINFOA;

            typedef struct {
                void*    hProcess;
                void*    hThread;
                uint32_t dwProcessId;
                uint32_t dwThreadId;
            } SEDL_PROCESS_INFORMATION;

            int32_t CreatePipe(
                void** hReadPipe,
                void** hWritePipe,
                SEDL_SECURITY_ATTRIBUTES* lpPipeAttributes,
                uint32_t nSize
            );
            int32_t SetHandleInformation(void* hObject, uint32_t dwMask, uint32_t dwFlags);
            int32_t CreateProcessA(
                const char* lpApplicationName,
                char* lpCommandLine,
                void* lpProcessAttributes,
                void* lpThreadAttributes,
                int32_t bInheritHandles,
                uint32_t dwCreationFlags,
                void* lpEnvironment,
                const char* lpCurrentDirectory,
                SEDL_STARTUPINFOA* lpStartupInfo,
                SEDL_PROCESS_INFORMATION* lpProcessInformation
            );
            int32_t ReadFile(
                void* hFile,
                void* lpBuffer,
                uint32_t nNumberOfBytesToRead,
                uint32_t* lpNumberOfBytesRead,
                void* lpOverlapped
            );
            uint32_t WaitForSingleObject(void* hHandle, uint32_t dwMilliseconds);
            int32_t GetExitCodeProcess(void* hProcess, uint32_t* lpExitCode);
            void Sleep(uint32_t dwMilliseconds);
            int32_t CloseHandle(void* hObject);
            int32_t MultiByteToWideChar(
                uint32_t CodePage,
                uint32_t dwFlags,
                const char* lpMultiByteStr,
                int32_t cbMultiByte,
                uint16_t* lpWideCharStr,
                int32_t cchWideChar
            );
            int32_t WideCharToMultiByte(
                uint32_t CodePage,
                uint32_t dwFlags,
                const uint16_t* lpWideCharStr,
                int32_t cchWideChar,
                char* lpMultiByteStr,
                int32_t cbMultiByte,
                const char* lpDefaultChar,
                int32_t* lpUsedDefaultChar
            );

            void* ShellExecuteA(
                void* hwnd,
                const char* lpOperation,
                const char* lpFile,
                const char* lpParameters,
                const char* lpDirectory,
                int32_t nShowCmd
            );
        ]])
    end)
    if ok_cdef then
        win32_ffi = ffi
        local ok_s32, s32 = pcall(ffi.load, "shell32")
        if ok_s32 then
            win32_shell32 = s32
        end
    end
end

-- ---------------------------------------------------------------------------
-- Paths & Constants
-- ---------------------------------------------------------------------------

local PLUGIN_NAME = "steam-external-dl"
local GITHUB_REPO = "Syz0th-42/steam-external-dl"
local GITHUB_RELEASES_API = "https://api.github.com/repos/" .. GITHUB_REPO .. "/releases/latest"
local GITHUB_REPO_URL = "https://github.com/" .. GITHUB_REPO
local UPDATE_CHECK_TTL_SECONDS = 30 * 60 -- 30 minutes
local CONFIG_FILENAME = "config.json"
local LOG_FILENAME = "steam-external-dl.log"
local SOURCES_FOLDERNAME = "sources"

local VALID_THEMES = { auto = true, vanilla = true, spacetheme = true }
local VALID_OPEN_MODES = { manager = true, aria2 = true, steam_browser = true, external_browser = true }
local VALID_DEBRID_PROVIDERS = { none = true, torbox = true, realdebrid = true, alldebrid = true }
local ALLOWED_SCHEMES = { "http://", "https://", "ftp://", "magnet:", "ed2k:" }

local KNOWN_MANAGERS = {
    {
        id = "fdm",
        name = "Free Download Manager (FDM)",
        exe_names = { "fdm.exe" },
        args_template = "{url}",
        paths = {
            [[C:\Program Files\Softdeluxe\Free Download Manager\fdm.exe]],
            [[C:\Program Files (x86)\Softdeluxe\Free Download Manager\fdm.exe]],
            [[%LOCALAPPDATA%\Softdeluxe\Free Download Manager\fdm.exe]],
        },
        uninstall_keywords = { "free download manager" },
    },
    {
        id = "idm",
        name = "Internet Download Manager (IDM)",
        exe_names = { "IDMan.exe" },
        args_template = "/d {url} /n",
        paths = {
            [[C:\Program Files (x86)\Internet Download Manager\IDMan.exe]],
            [[C:\Program Files\Internet Download Manager\IDMan.exe]],
            [[%LOCALAPPDATA%\Internet Download Manager\IDMan.exe]],
        },
        uninstall_keywords = { "internet download manager" },
    },
    {
        id = "jdownloader",
        name = "JDownloader 2",
        exe_names = { "JDownloader2.exe" },
        args_template = "{url}",
        paths = {
            [[%LOCALAPPDATA%\JDownloader 2.0\JDownloader2.exe]],
            [[%LOCALAPPDATA%\JDownloader 2\JDownloader2.exe]],
            [[C:\Program Files\JDownloader\JDownloader2.exe]],
            [[C:\Program Files (x86)\JDownloader\JDownloader2.exe]],
            [[C:\JDownloader\JDownloader2.exe]],
        },
        uninstall_keywords = { "jdownloader" },
    },
    {
        id = "abdm",
        name = "AB Download Manager",
        exe_names = { "ABDownloadManager.exe" },
        args_template = "{url}",
        paths = {
            [[%LOCALAPPDATA%\ABDownloadManager\ABDownloadManager.exe]],
            [[C:\Program Files\ABDownloadManager\ABDownloadManager.exe]],
            [[C:\Program Files (x86)\ABDownloadManager\ABDownloadManager.exe]],
        },
        uninstall_keywords = { "ab download manager" },
    },
    {
        id = "motrix",
        name = "Motrix",
        exe_names = { "Motrix.exe" },
        args_template = "{url}",
        paths = {
            [[%LOCALAPPDATA%\Programs\Motrix\Motrix.exe]],
            [[C:\Program Files\Motrix\Motrix.exe]],
            [[C:\Program Files (x86)\Motrix\Motrix.exe]],
        },
        uninstall_keywords = { "motrix" },
    },
    {
        id = "neatdm",
        name = "Neat Download Manager",
        exe_names = { "NeatDM.exe" },
        args_template = "{url}",
        paths = {
            [[C:\Program Files (x86)\Neat Download Manager\NeatDM.exe]],
            [[C:\Program Files\Neat Download Manager\NeatDM.exe]],
        },
        uninstall_keywords = { "neat download manager" },
    },
    {
        id = "xdm",
        name = "Xtreme Download Manager (XDM)",
        exe_names = { "xdm-app.exe", "XDM.exe" },
        args_template = "{url}",
        paths = {
            [[C:\Program Files (x86)\XDM\xdm-app.exe]],
            [[C:\Program Files\XDM\xdm-app.exe]],
            [[%LOCALAPPDATA%\Programs\XDM\xdm-app.exe]],
        },
        uninstall_keywords = { "xtreme download manager" },
    },
    {
        id = "eagleget",
        name = "EagleGet",
        exe_names = { "EagleGet.exe" },
        args_template = "{url}",
        paths = {
            [[C:\Program Files (x86)\EagleGet\EagleGet.exe]],
            [[C:\Program Files\EagleGet\EagleGet.exe]],
        },
        uninstall_keywords = { "eagleget" },
    },
    {
        id = "qbittorrent",
        name = "qBittorrent",
        exe_names = { "qbittorrent.exe" },
        args_template = "{url}",
        paths = {
            [[C:\Program Files\qBittorrent\qbittorrent.exe]],
            [[C:\Program Files (x86)\qBittorrent\qbittorrent.exe]],
            [[%LOCALAPPDATA%\Programs\qBittorrent\qbittorrent.exe]],
        },
        uninstall_keywords = { "qbittorrent" },
    },
    {
        id = "aria2c",
        name = "aria2 (aria2c)",
        exe_names = { "aria2c.exe" },
        args_template = "{url}",
        paths = {
            [[C:\Program Files\aria2\aria2c.exe]],
            [[%USERPROFILE%\scoop\shims\aria2c.exe]],
        },
        uninstall_keywords = {},
    },
}

local ROMAN_MAP = {
    ii = "2",
    iii = "3",
    iv = "4",
    vi = "6",
    vii = "7",
    viii = "8",
    ix = "9",
    xi = "11",
    xii = "12",
    xiii = "13",
    xiv = "14",
    xv = "15",
    xvi = "16",
}

local EDITION_PHRASES = {
    "game of the year edition",
    "game of the year",
    "goty edition",
    "goty",
    "definitive edition",
    "definitive",
    "ultimate edition",
    "ultimate",
    "complete edition",
    "complete",
    "collectors edition",
    "collector s edition",
    "digital deluxe edition",
    "digital deluxe",
    "deluxe edition",
    "deluxe",
    "special edition",
    "standard edition",
    "anniversary edition",
    "enhanced edition",
    "gold edition",
    "silver edition",
    "platinum edition",
    "directors cut",
    "director s cut",
    "remastered",
    "remake",
    "hd collection",
    "extended cut",
    "expanded edition",
    "royale edition",
    "day one edition",
    "preorder edition",
    "pre order edition",
    "pc edition",
    "steam edition",
    "full unlocked",
    "portable",
    "repack",
    "incl all dlcs",
    "incl all dlc",
    "incl dlcs",
    "incl dlc",
    "with all dlcs",
    "with all dlc",
    "all dlcs",
    "all dlc",
}

-- In-memory state
local state = {
    initialized = false,
    config = {
        sources = {},
        theme = "auto",
        open_mode = "aria2",
        aria2_path = "aria2c.exe",
        download_dir = "",
        download_dirs = {},
        fdm_path = "",
        download_manager = {
            id = "fdm",
            name = "Free Download Manager (FDM)",
            exe_path = "",
            args_template = "{url}",
        },
        debrid = {
            provider = "none",
            api_key = "",
            auto_download = true,
            add_only_if_cached = false,
        },
        hatchzip = {
            enabled = true,
            exe_path = "hz.exe",
            keep_archive = false,
        },
        active_debrid_jobs = {},
        aria2_meta = {},
    },
    -- source_id -> { name, entries = { { title, norm_title, uris, fileSize, uploadDate } }, error }
    cache = {},
    -- dl_id -> { dl_id, name, file_path, url, total_bytes, downloaded_bytes, progress, speed_bps, status, started_at, updated_at, _last_bytes, _last_ts }
    fdm_downloads = {},
    fdm_session_start = os.time(),
    fdm_last_db_sync = 0,
    aria2_spawned_by_plugin = false,
    aria2_rpc_seq = 0,
}

-- ---------------------------------------------------------------------------
-- Path, Logging & Utility Helpers
-- ---------------------------------------------------------------------------

local function utc_now_iso()
    return os.date("!%Y-%m-%dT%H:%M:%SZ")
end

local function trim(s)
    if s == nil then return "" end
    return (tostring(s):gsub("^%s+", ""):gsub("%s+$", ""))
end

local function strip_quotes(s)
    local t = trim(s)
    if (#t >= 2) and ((t:sub(1, 1) == '"' and t:sub(-1) == '"') or (t:sub(1, 1) == "'" and t:sub(-1) == "'")) then
        return t:sub(2, -2)
    end
    return t
end

local function get_plugin_dir()
    local ok, backend_path = pcall(utils.get_backend_path)
    if ok and backend_path and backend_path ~= "" then
        local dir = fs.parent_path(backend_path)
        if dir and dir ~= "" then
            return dir
        end
    end
    return "."
end

local function get_config_path()
    return fs.join(get_plugin_dir(), CONFIG_FILENAME)
end

local function get_sources_dir()
    return fs.join(get_plugin_dir(), SOURCES_FOLDERNAME)
end

local function get_log_path()
    return fs.join(get_plugin_dir(), LOG_FILENAME)
end

local function append_log(level, message)
    local msg = tostring(message)
    if level == "ERROR" then
        pcall(function() logger:error(msg) end)
    elseif level == "WARN" then
        pcall(function() logger:warn(msg) end)
    else
        pcall(function() logger:info(msg) end)
    end

    local line = string.format("%s [%s] [%s] %s\n", utc_now_iso(), level, PLUGIN_NAME, msg)
    local fh = io.open(get_log_path(), "a")
    if fh then
        fh:write(line)
        fh:flush()
        fh:close()
    end
end

local function is_valid_utf8(str)
    if type(str) ~= "string" or str == "" then return true end
    local i = 1
    local len = #str
    while i <= len do
        local b1 = str:byte(i)
        if b1 < 0x80 then
            i = i + 1
        elseif b1 >= 0xC2 and b1 <= 0xDF and i + 1 <= len then
            local b2 = str:byte(i + 1)
            if b2 < 0x80 or b2 > 0xBF then return false end
            i = i + 2
        elseif b1 >= 0xE0 and b1 <= 0xEF and i + 2 <= len then
            local b2, b3 = str:byte(i + 1), str:byte(i + 2)
            if b2 < 0x80 or b2 > 0xBF or b3 < 0x80 or b3 > 0xBF then return false end
            i = i + 3
        elseif b1 >= 0xF0 and b1 <= 0xF4 and i + 3 <= len then
            local b2, b3, b4 = str:byte(i + 1), str:byte(i + 2), str:byte(i + 3)
            if b2 < 0x80 or b2 > 0xBF or b3 < 0x80 or b3 > 0xBF or b4 < 0x80 or b4 > 0xBF then return false end
            i = i + 4
        else
            return false
        end
    end
    return true
end

local function ansi_to_utf8(str)
    if type(str) ~= "string" or str == "" then return "" end
    if not str:find("[\128-\255]") or is_valid_utf8(str) then
        return str
    end
    if win32_ffi then
        local ok_conv, converted = pcall(function()
            local C = win32_ffi.C
            local wlen = C.MultiByteToWideChar(0, 0, str, #str, nil, 0)
            if wlen <= 0 then return nil end
            local wbuf = win32_ffi.new("uint16_t[?]", wlen)
            if C.MultiByteToWideChar(0, 0, str, #str, wbuf, wlen) <= 0 then return nil end
            local ulen = C.WideCharToMultiByte(65001, 0, wbuf, wlen, nil, 0, nil, nil)
            if ulen <= 0 then return nil end
            local ubuf = win32_ffi.new("char[?]", ulen)
            if C.WideCharToMultiByte(65001, 0, wbuf, wlen, ubuf, ulen, nil, nil) <= 0 then return nil end
            return win32_ffi.string(ubuf, ulen)
        end)
        if ok_conv and type(converted) == "string" and converted ~= "" then
            return converted
        end
    end
    return type(sanitize_utf8) == "function" and sanitize_utf8(str) or str
end

local function get_env_utf8(name)
    local raw = os.getenv(name)
    if not raw or raw == "" then return "" end
    return ansi_to_utf8(raw)
end

local function expand_env_vars(path)
    local s = tostring(path or "")
    s = s:gsub("%%([^%%]+)%%", function(var_name)
        local v = get_env_utf8(var_name)
        return v ~= "" and v or ("%" .. var_name .. "%")
    end)
    return s
end

local function normalize_win_path(path)
    local p = strip_quotes(expand_env_vars(path))
    p = p:gsub("/", "\\")
    p = p:gsub("\\+", "\\")
    return p
end

local function is_remote_url(str)
    local low = trim(str):lower()
    return low:sub(1, 7) == "http://" or low:sub(1, 8) == "https://"
end

local function is_file(path)
    if not path or path == "" then return false end
    local ok, res = pcall(fs.is_file, path)
    if ok and res then return true end
    local fh = io.open(path, "rb")
    if fh then
        fh:close()
        return true
    end
    return false
end

local function is_dir(path)
    if not path or path == "" then return false end
    local ok, res = pcall(fs.is_directory, path)
    if ok and res then return true end
    if is_file(path) then return false end
    local ok_ex, ex = pcall(fs.exists, path)
    if ok_ex and ex then return true end
    return false
end

local function basename(path)
    local norm = tostring(path or ""):gsub("/", "\\")
    return norm:match("([^\\]+)$") or norm
end

local function strip_ext(filename)
    return (filename:gsub("%.[^%.]+$", ""))
end

local function resolve_local_path(raw)
    local cleaned = normalize_win_path(raw)
    if cleaned == "" then return "" end
    -- Absolute Windows drive path or UNC path
    if cleaned:match("^%a:\\") or cleaned:sub(1, 2) == "\\\\" then
        return cleaned
    end
    local in_plugin = normalize_win_path(fs.join(get_plugin_dir(), cleaned))
    if is_file(in_plugin) then
        return in_plugin
    end
    local in_sources = normalize_win_path(fs.join(get_sources_dir(), cleaned))
    if is_file(in_sources) then
        return in_sources
    end
    return in_plugin
end

local function canonical_source_key(path_or_url)
    local cleaned = trim(path_or_url)
    if is_remote_url(cleaned) then
        return cleaned:gsub("/+$", "")
    end
    return resolve_local_path(cleaned):lower()
end

-- Simple deterministic 32-bit hex hash (pure Lua 5.1 safe, no bit library needed)
local function hash_key(str)
    local h1 = 5381
    local h2 = 2166136261
    for i = 1, #str do
        local b = str:byte(i)
        h1 = (h1 * 33 + b) % 4294967296
        h2 = (h2 * 16777619 + b) % 4294967296
    end
    return string.format("src_%08x%04x", h1, h2 % 65536)
end

local function read_text_file(path)
    local ok, content = pcall(utils.read_file, path)
    if ok and type(content) == "string" then
        -- Strip UTF-8 BOM if present
        if content:sub(1, 3) == "\239\187\191" then
            content = content:sub(4)
        end
        return content, nil
    end
    local fh, err = io.open(path, "rb")
    if not fh then
        return nil, tostring(err)
    end
    local data = fh:read("*a")
    fh:close()
    if data and data:sub(1, 3) == "\239\187\191" then
        data = data:sub(4)
    end
    return data, nil
end

local function write_text_file(path, content)
    local tmp = path .. ".tmp"
    local fh, err = io.open(tmp, "wb")
    if not fh then
        -- Fallback direct write
        local dfh, derr = io.open(path, "wb")
        if not dfh then
            return false, tostring(derr or err)
        end
        dfh:write(content)
        dfh:close()
        return true, nil
    end
    fh:write(content)
    fh:close()
    os.remove(path)
    local ok, ren_err = os.rename(tmp, path)
    if not ok then
        local dfh, derr = io.open(path, "wb")
        if not dfh then
            return false, tostring(derr or ren_err)
        end
        dfh:write(content)
        dfh:close()
        os.remove(tmp)
    end
    return true, nil
end

local function decode_json_safe(raw)
    if type(raw) == "table" then
        return raw, nil
    end
    if type(raw) ~= "string" or raw == "" then
        return nil, "empty JSON"
    end
    local ok, decoded = pcall(json.decode, raw)
    if not ok then
        return nil, tostring(decoded)
    end
    return decoded, nil
end

local function ps_escape_single(str)
    return tostring(str or ""):gsub("'", "''")
end

-- Run a PowerShell script via Base64 -EncodedCommand? No, UTF-16LE encoding in pure Lua is easy,
-- and writing a short script or passing UTF-16LE Base64 completely avoids cmd/shell escaping bugs!
local B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"

local function base64_encode(data)
    local out = {}
    local len = #data
    local i = 1
    while i <= len do
        local b1 = data:byte(i) or 0
        local b2 = data:byte(i + 1) or 0
        local b3 = data:byte(i + 2) or 0
        local rem = len - i + 1

        local c1 = math.floor(b1 / 4)
        local c2 = ((b1 % 4) * 16) + math.floor(b2 / 16)
        local c3 = ((b2 % 16) * 4) + math.floor(b3 / 64)
        local c4 = b3 % 64

        out[#out + 1] = B64_CHARS:sub(c1 + 1, c1 + 1)
        out[#out + 1] = B64_CHARS:sub(c2 + 1, c2 + 1)
        if rem >= 2 then
            out[#out + 1] = B64_CHARS:sub(c3 + 1, c3 + 1)
        else
            out[#out + 1] = "="
        end
        if rem >= 3 then
            out[#out + 1] = B64_CHARS:sub(c4 + 1, c4 + 1)
        else
            out[#out + 1] = "="
        end
        i = i + 3
    end
    return table.concat(out)
end

local function to_utf16le(ascii_or_utf8)
    -- Convert ASCII/Latin-1/basic UTF-8 bytes into UTF-16LE for PowerShell -EncodedCommand
    local out = {}
    local i = 1
    local len = #ascii_or_utf8
    while i <= len do
        local b1 = ascii_or_utf8:byte(i)
        local cp = b1
        if b1 < 128 then
            i = i + 1
        elseif b1 >= 192 and b1 < 224 and i + 1 <= len then
            local b2 = ascii_or_utf8:byte(i + 1)
            cp = ((b1 - 192) * 64) + (b2 - 128)
            i = i + 2
        elseif b1 >= 224 and b1 < 240 and i + 2 <= len then
            local b2 = ascii_or_utf8:byte(i + 1)
            local b3 = ascii_or_utf8:byte(i + 2)
            cp = ((b1 - 224) * 4096) + ((b2 - 128) * 64) + (b3 - 128)
            i = i + 3
        else
            i = i + 1
        end
        out[#out + 1] = string.char(cp % 256, math.floor(cp / 256) % 256)
    end
    return table.concat(out)
end

local function quote_win_arg(arg)
    local s = tostring(arg or "")
    if s == "" then return '""' end
    if not s:find('[%s"]') then
        return s
    end
    return '"' .. s:gsub('"', '\\"') .. '"'
end

local function run_command_silent_ffi(cmdline, timeout_ms)
    if not win32_ffi then return nil, "ffi unavailable" end
    local C = win32_ffi.C
    local sa = win32_ffi.new("SEDL_SECURITY_ATTRIBUTES")
    sa.nLength = win32_ffi.sizeof("SEDL_SECURITY_ATTRIBUTES")
    sa.lpSecurityDescriptor = nil
    sa.bInheritHandle = 1

    local hRead = win32_ffi.new("void*[1]")
    local hWrite = win32_ffi.new("void*[1]")
    if C.CreatePipe(hRead, hWrite, sa, 0) == 0 then
        return nil, "CreatePipe failed"
    end

    -- Prevent child process from inheriting read end of pipe
    C.SetHandleInformation(hRead[0], 1, 0)

    local si = win32_ffi.new("SEDL_STARTUPINFOA")
    si.cb = win32_ffi.sizeof("SEDL_STARTUPINFOA")
    si.dwFlags = 0x00000101 -- STARTF_USESHOWWINDOW | STARTF_USESTDHANDLES
    si.wShowWindow = 0      -- SW_HIDE
    si.hStdInput = nil
    si.hStdOutput = hWrite[0]
    si.hStdError = nil

    local pi = win32_ffi.new("SEDL_PROCESS_INFORMATION")
    local cmd_buf = win32_ffi.new("char[?]", #cmdline + 1, cmdline)

    -- CREATE_NO_WINDOW = 0x08000000
    local ok_proc = C.CreateProcessA(
        nil,
        cmd_buf,
        nil,
        nil,
        1,
        0x08000000,
        nil,
        nil,
        si,
        pi
    )

    -- Always close write handle in parent so ReadFile sees EOF when child finishes
    C.CloseHandle(hWrite[0])

    if ok_proc == 0 then
        C.CloseHandle(hRead[0])
        return nil, "CreateProcessA failed"
    end

    local chunks = {}
    local buf = win32_ffi.new("uint8_t[4096]")
    local bytes_read = win32_ffi.new("uint32_t[1]")
    while true do
        local r = C.ReadFile(hRead[0], buf, 4096, bytes_read, nil)
        if r == 0 or bytes_read[0] == 0 then
            break
        end
        chunks[#chunks + 1] = win32_ffi.string(buf, bytes_read[0])
    end

    C.WaitForSingleObject(pi.hProcess, timeout_ms or 30000)
    C.CloseHandle(pi.hProcess)
    C.CloseHandle(pi.hThread)
    C.CloseHandle(hRead[0])

    return trim(table.concat(chunks)), nil
end

local function launch_detached_ffi(exe_path, arg_tokens)
    if not win32_ffi then return false, "ffi unavailable" end
    local C = win32_ffi.C

    local parts = { quote_win_arg(exe_path) }
    for _, tok in ipairs(arg_tokens or {}) do
        parts[#parts + 1] = quote_win_arg(tok)
    end
    local cmdline = table.concat(parts, " ")

    local si = win32_ffi.new("SEDL_STARTUPINFOA")
    si.cb = win32_ffi.sizeof("SEDL_STARTUPINFOA")
    local pi = win32_ffi.new("SEDL_PROCESS_INFORMATION")
    local cmd_buf = win32_ffi.new("char[?]", #cmdline + 1, cmdline)

    local base = basename(exe_path):lower()
    local is_console_tool = (base == "aria2c.exe" or base == "curl.exe" or base == "powershell.exe")
    -- CREATE_NO_WINDOW (0x08000000) cannot be combined with DETACHED_PROCESS (0x8) on Windows!
    -- Console tools: CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP (0x08000200)
    -- GUI apps (FDM/IDM/etc.): CREATE_NEW_PROCESS_GROUP | DETACHED_PROCESS (0x00000208)
    local flags = is_console_tool and 0x08000200 or 0x00000208
    if is_console_tool then
        si.dwFlags = 0x00000001 -- STARTF_USESHOWWINDOW
        si.wShowWindow = 0      -- SW_HIDE
    end

    local ok_proc = C.CreateProcessA(
        nil,
        cmd_buf,
        nil,
        nil,
        0,
        flags,
        nil,
        nil,
        si,
        pi
    )
    if ok_proc == 0 then
        return false, "CreateProcessA failed for " .. tostring(exe_path)
    end

    C.CloseHandle(pi.hProcess)
    C.CloseHandle(pi.hThread)
    return true, nil
end

local function launch_tracked_console_ffi(exe_path, arg_tokens)
    if not win32_ffi then return nil, "ffi unavailable" end
    local C = win32_ffi.C

    local parts = { quote_win_arg(exe_path) }
    for _, tok in ipairs(arg_tokens or {}) do
        parts[#parts + 1] = quote_win_arg(tok)
    end
    local cmdline = table.concat(parts, " ")

    local si = win32_ffi.new("SEDL_STARTUPINFOA")
    si.cb = win32_ffi.sizeof("SEDL_STARTUPINFOA")
    si.dwFlags = 0x00000001 -- STARTF_USESHOWWINDOW
    si.wShowWindow = 0      -- SW_HIDE
    local pi = win32_ffi.new("SEDL_PROCESS_INFORMATION")
    local cmd_buf = win32_ffi.new("char[?]", #cmdline + 1, cmdline)

    -- CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP
    local ok_proc = C.CreateProcessA(
        nil,
        cmd_buf,
        nil,
        nil,
        0,
        0x08000200,
        nil,
        nil,
        si,
        pi
    )
    if ok_proc == 0 then
        return nil, "CreateProcessA failed for " .. tostring(exe_path)
    end

    C.CloseHandle(pi.hThread)
    return pi.hProcess, nil
end

local function poll_process_exit_ffi(hProcess)
    if not win32_ffi or not hProcess then return true, 0 end
    local code = win32_ffi.new("uint32_t[1]")
    local ok = win32_ffi.C.GetExitCodeProcess(hProcess, code)
    if ok == 0 then
        return true, -1
    end
    -- STILL_ACTIVE == 259
    if tonumber(code[0]) == 259 then
        return false, 259
    end
    return true, tonumber(code[0])
end

local function shell_open_ffi(target)
    if not win32_shell32 then return false end
    local ok_call, ret = pcall(function()
        return win32_shell32.ShellExecuteA(nil, "open", tostring(target), nil, nil, 1)
    end)
    if not ok_call or ret == nil then return false end
    return tonumber(win32_ffi.cast("intptr_t", ret)) > 32
end

sanitize_utf8 = function(str)
    if type(str) ~= "string" or str == "" then return "" end
    local len = #str
    -- Fast path: validate first without allocating if already valid UTF-8
    local i = 1
    local valid = true
    while i <= len do
        local b1 = str:byte(i)
        if b1 < 0x80 then
            i = i + 1
        elseif b1 >= 0xC2 and b1 <= 0xDF and i + 1 <= len then
            local b2 = str:byte(i + 1)
            if b2 >= 0x80 and b2 <= 0xBF then
                i = i + 2
            else
                valid = false
                break
            end
        elseif b1 >= 0xE0 and b1 <= 0xEF and i + 2 <= len then
            local b2, b3 = str:byte(i + 1), str:byte(i + 2)
            if b2 >= 0x80 and b2 <= 0xBF and b3 >= 0x80 and b3 <= 0xBF then
                i = i + 3
            else
                valid = false
                break
            end
        elseif b1 >= 0xF0 and b1 <= 0xF4 and i + 3 <= len then
            local b2, b3, b4 = str:byte(i + 1), str:byte(i + 2), str:byte(i + 3)
            if b2 >= 0x80 and b2 <= 0xBF and b3 >= 0x80 and b3 <= 0xBF and b4 >= 0x80 and b4 <= 0xBF then
                i = i + 4
            else
                valid = false
                break
            end
        else
            valid = false
            break
        end
    end
    if valid then return str end

    local out = {}
    i = 1
    while i <= len do
        local b1 = str:byte(i)
        if b1 < 0x80 then
            out[#out + 1] = str:sub(i, i)
            i = i + 1
        elseif b1 >= 0xC2 and b1 <= 0xDF and i + 1 <= len then
            local b2 = str:byte(i + 1)
            if b2 >= 0x80 and b2 <= 0xBF then
                out[#out + 1] = str:sub(i, i + 1)
                i = i + 2
            else
                out[#out + 1] = "?"
                i = i + 1
            end
        elseif b1 >= 0xE0 and b1 <= 0xEF and i + 2 <= len then
            local b2, b3 = str:byte(i + 1), str:byte(i + 2)
            if b2 >= 0x80 and b2 <= 0xBF and b3 >= 0x80 and b3 <= 0xBF then
                out[#out + 1] = str:sub(i, i + 2)
                i = i + 3
            else
                out[#out + 1] = "?"
                i = i + 1
            end
        elseif b1 >= 0xF0 and b1 <= 0xF4 and i + 3 <= len then
            local b2, b3, b4 = str:byte(i + 1), str:byte(i + 2), str:byte(i + 3)
            if b2 >= 0x80 and b2 <= 0xBF and b3 >= 0x80 and b3 <= 0xBF and b4 >= 0x80 and b4 <= 0xBF then
                out[#out + 1] = str:sub(i, i + 3)
                i = i + 4
            else
                out[#out + 1] = "?"
                i = i + 1
            end
        else
            out[#out + 1] = "?"
            i = i + 1
        end
    end
    return table.concat(out)
end

local function get_safe_temp_dir()
    local env_tmp = normalize_win_path(os.getenv("TEMP") or os.getenv("TMP") or "")
    -- Use %TEMP% only when it is pure printable ASCII (CreateProcessA / curl.exe can mangle
    -- non-ASCII Windows usernames like Turkish/Cyrillic/CJK paths). Otherwise use plugin_dir\.sedl_tmp.
    if env_tmp ~= "" and not has_non_ascii(env_tmp) and is_dir(env_tmp) then
        return env_tmp
    end
    local fallback = normalize_win_path(fs.join(get_plugin_dir(), ".sedl_tmp"))
    if not is_dir(fallback) then
        pcall(fs.create_directories, fallback)
    end
    return is_dir(fallback) and fallback or get_plugin_dir()
end

local function run_powershell(script, sta, timeout_ms)
    local utf8_script = "try { [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch {}; " .. tostring(script or "")
    local encoded = base64_encode(to_utf16le(utf8_script))
    local sta_flag = sta and "-STA " or ""
    local cmd = string.format(
        'powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden %s-EncodedCommand %s',
        sta_flag,
        encoded
    )

    -- Primary path: Win32 CreateProcessA with CREATE_NO_WINDOW (zero console window flash)
    if win32_ffi then
        local wait_ms = timeout_ms or (sta and 300000 or 30000)
        local out, err = run_command_silent_ffi(cmd, wait_ms)
        if not err then
            return out, nil
        end
        append_log("WARN", "Silent FFI CreateProcessA failed (" .. tostring(err) .. "); falling back to io.popen")
    end

    local pipe = io.popen(cmd, "r")
    if not pipe then
        return nil, "Failed to start PowerShell subprocess"
    end
    local output = pipe:read("*a") or ""
    pipe:close()
    return trim(output), nil
end

local function ensure_sources_dir()
    local dir = get_sources_dir()
    local ok = pcall(fs.create_directories, dir)
    if not ok then
        run_powershell(string.format("New-Item -ItemType Directory -Path '%s' -Force | Out-Null", ps_escape_single(dir)))
    end
    return dir
end

-- Unpack RPC payloads flexibly (supports JSON string payload, Lua table, or direct args)
local function unpack_payload(raw)
    if type(raw) == "table" then
        if type(raw.payload) == "string" then
            local decoded = decode_json_safe(raw.payload)
            if type(decoded) == "table" then
                return decoded
            end
        end
        return raw
    end
    if type(raw) == "string" then
        local trimmed = trim(raw)
        if trimmed:sub(1, 1) == "{" or trimmed:sub(1, 1) == "[" then
            local decoded = decode_json_safe(trimmed)
            if type(decoded) == "table" then
                return decoded
            end
        end
        return { value = trimmed }
    end
    return {}
end

local function to_bool(val, default_val)
    if type(val) == "boolean" then return val end
    if type(val) == "number" then return val ~= 0 end
    if type(val) == "string" then
        local low = trim(val):lower()
        if low == "true" or low == "1" or low == "yes" or low == "on" then return true end
        if low == "false" or low == "0" or low == "no" or low == "off" then return false end
    end
    return default_val
end

-- ---------------------------------------------------------------------------
-- Title Normalization & Fuzzy Matching
-- ---------------------------------------------------------------------------

local function normalize_title(raw)
    if not raw or raw == "" then return "" end
    local text = tostring(raw)

    -- Strip UTF-8 trademark symbols (™, ®, ©, ℠)
    text = text:gsub("\226\132\162", " ")
    text = text:gsub("\194\174", " ")
    text = text:gsub("\194\169", " ")
    text = text:gsub("\226\132\160", " ")
    -- Strip common bracketed repack/version tags
    text = text:gsub("%b[]", " ")
    text = text:gsub("%b()", " ")
    text = text:gsub("%b{}", " ")

    text = text:lower()
    text = text:gsub("&", " and ")
    -- Strip version tokens like v1.2.3 or 1.04.2
    text = text:gsub("%f[%w]v?%d+%.%d+[%w%._%-]*%f[%W]", " ")
    text = text:gsub("%f[%w]build%s*%d+%f[%W]", " ")
    text = text:gsub("%f[%w]multi%d+%f[%W]", " ")

    -- Replace non-alphanumeric with space
    text = text:gsub("[^a-z0-9]+", " ")
    text = " " .. trim(text):gsub("%s+", " ") .. " "

    -- Strip edition / repack phrases
    for _, phrase in ipairs(EDITION_PHRASES) do
        text = text:gsub(" " .. phrase .. " ", " ")
    end

    text = trim(text):gsub("%s+", " ")
    if text == "" then return "" end

    local tokens = {}
    for tok in text:gmatch("%S+") do
        tokens[#tokens + 1] = tok
    end

    for i, tok in ipairs(tokens) do
        if ROMAN_MAP[tok] then
            tokens[i] = ROMAN_MAP[tok]
        elseif tok == "v" and i == #tokens and #tokens > 1 then
            tokens[i] = "5"
        end
    end

    return table.concat(tokens, " ")
end

local function split_words(s)
    local list = {}
    local set = {}
    for w in s:gmatch("%S+") do
        list[#list + 1] = w
        set[w] = true
    end
    return list, set
end

local function extract_sequel_numbers(norm)
    local nums = {}
    local count = 0
    for tok in norm:gmatch("%S+") do
        if tok:match("^%d+$") then
            local is_year = (#tok == 4) and (tok:sub(1, 2) == "19" or tok:sub(1, 2) == "20")
            if not is_year and not nums[tok] then
                nums[tok] = true
                count = count + 1
            end
        end
    end
    return nums, count
end

local function has_sequel_conflict(norm_game, norm_cand, game_token_count)
    local g_nums, g_cnt = extract_sequel_numbers(norm_game)
    local c_nums, c_cnt = extract_sequel_numbers(norm_cand)
    if g_cnt == 0 and c_cnt == 0 then return false end
    if g_cnt > 0 and c_cnt > 0 then
        if g_cnt ~= c_cnt then return true end
        for k in pairs(g_nums) do
            if not c_nums[k] then return true end
        end
        return false
    end
    if g_cnt == 0 and c_cnt > 0 and game_token_count >= 2 then
        return true
    end
    return g_cnt > 0 and c_cnt == 0
end

local function dice_similarity(a, b)
    if a == b then return 1.0 end
    if #a < 2 or #b < 2 then return 0.0 end
    local bigrams = {}
    for i = 1, #a - 1 do
        local bg = a:sub(i, i + 1)
        bigrams[bg] = (bigrams[bg] or 0) + 1
    end
    local hits = 0
    for i = 1, #b - 1 do
        local bg = b:sub(i, i + 1)
        local c = bigrams[bg] or 0
        if c > 0 then
            bigrams[bg] = c - 1
            hits = hits + 1
        end
    end
    return (2.0 * hits) / ((#a - 1) + (#b - 1))
end

local function compute_match_score(norm_game, norm_cand)
    if norm_game == "" or norm_cand == "" then return 0.0 end
    if norm_game == norm_cand then return 1.0 end

    local g_list, g_set = split_words(norm_game)
    local c_list, c_set = split_words(norm_cand)

    if has_sequel_conflict(norm_game, norm_cand, #g_list) then
        return 0.0
    end

    if norm_cand:sub(1, #norm_game + 1) == (norm_game .. " ") then
        return 0.96
    end

    local padded_cand = " " .. norm_cand .. " "
    local padded_game = " " .. norm_game .. " "

    if padded_cand:find(padded_game, 1, true) then
        local ratio = #norm_game / math.max(#norm_cand, 1)
        return math.floor((0.86 + math.min(0.09, ratio * 0.09)) * 10000 + 0.5) / 10000
    end

    if #c_list >= 2 and padded_game:find(padded_cand, 1, true) then
        local ratio = #norm_cand / math.max(#norm_game, 1)
        if ratio >= 0.6 then
            return math.floor((0.80 + math.min(0.10, ratio * 0.10)) * 10000 + 0.5) / 10000
        end
    end

    local shared = 0
    local g_unique = 0
    for w in pairs(g_set) do
        g_unique = g_unique + 1
        if c_set[w] then shared = shared + 1 end
    end
    if shared == 0 then return 0.0 end

    local c_unique = 0
    for _ in pairs(c_set) do c_unique = c_unique + 1 end

    local coverage = shared / g_unique
    local jaccard = shared / (g_unique + c_unique - shared)
    local dice = dice_similarity(norm_game, norm_cand)

    if #g_list == 1 then
        if g_list[1] == c_list[1] and #c_list <= 3 then
            return math.floor((0.82 + 0.10 * dice) * 10000 + 0.5) / 10000
        end
        return dice >= 0.88 and (math.floor(dice * 10000 + 0.5) / 10000) or 0.0
    end

    if coverage >= 0.999 then
        return math.floor((0.82 + 0.14 * math.max(jaccard, dice)) * 10000 + 0.5) / 10000
    end

    if coverage >= 0.75 then
        local score = (0.50 * coverage) + (0.25 * jaccard) + (0.25 * dice)
        return math.floor(score * 10000 + 0.5) / 10000
    end

    return dice >= 0.85 and (math.floor(dice * 10000 + 0.5) / 10000) or 0.0
end

-- ---------------------------------------------------------------------------
-- Download Manager Metadata & Windows Discovery
-- ---------------------------------------------------------------------------

local function infer_manager_metadata(exe_path)
    local base = basename(exe_path):lower()
    for _, spec in ipairs(KNOWN_MANAGERS) do
        for _, exe in ipairs(spec.exe_names) do
            if base == exe:lower() then
                return spec.id, spec.name, spec.args_template
            end
        end
    end
    local stem = strip_ext(basename(exe_path))
    if stem == "" then stem = "Custom Download Manager" end
    return "custom", stem, "{url}"
end

local function search_installed_managers_fast_paths()
    local found = {}
    local seen = {}

    for _, spec in ipairs(KNOWN_MANAGERS) do
        for _, raw_p in ipairs(spec.paths) do
            local p = normalize_win_path(raw_p)
            if is_file(p) then
                local key = p:lower()
                if not seen[key] then
                    seen[key] = true
                    found[#found + 1] = {
                        id = spec.id,
                        name = spec.name,
                        exe_path = p,
                        args_template = spec.args_template,
                        found = true,
                        source = "common_path",
                    }
                end
                break
            end
        end
    end
    return found, seen
end

local function search_installed_managers_full()
    local found, seen = search_installed_managers_fast_paths()

    -- Deep Windows Registry (App Paths + Uninstall) & System PATH scan via PowerShell
    local ps_script = [[
$ErrorActionPreference = 'SilentlyContinue'
$specs = @(
  @{ id='fdm'; name='Free Download Manager (FDM)'; exes=@('fdm.exe'); args='{url}'; kws=@('free download manager') },
  @{ id='idm'; name='Internet Download Manager (IDM)'; exes=@('IDMan.exe'); args='/d {url} /n'; kws=@('internet download manager') },
  @{ id='jdownloader'; name='JDownloader 2'; exes=@('JDownloader2.exe'); args='{url}'; kws=@('jdownloader') },
  @{ id='abdm'; name='AB Download Manager'; exes=@('ABDownloadManager.exe'); args='{url}'; kws=@('ab download manager') },
  @{ id='motrix'; name='Motrix'; exes=@('Motrix.exe'); args='{url}'; kws=@('motrix') },
  @{ id='neatdm'; name='Neat Download Manager'; exes=@('NeatDM.exe'); args='{url}'; kws=@('neat download manager') },
  @{ id='xdm'; name='Xtreme Download Manager (XDM)'; exes=@('xdm-app.exe','XDM.exe'); args='{url}'; kws=@('xtreme download manager') },
  @{ id='eagleget'; name='EagleGet'; exes=@('EagleGet.exe'); args='{url}'; kws=@('eagleget') },
  @{ id='qbittorrent'; name='qBittorrent'; exes=@('qbittorrent.exe'); args='{url}'; kws=@('qbittorrent') },
  @{ id='aria2c'; name='aria2 (aria2c)'; exes=@('aria2c.exe'); args='{url}'; kws=@() }
)
$results = @()
$appPathRoots = @(
  'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths',
  'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\App Paths',
  'HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths'
)
$uninstallRoots = @(
  'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*',
  'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*',
  'HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*'
)
$uninstallItems = Get-ItemProperty $uninstallRoots | Select-Object DisplayName, InstallLocation, DisplayIcon

foreach ($s in $specs) {
  $hitPath = $null
  $hitSource = $null

  foreach ($exe in $s.exes) {
    foreach ($root in $appPathRoots) {
      $key = Join-Path $root $exe
      if (Test-Path $key) {
        $props = Get-ItemProperty $key
        foreach ($cand in @($props.'(default)', $props.Path)) {
          if (-not $cand) { continue }
          $p = [Environment]::ExpandEnvironmentVariables(($cand.ToString().Trim().Trim('"')))
          if (Test-Path $p -PathType Container) { $p = Join-Path $p $exe }
          if (Test-Path $p -PathType Leaf) { $hitPath = $p; $hitSource = 'registry_app_paths'; break }
        }
      }
      if ($hitPath) { break }
    }
    if ($hitPath) { break }
  }

  if (-not $hitPath -and $s.kws.Count -gt 0) {
    foreach ($item in $uninstallItems) {
      if (-not $item.DisplayName) { continue }
      $dn = $item.DisplayName.ToString().ToLower()
      $matched = $false
      foreach ($kw in $s.kws) { if ($dn.Contains($kw)) { $matched = $true; break } }
      if (-not $matched) { continue }
      foreach ($field in @($item.InstallLocation, $item.DisplayIcon)) {
        if (-not $field) { continue }
        $raw = ($field.ToString().Split(',')[0]).Trim().Trim('"')
        $p = [Environment]::ExpandEnvironmentVariables($raw)
        if (Test-Path $p -PathType Leaf) {
          $leaf = (Split-Path $p -Leaf).ToLower()
          foreach ($exe in $s.exes) {
            if ($leaf -eq $exe.ToLower()) { $hitPath = $p; $hitSource = 'registry_uninstall'; break }
          }
          if (-not $hitPath) {
            $parent = Split-Path $p -Parent
            foreach ($exe in $s.exes) {
              $cand = Join-Path $parent $exe
              if (Test-Path $cand -PathType Leaf) { $hitPath = $cand; $hitSource = 'registry_uninstall'; break }
            }
          }
        } elseif (Test-Path $p -PathType Container) {
          foreach ($exe in $s.exes) {
            $cand = Join-Path $p $exe
            if (Test-Path $cand -PathType Leaf) { $hitPath = $cand; $hitSource = 'registry_uninstall'; break }
          }
        }
        if ($hitPath) { break }
      }
      if ($hitPath) { break }
    }
  }

  if (-not $hitPath) {
    foreach ($exe in $s.exes) {
      $cmd = Get-Command $exe -ErrorAction SilentlyContinue | Select-Object -First 1
      if ($cmd -and $cmd.Source -and (Test-Path $cmd.Source -PathType Leaf)) {
        $hitPath = $cmd.Source
        $hitSource = 'system_path'
        break
      }
    }
  }

  if ($hitPath) {
    $results += [PSCustomObject]@{
      id = $s.id
      name = $s.name
      exe_path = $hitPath
      args_template = $s.args
      found = $true
      source = $hitSource
    }
  }
}
ConvertTo-Json -InputObject @($results) -Compress
]]

    local raw_out = run_powershell(ps_script, false)
    if raw_out and raw_out ~= "" then
        local decoded = decode_json_safe(raw_out)
        if type(decoded) == "table" then
            local list = decoded
            if decoded.exe_path then
                list = { decoded }
            end
            for _, item in ipairs(list) do
                if type(item) == "table" and item.exe_path then
                    local p = normalize_win_path(item.exe_path)
                    local key = p:lower()
                    if is_file(p) and not seen[key] then
                        seen[key] = true
                        found[#found + 1] = {
                            id = tostring(item.id or "custom"),
                            name = tostring(item.name or basename(p)),
                            exe_path = p,
                            args_template = tostring(item.args_template or "{url}"),
                            found = true,
                            source = tostring(item.source or "registry_app_paths"),
                        }
                    end
                end
            end
        end
    end

    append_log("INFO", string.format("Download manager search found %d manager(s).", #found))
    return found
end

-- ---------------------------------------------------------------------------
-- Hydra JSON Loading & Caching
-- ---------------------------------------------------------------------------

local function parse_hydra_payload(data, fallback_name)
    if type(data) ~= "table" then
        return nil, nil, "Root JSON value must be an object."
    end
    local downloads = data.downloads
    if type(downloads) ~= "table" then
        return nil, nil, "Missing or invalid 'downloads' array in Hydra JSON."
    end

    local source_name = trim(data.name)
    if source_name == "" then source_name = fallback_name end

    local entries = {}
    for _, item in ipairs(downloads) do
        if type(item) == "table" then
            local title = trim(item.title)
            local uris = {}
            if type(item.uris) == "string" then
                local u = trim(item.uris)
                if u ~= "" then uris[1] = u end
            elseif type(item.uris) == "table" then
                for _, raw_u in ipairs(item.uris) do
                    if type(raw_u) == "string" then
                        local u = trim(raw_u)
                        if u ~= "" then uris[#uris + 1] = u end
                    end
                end
            end

            if title ~= "" and #uris > 0 then
                entries[#entries + 1] = {
                    title = title,
                    norm_title = normalize_title(title),
                    uris = uris,
                    fileSize = trim(item.fileSize or item.file_size or ""),
                    uploadDate = trim(item.uploadDate or item.upload_date or ""),
                }
            end
        end
    end

    return source_name, entries, nil
end

local function fetch_remote_text(url)
    local tmp_dir = get_safe_temp_dir()
    state.http_req_seq = (state.http_req_seq or 0) + 1
    local tmp_path = normalize_win_path(fs.join(tmp_dir, string.format("sedl_remote_%d_%d.json", os.time(), state.http_req_seq)))

    -- Primary: silent Win32 FFI curl.exe (fast, raw UTF-8, avoids millennium.luavm64 http module crashes)
    if win32_ffi then
        local cmd = string.format(
            'curl.exe -sSL --ssl-no-revoke --max-time 15 -A %s -H %s -o %s -w "%%{http_code}" %s',
            quote_win_arg("steam-external-dl/1.0 (Millennium Plugin)"),
            quote_win_arg("Accept: application/json, text/plain, */*"),
            quote_win_arg(tmp_path),
            quote_win_arg(url)
        )
        local out, err = run_command_silent_ffi(cmd, 20000)
        local code = tonumber(trim(out or ""):match("(%d%d%d)$") or "") or 0
        if not err and code >= 200 and code < 300 and is_file(tmp_path) then
            local content, rerr = read_text_file(tmp_path)
            pcall(os.remove, tmp_path)
            if content and content ~= "" then
                return content, nil
            end
            return nil, rerr or "Empty remote response"
        end
        pcall(os.remove, tmp_path)
        if not err and code >= 400 then
            return nil, string.format("HTTP %d while fetching %s", code, url)
        end
    end

    -- Fallback: Windows PowerShell (writes to temp file to preserve UTF-8 cleanly)
    local ps = string.format(
        "$ProgressPreference='SilentlyContinue'; [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; " ..
        "try { Invoke-WebRequest -Uri '%s' -OutFile '%s' -TimeoutSec 15 -UseBasicParsing -Headers @{'User-Agent'='steam-external-dl/1.0'}; Write-Output 'OK' } " ..
        "catch { Write-Output ('ERR:' + $_.Exception.Message) }",
        ps_escape_single(url),
        ps_escape_single(tmp_path)
    )
    local res, err = run_powershell(ps, false)
    if err then
        pcall(os.remove, tmp_path)
        return nil, err
    end
    if not res or res:sub(1, 2) ~= "OK" then
        pcall(os.remove, tmp_path)
        return nil, (res and res:gsub("^ERR:", "")) or ("Failed to fetch " .. url)
    end
    local content, rerr = read_text_file(tmp_path)
    pcall(os.remove, tmp_path)
    if not content then
        return nil, rerr or "Empty remote response"
    end
    return content, nil
end

local function fetch_hydra_source(path_or_url)
    local cleaned = trim(path_or_url)
    if is_remote_url(cleaned) then
        local fallback = basename(cleaned:gsub("%?.*$", ""))
        if fallback == "" then fallback = "Remote Source" end
        local raw, ferr = fetch_remote_text(cleaned)
        if not raw then
            return nil, nil, ferr
        end
        local data, derr = decode_json_safe(raw)
        if not data then
            return nil, nil, "Malformed remote JSON: " .. tostring(derr)
        end
        return parse_hydra_payload(data, fallback)
    end

    local resolved = resolve_local_path(cleaned)
    if not is_file(resolved) then
        return nil, nil, "Local source file not found: " .. resolved
    end
    local raw, rerr = read_text_file(resolved)
    if not raw then
        return nil, nil, "Failed reading local file: " .. tostring(rerr)
    end
    local data, derr = decode_json_safe(raw)
    if not data then
        return nil, nil, "Malformed local JSON: " .. tostring(derr)
    end
    local fallback = strip_ext(basename(resolved))
    if fallback == "" then fallback = "Local Source" end
    return parse_hydra_payload(data, fallback)
end

-- ---------------------------------------------------------------------------
-- Config Persistence & Serialization
-- ---------------------------------------------------------------------------

local function serialize_manager()
    local dm = state.config.download_manager or {}
    local exe = normalize_win_path(dm.exe_path or state.config.fdm_path or "")
    return {
        id = tostring(dm.id or "fdm"),
        name = tostring(dm.name or "Free Download Manager (FDM)"),
        exe_path = exe,
        args_template = tostring(dm.args_template or "{url}"),
        found = is_file(exe),
    }
end

local function serialize_source(src)
    local cached = state.cache[src.id] or {}
    return {
        id = src.id,
        name = src.name,
        path_or_url = src.path_or_url,
        type = is_remote_url(src.path_or_url) and "remote" or "local",
        enabled = src.enabled ~= false,
        entry_count = tonumber(src.entry_count) or 0,
        last_updated = tostring(src.last_updated or ""),
        error = tostring(cached.error or ""),
    }
end

local function serialize_all_sources()
    local out = {}
    for _, src in ipairs(state.config.sources) do
        out[#out + 1] = serialize_source(src)
    end
    return out
end

local function save_config()
    local payload = json.encode(state.config)
    local ok, err = write_text_file(get_config_path(), payload)
    if not ok then
        append_log("ERROR", "Failed saving config.json: " .. tostring(err))
    end
end

local function load_config()
    local cfg_path = get_config_path()
    if not is_file(cfg_path) then
        save_config()
        return
    end
    local raw = read_text_file(cfg_path)
    local loaded = decode_json_safe(raw)
    if type(loaded) ~= "table" then
        if raw and trim(raw) ~= "" then
            pcall(write_text_file, cfg_path .. ".corrupt.bak", raw)
        end
        append_log("WARN", "config.json invalid; backed up to config.json.corrupt.bak and using defaults.")
        save_config()
        return
    end

    local sources = {}
    if type(loaded.sources) == "table" then
        for _, src in ipairs(loaded.sources) do
            if type(src) == "table" and trim(src.path_or_url) ~= "" then
                local p = trim(src.path_or_url)
                sources[#sources + 1] = {
                    id = tostring(src.id or hash_key(canonical_source_key(p))),
                    name = tostring(src.name or "Unnamed Source"),
                    path_or_url = p,
                    enabled = src.enabled ~= false,
                    entry_count = tonumber(src.entry_count) or 0,
                    last_updated = tostring(src.last_updated or ""),
                }
            end
        end
    end

    local theme = tostring(loaded.theme or "auto"):lower()
    if not VALID_THEMES[theme] then theme = "auto" end

    local open_mode = tostring(loaded.open_mode or "aria2"):lower()
    if open_mode == "steam_browser" then open_mode = "aria2" end
    if not VALID_OPEN_MODES[open_mode] then open_mode = "aria2" end

    local legacy_fdm = normalize_win_path(loaded.fdm_path or "")
    local dm_raw = loaded.download_manager
    local dm_cfg
    if type(dm_raw) == "table" and (trim(dm_raw.exe_path) ~= "" or trim(dm_raw.name) ~= "") then
        local exe = normalize_win_path(dm_raw.exe_path or legacy_fdm)
        local inf_id, inf_name, inf_args = infer_manager_metadata(exe)
        dm_cfg = {
            id = trim(dm_raw.id) ~= "" and trim(dm_raw.id) or inf_id,
            name = trim(dm_raw.name) ~= "" and trim(dm_raw.name) or inf_name,
            exe_path = exe,
            args_template = trim(dm_raw.args_template) ~= "" and trim(dm_raw.args_template) or inf_args,
        }
    else
        local inf_id, inf_name, inf_args = "fdm", "Free Download Manager (FDM)", "{url}"
        if legacy_fdm ~= "" then
            inf_id, inf_name, inf_args = infer_manager_metadata(legacy_fdm)
        end
        dm_cfg = {
            id = inf_id,
            name = inf_name,
            exe_path = legacy_fdm,
            args_template = inf_args,
        }
    end

    local debrid_raw = type(loaded.debrid) == "table" and loaded.debrid or {}
    local debrid_provider = tostring(debrid_raw.provider or "none"):lower()
    if not VALID_DEBRID_PROVIDERS[debrid_provider] then debrid_provider = "none" end
    local debrid_cfg = {
        provider = debrid_provider,
        api_key = trim(debrid_raw.api_key or ""),
        auto_download = debrid_raw.auto_download ~= false,
        add_only_if_cached = debrid_raw.add_only_if_cached == true,
    }

    local hz_raw = type(loaded.hatchzip) == "table" and loaded.hatchzip or {}
    local hz_cfg = {
        enabled = hz_raw.enabled ~= false,
        exe_path = trim(hz_raw.exe_path or "") ~= "" and normalize_win_path(hz_raw.exe_path) or "hz.exe",
        keep_archive = hz_raw.keep_archive == true,
    }

    local aria2_meta = type(loaded.aria2_meta) == "table" and loaded.aria2_meta or {}

    local active_jobs = {}
    if type(loaded.active_debrid_jobs) == "table" then
        for app_id_key, job in pairs(loaded.active_debrid_jobs) do
            if type(job) == "table" and trim(job.job_id or "") ~= "" and trim(job.provider or "") ~= "" then
                active_jobs[tostring(app_id_key)] = {
                    provider = tostring(job.provider),
                    job_id = tostring(job.job_id),
                    title = tostring(job.title or ""),
                    magnet = tostring(job.magnet or ""),
                    created_at = tostring(job.created_at or ""),
                }
            end
        end
    end

    local raw_dl_dirs = {}
    if type(loaded.download_dirs) == "table" then
        for _, d in ipairs(loaded.download_dirs) do
            if type(d) == "string" and trim(d) ~= "" then
                raw_dl_dirs[#raw_dl_dirs + 1] = normalize_win_path(d)
            end
        end
    end

    state.config = {
        sources = sources,
        theme = theme,
        open_mode = open_mode,
        fdm_path = dm_cfg.exe_path,
        aria2_path = trim(loaded.aria2_path or "") ~= "" and trim(loaded.aria2_path) or "aria2c.exe",
        download_dir = trim(loaded.download_dir or ""),
        download_dirs = raw_dl_dirs,
        download_manager = dm_cfg,
        debrid = debrid_cfg,
        hatchzip = hz_cfg,
        active_debrid_jobs = active_jobs,
        aria2_meta = aria2_meta,
    }
    if trim(loaded.torbox_api_key or "") ~= "" then
        state.config.torbox_api_key = trim(loaded.torbox_api_key)
    end
    if loaded.add_only_if_cached == true then
        state.config.add_only_if_cached = true
    end
end

local function load_source_into_cache(src, force)
    local cached = state.cache[src.id]
    if cached and not force and type(cached.entries) == "table" and cached.loaded then
        return cached.entries
    end

    local name, entries, err = fetch_hydra_source(src.path_or_url)
    if err then
        append_log("WARN", string.format("Failed to load source '%s' (%s): %s", src.name, src.path_or_url, err))
        state.cache[src.id] = {
            loaded = true,
            name = src.name,
            entries = (cached and cached.entries) or {},
            error = err,
        }
        return state.cache[src.id].entries
    end

    state.cache[src.id] = {
        loaded = true,
        name = name,
        entries = entries,
        error = "",
    }
    local changed = (src.name ~= name) or (src.entry_count ~= #entries) or (src.last_updated == "") or force
    src.name = name
    src.entry_count = #entries
    if changed then
        src.last_updated = utc_now_iso()
    end
    return entries
end

local function list_json_files_in_dir(dir)
    local files = {}
    local ok, listed = pcall(fs.list, dir)
    if ok and type(listed) == "table" then
        for _, entry in ipairs(listed) do
            local name = type(entry) == "table" and (entry.name or entry.path) or tostring(entry)
            if name and name:lower():sub(-5) == ".json" then
                local base = basename(name)
                if base:sub(1, 1) ~= "." then
                    local full = name:match("^%a:\\") and name or fs.join(dir, base)
                    files[#files + 1] = normalize_win_path(full)
                end
            end
        end
        table.sort(files)
        return files
    end

    -- Fallback via PowerShell if fs.list is unavailable
    local ps = string.format(
        "if (Test-Path '%s') { @(Get-ChildItem -Path '%s' -Filter '*.json' -File | Sort-Object Name | ForEach-Object { $_.FullName }) | ConvertTo-Json -Compress } else { '[]' }",
        ps_escape_single(dir),
        ps_escape_single(dir)
    )
    local out = run_powershell(ps, false)
    local decoded = decode_json_safe(out)
    if type(decoded) == "string" and decoded ~= "" then
        files[1] = normalize_win_path(decoded)
    elseif type(decoded) == "table" then
        for _, p in ipairs(decoded) do
            if type(p) == "string" and p ~= "" then
                files[#files + 1] = normalize_win_path(p)
            end
        end
    end
    return files
end

local function do_rescan_local_sources()
    local dir = ensure_sources_dir()
    local existing_by_key = {}
    for _, src in ipairs(state.config.sources) do
        existing_by_key[canonical_source_key(src.path_or_url)] = src
    end

    local files = list_json_files_in_dir(dir)
    local added = 0
    local updated = 0
    local errors = {}

    for _, full_path in ipairs(files) do
        local key = canonical_source_key(full_path)
        local existing = existing_by_key[key]
        if existing then
            local prev = existing.entry_count
            load_source_into_cache(existing, true)
            if existing.entry_count ~= prev then
                updated = updated + 1
            end
        else
            local name, entries, err = fetch_hydra_source(full_path)
            if err then
                append_log("WARN", string.format("Skipping invalid JSON %s: %s", basename(full_path), err))
                errors[#errors + 1] = { file = basename(full_path), error = err }
            else
                local src_id = hash_key(key)
                local rec = {
                    id = src_id,
                    name = name,
                    path_or_url = full_path,
                    enabled = true,
                    entry_count = #entries,
                    last_updated = utc_now_iso(),
                }
                state.config.sources[#state.config.sources + 1] = rec
                existing_by_key[key] = rec
                state.cache[src_id] = {
                    loaded = true,
                    name = name,
                    entries = entries,
                    error = "",
                }
                added = added + 1
                append_log("INFO", string.format("Auto-registered local source '%s' (%d entries)", name, #entries))
            end
        end
    end

    if added > 0 or updated > 0 then
        save_config()
    end

    return {
        ok = true,
        added = added,
        updated = updated,
        errors = errors,
        sources_dir = dir,
        sources = serialize_all_sources(),
    }
end

local function ensure_initialized()
    if state.initialized then return end
    ensure_sources_dir()
    load_config()

    -- Fast non-blocking path check on startup so we never stall Steam boot
    local dm = state.config.download_manager
    if trim(dm.exe_path) == "" then
        local found = search_installed_managers_fast_paths()
        if #found > 0 then
            local first = found[1]
            state.config.download_manager = {
                id = first.id,
                name = first.name,
                exe_path = first.exe_path,
                args_template = first.args_template,
            }
            state.config.fdm_path = first.exe_path
            save_config()
        end
    end

    do_rescan_local_sources()
    state.initialized = true
end

-- ---------------------------------------------------------------------------
-- Download Launcher (FDM, IDM, JDownloader, Custom Args)
-- ---------------------------------------------------------------------------

local function validate_download_url(url)
    local cleaned = trim(url)
    if cleaned == "" then return false, "Download URL is empty." end
    local low = cleaned:lower()
    for _, scheme in ipairs(ALLOWED_SCHEMES) do
        if low:sub(1, #scheme) == scheme then
            return true, cleaned
        end
    end
    return false, "Unsupported download URL scheme."
end

local function build_arg_tokens(template, url)
    local tpl = trim(template)
    if tpl == "" then tpl = "{url}" end
    if not tpl:find("{url}", 1, true) then
        tpl = tpl .. " {url}"
    end
    local args = {}
    for tok in tpl:gmatch("%S+") do
        local stripped = strip_quotes(tok)
        local replaced = stripped:gsub("{url}", function() return url end)
        args[#args + 1] = replaced
    end
    return args
end

local function launch_manager_for_urls(urls)
    local dm = serialize_manager()
    if not dm.found then
        return {
            ok = false,
            error = string.format(
                "%s executable not found%s. Open Steam External DL -> Download Manager to search or browse for your download manager.",
                dm.name,
                dm.exe_path ~= "" and (" at " .. dm.exe_path) or ""
            ),
            fdm_path = dm.exe_path,
            manager_name = dm.name,
        }
    end

    local valid_urls = {}
    local failed = {}
    for _, u in ipairs(urls) do
        local ok_u, res_u = validate_download_url(u)
        if ok_u then
            valid_urls[#valid_urls + 1] = res_u
        else
            failed[#failed + 1] = { url = tostring(u), error = res_u }
        end
    end

    if #valid_urls == 0 then
        return {
            ok = false,
            error = (failed[1] and failed[1].error) or "No valid download URLs provided.",
            fdm_path = dm.exe_path,
            manager_name = dm.name,
        }
    end

    -- Direct silent Win32 CreateProcessA launch (0ms, no PowerShell, no terminal flash)
    if win32_ffi then
        local all_ok = true
        local last_err = nil
        for _, u in ipairs(valid_urls) do
            local arg_tokens = build_arg_tokens(dm.args_template, u)
            local ok_launch, lerr = launch_detached_ffi(dm.exe_path, arg_tokens)
            if not ok_launch then
                all_ok = false
                last_err = lerr
                break
            end
        end
        if all_ok then
            append_log("INFO", string.format("Sent %d URL(s) to %s (%s)", #valid_urls, dm.name, dm.exe_path))
            return {
                ok = true,
                sent_count = #valid_urls,
                total = #urls,
                failed = failed,
                url = valid_urls[1],
                fdm_path = dm.exe_path,
                manager_name = dm.name,
                message = #valid_urls == 1
                    and string.format("Download sent to %s.", dm.name)
                    or string.format("Sent %d download link(s) to %s.", #valid_urls, dm.name),
            }
        end
        append_log("WARN", "Direct FFI launch failed (" .. tostring(last_err) .. "); falling back to PowerShell")
    end

    local ps_lines = {
        string.format("$exe = '%s'", ps_escape_single(dm.exe_path)),
    }
    for _, u in ipairs(valid_urls) do
        local arg_tokens = build_arg_tokens(dm.args_template, u)
        local quoted_args = {}
        for _, tok in ipairs(arg_tokens) do
            quoted_args[#quoted_args + 1] = "'" .. ps_escape_single(tok) .. "'"
        end
        ps_lines[#ps_lines + 1] = string.format(
            "Start-Process -FilePath $exe -ArgumentList @(%s)",
            table.concat(quoted_args, ", ")
        )
    end
    ps_lines[#ps_lines + 1] = "Write-Output 'OK'"

    local out, err = run_powershell(table.concat(ps_lines, "; "), false)
    if err or not out or out:sub(1, 2) ~= "OK" then
        local msg = string.format("Failed to launch %s: %s", dm.name, tostring(err or out or "unknown error"))
        append_log("ERROR", msg)
        return {
            ok = false,
            error = msg,
            fdm_path = dm.exe_path,
            manager_name = dm.name,
        }
    end

    append_log("INFO", string.format("Sent %d URL(s) to %s (%s)", #valid_urls, dm.name, dm.exe_path))
    return {
        ok = true,
        sent_count = #valid_urls,
        total = #urls,
        failed = failed,
        url = valid_urls[1],
        fdm_path = dm.exe_path,
        manager_name = dm.name,
        message = #valid_urls == 1
            and string.format("Download sent to %s.", dm.name)
            or string.format("Sent %d download link(s) to %s.", #valid_urls, dm.name),
    }
end

local function probe_http_url(url, referer)
    local ref_line = ""
    if referer and trim(referer) ~= "" then
        ref_line = string.format("$req.Referer = '%s'; ", ps_escape_single(trim(referer)))
    end

    local ps = string.format(
        "$ProgressPreference='SilentlyContinue'; " ..
        "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; " ..
        "try { " ..
        "  $req = [System.Net.HttpWebRequest]::Create('%s'); " ..
        "  $req.Method = 'GET'; " ..
        "  $req.AllowAutoRedirect = $true; " ..
        "  $req.MaximumAutomaticRedirections = 10; " ..
        "  $req.Timeout = 15000; " ..
        "  $req.ReadWriteTimeout = 15000; " ..
        "  $req.UserAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'; " ..
        "  $req.Accept = '*/*'; " ..
        "  %s" ..
        "  $resp = $req.GetResponse(); " ..
        "  $out = [PSCustomObject]@{ ok=$true; resolved_url=$resp.ResponseUri.AbsoluteUri; status_code=[int]$resp.StatusCode; content_type=[string]$resp.ContentType }; " ..
        "  $resp.Close(); " ..
        "  ConvertTo-Json -InputObject $out -Compress " ..
        "} catch [System.Net.WebException] { " ..
        "  $r = $_.Exception.Response; " ..
        "  if ($r -ne $null) { " ..
        "    $out = [PSCustomObject]@{ ok=$true; resolved_url=$r.ResponseUri.AbsoluteUri; status_code=[int]$r.StatusCode; content_type=[string]$r.ContentType }; " ..
        "    $r.Close(); " ..
        "    ConvertTo-Json -InputObject $out -Compress " ..
        "  } else { " ..
        "    ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$false; error=$_.Exception.Message }) -Compress " ..
        "  } " ..
        "} catch { " ..
        "  ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$false; error=$_.Exception.Message }) -Compress " ..
        "}",
        ps_escape_single(url),
        ref_line
    )

    local out, err = run_powershell(ps, false)
    if err then
        return nil, err
    end
    local last_line = (out and out:match("([^\r\n]+)$")) or out or ""
    local decoded, derr = decode_json_safe(last_line)
    if not decoded or type(decoded) ~= "table" then
        return nil, "Failed to parse HTTP probe response: " .. tostring(derr or last_line)
    end
    if not decoded.ok then
        return nil, tostring(decoded.error or "HTTP probe failed")
    end
    return {
        resolved_url = trim(decoded.resolved_url or url),
        status_code = tonumber(decoded.status_code) or 200,
        content_type = trim(decoded.content_type or ""),
    }, nil
end

-- ---------------------------------------------------------------------------
-- Domain-Based Public REST API Resolver Registry
-- ---------------------------------------------------------------------------

local function extract_domain_and_path(url)
    local host, rest = tostring(url or ""):match("^https?://([^/%?#]+)(.*)$")
    if not host then return "", "" end
    host = host:gsub("^.*@", ""):gsub(":%d+$", ""):lower()
    if host:sub(1, 4) == "www." then
        host = host:sub(5)
    end
    local path = (rest or ""):match("^([^%?#]*)") or ""
    return host, path
end

local function http_json_request(method, url, headers)
    local header_parts = {
        "'User-Agent'='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'",
        "'Accept'='application/json'",
    }
    if type(headers) == "table" then
        for k, v in pairs(headers) do
            header_parts[#header_parts + 1] = string.format(
                "'%s'='%s'",
                ps_escape_single(k),
                ps_escape_single(v)
            )
        end
    end

    local ps = string.format(
        "$ProgressPreference='SilentlyContinue'; " ..
        "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; " ..
        "$hdrs = @{ %s }; " ..
        "try { " ..
        "  $r = Invoke-WebRequest -Uri '%s' -Method '%s' -Headers $hdrs -TimeoutSec 15 -UseBasicParsing; " ..
        "  ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$true; status=[int]$r.StatusCode; body=[string]$r.Content }) -Compress " ..
        "} catch [System.Net.WebException] { " ..
        "  $resp = $_.Exception.Response; " ..
        "  if ($resp -ne $null) { " ..
        "    $sr = New-Object System.IO.StreamReader($resp.GetResponseStream()); " ..
        "    $txt = $sr.ReadToEnd(); $sr.Close(); " ..
        "    ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$true; status=[int]$resp.StatusCode; body=$txt }) -Compress " ..
        "  } else { " ..
        "    ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$false; error=$_.Exception.Message }) -Compress " ..
        "  } " ..
        "} catch { " ..
        "  ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$false; error=$_.Exception.Message }) -Compress " ..
        "}",
        table.concat(header_parts, "; "),
        ps_escape_single(url),
        ps_escape_single(method)
    )

    local out, err = run_powershell(ps, false)
    if err then return nil, nil, err end
    local last_line = (out and out:match("([^\r\n]+)$")) or out or ""
    local env, derr = decode_json_safe(last_line)
    if not env or type(env) ~= "table" then
        return nil, nil, "Failed to parse HTTP wrapper response: " .. tostring(derr)
    end
    if not env.ok then
        return nil, nil, tostring(env.error or "HTTP request failed")
    end
    local parsed, perr = decode_json_safe(env.body or "")
    if not parsed or type(parsed) ~= "table" then
        return tonumber(env.status) or 0, nil, "Non-JSON response: " .. tostring(perr)
    end
    return tonumber(env.status) or 200, parsed, nil
end

local function resolve_pixeldrain(url)
    local _, path = extract_domain_and_path(url)
    local file_id = path:match("^/u/([%w_%-]+)/?$") or path:match("^/api/file/([%w_%-]+)/?$")
    if not file_id or file_id == "" then
        return {
            ok = false,
            resolver = "pixeldrain",
            final_url = url,
            requires_browser = true,
            error = "Unsupported Pixeldrain URL path; expected /u/<id>.",
        }
    end
    local direct_url = "https://pixeldrain.com/api/file/" .. file_id .. "?download"
    append_log("INFO", string.format("Pixeldrain resolver mapped '%s' -> '%s'", url, direct_url))
    return {
        ok = true,
        resolver = "pixeldrain",
        final_url = direct_url,
        requires_browser = false,
        error = nil,
    }
end

local function resolve_gofile(url)
    local _, path = extract_domain_and_path(url)
    local content_id = path:match("^/d/([%w_%-]+)/?$")
    if not content_id or content_id == "" then
        return {
            ok = false,
            resolver = "gofile",
            final_url = url,
            requires_browser = true,
            error = "Unsupported Gofile URL path; expected /d/<id>.",
        }
    end

    local acct_status, acct_payload, acct_err = http_json_request("POST", "https://api.gofile.io/accounts", nil)
    if acct_err or not acct_payload then
        return {
            ok = false,
            resolver = "gofile",
            final_url = url,
            requires_browser = true,
            error = "Failed to create Gofile guest token: " .. tostring(acct_err),
        }
    end

    local token = type(acct_payload.data) == "table" and trim(acct_payload.data.token or "") or ""
    if (acct_status or 500) >= 400 or acct_payload.status ~= "ok" or token == "" then
        return {
            ok = false,
            resolver = "gofile",
            final_url = url,
            requires_browser = true,
            error = string.format("Gofile accounts API did not return a guest token (HTTP %s).", tostring(acct_status)),
        }
    end

    local meta_url = "https://api.gofile.io/contents/" .. content_id
    local meta_status, meta_payload, meta_err = http_json_request("GET", meta_url, {
        Authorization = "Bearer " .. token,
    })
    if meta_err or not meta_payload then
        return {
            ok = false,
            resolver = "gofile",
            final_url = url,
            requires_browser = true,
            error = "Failed to fetch Gofile metadata: " .. tostring(meta_err),
        }
    end

    if (meta_status or 500) >= 400 or meta_payload.status ~= "ok" then
        return {
            ok = false,
            resolver = "gofile",
            final_url = url,
            requires_browser = true,
            error = string.format("Gofile API returned '%s' for content '%s'.", tostring(meta_payload.status or meta_status), content_id),
        }
    end

    local children = type(meta_payload.data) == "table" and meta_payload.data.children or nil
    local first_file = nil
    if type(children) == "table" then
        for _, child in pairs(children) do
            if type(child) == "table" and child.type == "file" and trim(child.link or "") ~= "" then
                first_file = child
                break
            end
        end
        if not first_file then
            for _, child in pairs(children) do
                if type(child) == "table" and trim(child.link or "") ~= "" then
                    first_file = child
                    break
                end
            end
        end
    end

    if not first_file then
        return {
            ok = false,
            resolver = "gofile",
            final_url = url,
            requires_browser = true,
            error = "No downloadable file found in Gofile content metadata.",
        }
    end

    local direct_link = trim(first_file.link)
    local cookie_header = "accountToken=" .. token
    append_log("INFO", string.format("Gofile resolver mapped '%s' -> '%s'", url, direct_link))
    return {
        ok = true,
        resolver = "gofile",
        final_url = direct_link,
        requires_browser = false,
        error = nil,
        auth_token = token,
        cookie = cookie_header,
        headers = {
            Authorization = "Bearer " .. token,
            Cookie = cookie_header,
        },
        filename = trim(first_file.name or ""),
    }
end

local DOMAIN_RESOLVERS = {
    ["pixeldrain.com"] = resolve_pixeldrain,
    ["gofile.io"] = resolve_gofile,
}

-- ---------------------------------------------------------------------------
-- Debrid Cloud Torrent Services (TorBox, Real-Debrid, AllDebrid)
-- ---------------------------------------------------------------------------

local function serialize_debrid()
    local d = state.config.debrid or {}
    local provider = tostring(d.provider or "none"):lower()
    if not VALID_DEBRID_PROVIDERS[provider] then provider = "none" end
    local api_key = trim(d.api_key or "")
    local top_tb_key = trim(state.config.torbox_api_key or "")
    if provider == "none" and api_key == "" and top_tb_key ~= "" then
        provider = "torbox"
        api_key = top_tb_key
    elseif provider == "torbox" and api_key == "" and top_tb_key ~= "" then
        api_key = top_tb_key
    end
    local add_only_if_cached = (d.add_only_if_cached == true) or (state.config.add_only_if_cached == true)
    return {
        provider = provider,
        api_key = api_key,
        configured = (provider ~= "none") and (api_key ~= ""),
        auto_download = d.auto_download ~= false,
        add_only_if_cached = add_only_if_cached,
    }
end

local function url_encode_simple(str)
    return (tostring(str or ""):gsub("([^%w%-_%.~])", function(c)
        return string.format("%%%02X", string.byte(c))
    end))
end

local function http_api_request(method, url, headers, body, content_type, timeout_sec)
    local req_timeout = math.max(3, tonumber(timeout_sec) or 20)
    local upper_method = tostring(method or "GET"):upper()

    -- 1. Primary: Silent Win32 FFI curl.exe (built into Windows 10/11).
    -- Avoids Millennium's in-process C++ http module (which can crash millennium.luavm64.exe
    -- with 0xC0000005 on POST/concurrent requests), preserves raw UTF-8 byte-for-byte via temp
    -- files, has zero terminal flash, and is ~8x faster than PowerShell.
    if win32_ffi then
        state.http_req_seq = (state.http_req_seq or 0) + 1
        local seq = state.http_req_seq
        local tmp_dir = get_safe_temp_dir()
        local stamp = string.format("%d_%d", os.time(), seq)
        local resp_file = normalize_win_path(fs.join(tmp_dir, "sedl_http_resp_" .. stamp .. ".tmp"))
        local req_file = nil

        local cmd_parts = {
            "curl.exe",
            "-sS",
            "-L",
            "--ssl-no-revoke",
            "--max-time", tostring(req_timeout),
            "-X", upper_method,
            "-A", quote_win_arg("steam-external-dl/1.0 (Millennium Plugin)"),
            "-H", quote_win_arg("Accept: application/json"),
            "-H", quote_win_arg("Expect:"),
        }

        if type(headers) == "table" then
            for k, v in pairs(headers) do
                local hk = tostring(k or "")
                local hv = tostring(v or "")
                if hk ~= "" then
                    cmd_parts[#cmd_parts + 1] = "-H"
                    cmd_parts[#cmd_parts + 1] = quote_win_arg(hk .. ": " .. hv)
                end
            end
        end

        if content_type and content_type ~= "" then
            cmd_parts[#cmd_parts + 1] = "-H"
            cmd_parts[#cmd_parts + 1] = quote_win_arg("Content-Type: " .. tostring(content_type))
        end

        local write_ok = true
        if body ~= nil then
            req_file = normalize_win_path(fs.join(tmp_dir, "sedl_http_req_" .. stamp .. ".tmp"))
            local rfh = io.open(req_file, "wb")
            if rfh then
                rfh:write(tostring(body))
                rfh:close()
                cmd_parts[#cmd_parts + 1] = "--data-binary"
                cmd_parts[#cmd_parts + 1] = quote_win_arg("@" .. req_file)
            else
                write_ok = false
            end
        end

        if write_ok then
            cmd_parts[#cmd_parts + 1] = "-o"
            cmd_parts[#cmd_parts + 1] = quote_win_arg(resp_file)
            cmd_parts[#cmd_parts + 1] = "-w"
            cmd_parts[#cmd_parts + 1] = '"%{http_code}"'
            cmd_parts[#cmd_parts + 1] = quote_win_arg(url)

            local cmd = table.concat(cmd_parts, " ")
            local out, cerr = run_command_silent_ffi(cmd, (req_timeout + 10) * 1000)
            if req_file then pcall(os.remove, req_file) end

            local status = tonumber(trim(out or ""):match("(%d%d%d)$") or "") or 0
            local raw_body = nil
            if is_file(resp_file) then
                raw_body = read_text_file(resp_file)
            end
            pcall(os.remove, resp_file)

            if not cerr and status >= 100 then
                if type(raw_body) ~= "string" or trim(raw_body) == "" then
                    return status, {}, nil
                end
                local parsed = decode_json_safe(raw_body)
                if type(parsed) == "table" then
                    return status, parsed, nil
                end
                return status, { raw = raw_body }, nil
            end
        else
            if req_file then pcall(os.remove, req_file) end
            pcall(os.remove, resp_file)
        end
    end

    -- 2. Fallback: Silent Win32 FFI CreateProcessA PowerShell (CREATE_NO_WINDOW, zero terminal flash)
    local header_parts = {
        "'User-Agent'='steam-external-dl/1.0 (Millennium Plugin)'",
        "'Accept'='application/json'",
    }
    if type(headers) == "table" then
        for k, v in pairs(headers) do
            header_parts[#header_parts + 1] = string.format(
                "'%s'='%s'",
                ps_escape_single(k),
                ps_escape_single(v)
            )
        end
    end

    local body_clause = ""
    if body ~= nil then
        body_clause = string.format(
            "$bodyStr = '%s'; ",
            ps_escape_single(body)
        )
    end
    local ct_clause = ""
    if content_type and content_type ~= "" then
        ct_clause = string.format(" -ContentType '%s'", ps_escape_single(content_type))
    end
    local body_arg = body ~= nil and " -Body ([System.Text.Encoding]::UTF8.GetBytes($bodyStr))" or ""

    local ps = string.format(
        "$ProgressPreference='SilentlyContinue'; " ..
        "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; " ..
        "$hdrs = @{ %s }; %s" ..
        "try { " ..
        "  $r = Invoke-WebRequest -Uri '%s' -Method '%s' -Headers $hdrs%s%s -TimeoutSec %d -UseBasicParsing; " ..
        "  if ($r.RawContentStream.CanSeek) { $r.RawContentStream.Position = 0 }; " ..
        "  $ms = New-Object System.IO.MemoryStream; " ..
        "  $r.RawContentStream.CopyTo($ms); " ..
        "  $txt = [System.Text.Encoding]::UTF8.GetString($ms.ToArray()); " ..
        "  $ms.Dispose(); " ..
        "  ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$true; status=[int]$r.StatusCode; body=$txt }) -Compress " ..
        "} catch [System.Net.WebException] { " ..
        "  $resp = $_.Exception.Response; " ..
        "  if ($resp -ne $null) { " ..
        "    $sr = New-Object System.IO.StreamReader($resp.GetResponseStream(), [System.Text.Encoding]::UTF8); " ..
        "    $txt = $sr.ReadToEnd(); $sr.Close(); " ..
        "    ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$true; status=[int]$resp.StatusCode; body=$txt }) -Compress " ..
        "  } else { " ..
        "    ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$false; error=$_.Exception.Message }) -Compress " ..
        "  } " ..
        "} catch { " ..
        "  ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$false; error=$_.Exception.Message }) -Compress " ..
        "}",
        table.concat(header_parts, "; "),
        body_clause,
        ps_escape_single(url),
        ps_escape_single(method),
        ct_clause,
        body_arg,
        req_timeout
    )

    local out, err = run_powershell(ps, false, (req_timeout + 15) * 1000)
    if err then return nil, nil, err end
    local last_line = (out and out:match("([^\r\n]+)$")) or out or ""
    local env, derr = decode_json_safe(last_line)
    if not env or type(env) ~= "table" then
        return nil, nil, "Failed to parse HTTP response: " .. tostring(derr)
    end
    if not env.ok then
        return nil, nil, tostring(env.error or "HTTP request failed")
    end
    local status = tonumber(env.status) or 200
    if not env.body or trim(env.body) == "" then
        return status, {}, nil
    end
    local parsed = decode_json_safe(env.body)
    if type(parsed) == "table" then
        return status, parsed, nil
    end
    return status, { raw = env.body }, nil
end

local function build_multipart_form(fields)
    local boundary = "----SEDLBoundary7MA4YWxkTrZu0gW"
    local chunks = {}
    for _, field in ipairs(fields) do
        chunks[#chunks + 1] = "--" .. boundary .. "\r\n"
        chunks[#chunks + 1] = string.format('Content-Disposition: form-data; name="%s"\r\n\r\n', field[1])
        chunks[#chunks + 1] = tostring(field[2]) .. "\r\n"
    end
    chunks[#chunks + 1] = "--" .. boundary .. "--\r\n"
    return table.concat(chunks), "multipart/form-data; boundary=" .. boundary
end

local function debrid_provider_label(provider)
    if provider == "torbox" then return "TorBox" end
    if provider == "realdebrid" then return "Real-Debrid" end
    if provider == "alldebrid" then return "AllDebrid" end
    return "Debrid"
end

local function torbox_test(api_key)
    local status, data, err = http_api_request("GET", "https://api.torbox.app/v1/api/user/me", {
        Authorization = "Bearer " .. api_key,
    })
    if err then return { ok = false, error = err } end
    if status >= 400 or not data or data.success == false then
        return { ok = false, error = tostring((data and (data.detail or data.error)) or ("TorBox HTTP " .. tostring(status))) }
    end
    local user = type(data.data) == "table" and data.data or {}
    local label = trim(user.email or user.customer or "Connected")
    return {
        ok = true,
        provider = "torbox",
        username = label,
        message = "Connected to TorBox (" .. label .. ").",
    }
end

local function realdebrid_test(api_key)
    local status, data, err = http_api_request("GET", "https://api.real-debrid.com/rest/1.0/user", {
        Authorization = "Bearer " .. api_key,
    })
    if err then return { ok = false, error = err } end
    if status >= 400 or not data or data.error then
        return { ok = false, error = tostring((data and data.error) or ("Real-Debrid HTTP " .. tostring(status))) }
    end
    local uname = trim(data.username or "Connected")
    local utype = trim(data.type or "")
    return {
        ok = true,
        provider = "realdebrid",
        username = uname,
        message = string.format("Connected to Real-Debrid (%s%s).", uname, utype ~= "" and (" · " .. utype) or ""),
    }
end

local function alldebrid_test(api_key)
    local status, data, err = http_api_request("GET", "https://api.alldebrid.com/v4/user?agent=steam-external-dl", {
        Authorization = "Bearer " .. api_key,
    })
    if err then return { ok = false, error = err } end
    if status >= 400 or not data or data.status ~= "success" then
        local msg = type(data and data.error) == "table" and data.error.message or ("AllDebrid HTTP " .. tostring(status))
        return { ok = false, error = tostring(msg) }
    end
    local user = type(data.data) == "table" and type(data.data.user) == "table" and data.data.user or {}
    local uname = trim(user.username or "Connected")
    return {
        ok = true,
        provider = "alldebrid",
        username = uname,
        message = "Connected to AllDebrid (" .. uname .. ").",
    }
end

local B32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"

local function base32_to_hex40(b32)
    local upper = tostring(b32 or ""):upper()
    if #upper ~= 32 then return nil end
    local bits = 0
    local bit_count = 0
    local bytes = {}
    for i = 1, 32 do
        local ch = upper:sub(i, i)
        local pos = B32_ALPHABET:find(ch, 1, true)
        if not pos then return nil end
        bits = bits * 32 + (pos - 1)
        bit_count = bit_count + 5
        while bit_count >= 8 do
            bit_count = bit_count - 8
            local div = 2 ^ bit_count
            local byte_val = math.floor(bits / div)
            bits = bits - byte_val * div
            bytes[#bytes + 1] = string.format("%02x", byte_val)
        end
    end
    if #bytes ~= 20 then return nil end
    return table.concat(bytes)
end

local function extract_btih(magnet_or_hash)
    local raw = trim(magnet_or_hash or "")
    if raw == "" then return nil end

    -- 1. Raw 40-char hex hash
    if #raw == 40 and raw:match("^[0-9a-fA-F]+$") then
        return raw:lower()
    end

    -- 2. Raw 32-char base32 hash
    if #raw == 32 and raw:match("^[A-Za-z2-7]+$") then
        return base32_to_hex40(raw)
    end

    -- 3. Magnet URI (decode %xx first if present)
    local decoded = raw:gsub("%%(%x%x)", function(hex)
        return string.char(tonumber(hex, 16))
    end)
    local low = decoded:lower()
    local s, e = low:find("urn:btih:", 1, true)
    if not e then return nil end

    local rest = decoded:sub(e + 1)
    local hex40 = rest:match("^([0-9a-fA-F]+)")
    if hex40 and #hex40 == 40 then
        return hex40:lower()
    end
    local b32 = rest:match("^([A-Za-z2-7]+)")
    if b32 and #b32 == 32 then
        return base32_to_hex40(b32)
    end
    return nil
end

local TORBOX_CACHE_TTL_SECONDS = 45 * 60 -- 45 minutes
local TORBOX_CACHE_BATCH_SIZE = 100

local function get_torbox_api_key_for_cache()
    local top_key = trim(state.config.torbox_api_key or "")
    if top_key ~= "" then return top_key end
    local d = serialize_debrid()
    if d.provider == "torbox" and d.api_key ~= "" then
        return d.api_key
    end
    return ""
end

local function check_torbox_cached_lua(items, api_key)
    local clean_key = trim(api_key or "")
    if clean_key == "" or type(items) ~= "table" or #items == 0 then
        return {}
    end

    local unique = {}
    local seen = {}
    for _, raw in ipairs(items) do
        local h = extract_btih(raw)
        if h and not seen[h] then
            seen[h] = true
            unique[#unique + 1] = h
        end
    end
    if #unique == 0 then
        return {}
    end

    state.torbox_cache_store = state.torbox_cache_store or {}
    local key_tag = clean_key:sub(-8)
    local now = os.time()
    local result = {}
    local to_fetch = {}

    for _, h in ipairs(unique) do
        local cache_k = key_tag .. ":" .. h
        local cached = state.torbox_cache_store[cache_k]
        if cached and (cached.expires_at or 0) > now then
            result[h] = cached.value == true
        else
            to_fetch[#to_fetch + 1] = h
        end
    end

    if #to_fetch == 0 then
        return result
    end

    -- Query TorBox in batches of 100 hashes
    for start_idx = 1, #to_fetch, TORBOX_CACHE_BATCH_SIZE do
        local batch = {}
        local end_idx = math.min(#to_fetch, start_idx + TORBOX_CACHE_BATCH_SIZE - 1)
        for i = start_idx, end_idx do
            batch[#batch + 1] = to_fetch[i]
        end

        local req_body = json.encode({ hashes = batch })
        local status, data, err = http_api_request(
            "POST",
            "https://api.torbox.app/v1/api/torrents/checkcached?format=object",
            { Authorization = "Bearer " .. clean_key },
            req_body,
            "application/json",
            12
        )

        if err or (status and status >= 400) or type(data) ~= "table" or data.success == false then
            append_log("WARN", string.format("TorBox checkcached batch failed (HTTP %s): %s", tostring(status), tostring(err or (data and data.detail) or "invalid response")))
            return result
        end

        local batch_map = {}
        for _, h in ipairs(batch) do
            batch_map[h] = false
        end

        local payload_data = data.data
        if type(payload_data) == "table" then
            -- Handle both object format ({ "<hash>": {...} }) and defensive array format
            for k, v in pairs(payload_data) do
                if type(k) == "string" then
                    local norm_k = trim(k):lower()
                    if batch_map[norm_k] ~= nil then
                        batch_map[norm_k] = (v ~= nil and v ~= false)
                    end
                elseif type(v) == "table" and type(v.hash) == "string" then
                    local norm_k = trim(v.hash):lower()
                    if batch_map[norm_k] ~= nil then
                        batch_map[norm_k] = true
                    end
                elseif type(v) == "string" then
                    local norm_k = trim(v):lower()
                    if batch_map[norm_k] ~= nil then
                        batch_map[norm_k] = true
                    end
                end
            end
        end

        local expires_at = os.time() + TORBOX_CACHE_TTL_SECONDS
        for _, h in ipairs(batch) do
            local val = batch_map[h] == true
            state.torbox_cache_store[key_tag .. ":" .. h] = { value = val, expires_at = expires_at }
            result[h] = val
        end
    end

    return result
end

local function torbox_add(api_key, magnet, add_only_if_cached)
    if magnet:lower():sub(1, 7) ~= "magnet:" then
        return nil, "TorBox createtorrent expects a magnet: link (this entry appears to be a .torrent URL)."
    end
    local fields = {
        { "magnet", magnet },
        { "seed", "1" },
        { "allow_zip", "true" },
    }
    if add_only_if_cached then
        fields[#fields + 1] = { "add_only_if_cached", "true" }
    end
    local body, ct = build_multipart_form(fields)
    local status, data, err = http_api_request(
        "POST",
        "https://api.torbox.app/v1/api/torrents/createtorrent",
        { Authorization = "Bearer " .. api_key },
        body,
        ct,
        30
    )
    if err then return nil, err end
    if status >= 400 or not data or data.success == false then
        return nil, tostring((data and (data.detail or data.error)) or ("TorBox HTTP " .. tostring(status)))
    end
    local d = type(data.data) == "table" and data.data or {}
    local tid = tostring(d.torrent_id or d.queued_id or d.id or "")
    if tid == "" then
        return nil, tostring(data.detail or "TorBox did not return a torrent_id.")
    end
    return {
        job_id = tid,
        status = trim(data.detail or "queued"),
        cached = tostring(data.detail or ""):lower():find("cached", 1, true) ~= nil,
    }, nil
end

local function torbox_status(api_key, job_id)
    local url = "https://api.torbox.app/v1/api/torrents/mylist?bypass_cache=true&id=" .. url_encode_simple(job_id)
    local status, data, err = http_api_request("GET", url, {
        Authorization = "Bearer " .. api_key,
    })
    if err then return nil, err end
    if status >= 400 or not data or data.success == false then
        return nil, tostring((data and (data.detail or data.error)) or ("TorBox HTTP " .. tostring(status)))
    end
    local item = data.data
    if type(item) == "table" and item[1] then
        item = item[1]
    end
    if type(item) ~= "table" then
        return nil, "Torrent not found on TorBox (id=" .. tostring(job_id) .. ")."
    end
    local raw_prog = tonumber(item.progress) or 0
    local pct = raw_prog <= 1.0 and (raw_prog * 100.0) or raw_prog
    if pct > 100 then pct = 100 end
    local state_str = trim(item.download_state or "downloading")
    local state_low = state_str:lower()

    -- TorBox files are only downloadable via requestdl once download_present == true.
    -- During "uploading" / "processing" / "checking", download_finished may already be true
    -- while files are still transferring to TorBox's CDN (calling requestdl then returns HTTP 500).
    local is_still_transferring = (state_low == "uploading")
        or (state_low == "checking")
        or (state_low == "checkingresumedata")
        or (state_low == "metadl")
        or (state_low == "processing")

    local ready = (item.download_present == true) and (not is_still_transferring)
    if (item.download_finished == true) and (not ready) then
        state_str = "Transferring to TorBox CDN..."
    end
    if ready and pct < 100 then pct = 100 end
    local files_list = type(item.files) == "table" and item.files or {}
    return {
        ok = true,
        provider = "torbox",
        job_id = tostring(item.id or job_id),
        name = trim(item.name or "TorBox Torrent"),
        status = state_str,
        progress = math.floor(pct * 10 + 0.5) / 10,
        speed_bps = tonumber(item.download_speed) or 0,
        seeders = tonumber(item.seeds) or 0,
        size_bytes = tonumber(item.size) or 0,
        ready = ready,
        download_present = item.download_present == true,
        file_count = #files_list,
        files = files_list,
    }, nil
end

local function torbox_request_zip_link(api_key, job_id)
    local zip_url = string.format(
        "https://api.torbox.app/v1/api/torrents/requestdl?token=%s&torrent_id=%s&zip_link=true",
        url_encode_simple(api_key),
        url_encode_simple(job_id)
    )

    local last_err = nil
    for attempt = 1, 3 do
        append_log("INFO", string.format("Requesting TorBox zip link for torrent_id=%s (attempt %d/3)...", tostring(job_id), attempt))
        local status, data, err = http_api_request("GET", zip_url, {
            Authorization = "Bearer " .. api_key,
        }, nil, nil, 120)

        if not err and status and status < 400 and type(data) == "table" and data.success ~= false and type(data.data) == "string" and trim(data.data) ~= "" then
            append_log("INFO", string.format("TorBox zip link ready for torrent_id=%s", tostring(job_id)))
            return trim(data.data), nil
        end

        local detail = ""
        if type(data) == "table" then
            detail = trim(data.detail or data.message or data.error or data.raw or "")
        end
        last_err = err or (detail ~= "" and detail) or ("TorBox zip request HTTP " .. tostring(status))
        append_log("WARN", string.format("TorBox zip attempt %d/3 for torrent_id=%s (HTTP %s): %s", attempt, tostring(job_id), tostring(status), tostring(last_err)))

        local low_err = tostring(last_err):lower()
        local retryable = (status == 202 or status == 408 or status == 429 or status == 500 or status == 502 or status == 503 or status == 504)
            or low_err:find("prepar", 1, true) ~= nil
            or low_err:find("zip", 1, true) ~= nil
            or low_err:find("timeout", 1, true) ~= nil
            or low_err:find("timed out", 1, true) ~= nil

        if not retryable or attempt >= 3 then
            break
        end

        -- Brief silent wait between zip retries
        if win32_ffi then
            run_command_silent_ffi("powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden -Command Start-Sleep -Seconds 3", 6000)
        end
    end

    return nil, last_err or "TorBox failed to generate a zip link."
end

local function torbox_build_permalink(api_key, job_id, file_id, zip_link)
    if zip_link then
        return string.format(
            "https://api.torbox.app/v1/api/torrents/requestdl?token=%s&torrent_id=%s&zip_link=true&redirect=true",
            url_encode_simple(api_key),
            url_encode_simple(job_id)
        )
    end
    return string.format(
        "https://api.torbox.app/v1/api/torrents/requestdl?token=%s&torrent_id=%s&file_id=%s&redirect=true",
        url_encode_simple(api_key),
        url_encode_simple(job_id),
        url_encode_simple(tostring(file_id))
    )
end

local function torbox_get_download_urls(api_key, job_id)
    -- Inspect torrent files first to decide single-file direct link vs multi-file zip
    local info, ierr = torbox_status(api_key, job_id)
    if info and not info.ready then
        return nil, string.format("TorBox torrent is still '%s' — waiting for files to finish transferring to CDN.", tostring(info.status))
    end
    local files = (info and type(info.files) == "table") and info.files or {}

    -- Single-file torrent: return redirect=true permalink so FDM always receives a fresh
    -- presigned token bound to FDM's own IP (prevents BAD_TOKEN / Invalid Presigned Token)
    if #files == 1 and type(files[1]) == "table" and files[1].id ~= nil then
        local permalink = torbox_build_permalink(api_key, job_id, files[1].id, false)
        append_log("INFO", string.format("Using TorBox single-file redirect permalink for torrent_id=%s", tostring(job_id)))
        return { permalink }, nil
    end

    -- Multi-file torrent: pre-warm/verify zip generation via zip_link=true first (120s timeout + retries),
    -- then hand FDM the redirect=true zip permalink so FDM gets a fresh, IP-matched presigned token
    local zipped_url, zerr = torbox_request_zip_link(api_key, job_id)
    if zipped_url then
        local zip_permalink = torbox_build_permalink(api_key, job_id, nil, true)
        append_log("INFO", string.format("Using TorBox zipped redirect permalink for torrent_id=%s", tostring(job_id)))
        return { zip_permalink }, nil
    end

    -- If TorBox zip server returns HTTP 500 or declines zip_link, fall back to individual file redirect permalinks (up to 30 files)
    if #files > 1 and #files <= 30 then
        append_log("WARN", string.format("TorBox zip_link unavailable (%s); falling back to %d individual file redirect permalink(s).", tostring(zerr), #files))
        local all_urls = {}
        for _, f in ipairs(files) do
            if type(f) == "table" and f.id ~= nil then
                all_urls[#all_urls + 1] = torbox_build_permalink(api_key, job_id, f.id, false)
            end
        end
        if #all_urls > 0 then
            return all_urls, nil
        end
    end

    return nil, string.format(
        "%s (%d files — TorBox may still be processing this torrent or it exceeds TorBox's zip limit; retry in a moment or download from TorBox dashboard).",
        tostring(zerr or ierr or "TorBox failed to generate a zipped download link"),
        #files
    )
end

local function realdebrid_add(api_key, magnet)
    local status, data, err = http_api_request(
        "POST",
        "https://api.real-debrid.com/rest/1.0/torrents/addMagnet",
        { Authorization = "Bearer " .. api_key },
        "magnet=" .. url_encode_simple(magnet),
        "application/x-www-form-urlencoded"
    )
    if err then return nil, err end
    if status >= 400 or not data or not data.id then
        return nil, tostring((data and data.error) or ("Real-Debrid HTTP " .. tostring(status)))
    end
    local tid = tostring(data.id)
    -- Select all files so Real-Debrid starts cloud download / cache check immediately
    local s_status, s_data, s_err = http_api_request(
        "POST",
        "https://api.real-debrid.com/rest/1.0/torrents/selectFiles/" .. url_encode_simple(tid),
        { Authorization = "Bearer " .. api_key },
        "files=all",
        "application/x-www-form-urlencoded"
    )
    if s_err or (s_status and s_status >= 400) then
        append_log("WARN", "Real-Debrid selectFiles warning: " .. tostring(s_err or (s_data and s_data.error) or s_status))
    end
    return { job_id = tid, status = "queued", cached = false }, nil
end

local function realdebrid_status(api_key, job_id)
    local url = "https://api.real-debrid.com/rest/1.0/torrents/info/" .. url_encode_simple(job_id)
    local status, data, err = http_api_request("GET", url, {
        Authorization = "Bearer " .. api_key,
    })
    if err then return nil, err end
    if status >= 400 or not data or data.error then
        return nil, tostring((data and data.error) or ("Real-Debrid HTTP " .. tostring(status)))
    end
    local st = trim(data.status or "downloading")
    local links = type(data.links) == "table" and data.links or {}
    local ready = (st == "downloaded") and (#links > 0)
    return {
        ok = true,
        provider = "realdebrid",
        job_id = tostring(data.id or job_id),
        name = trim(data.filename or "Real-Debrid Torrent"),
        status = st,
        progress = tonumber(data.progress) or (ready and 100 or 0),
        speed_bps = tonumber(data.speed) or 0,
        seeders = tonumber(data.seeders) or 0,
        size_bytes = tonumber(data.bytes) or 0,
        ready = ready,
        links = links,
    }, nil
end

local function realdebrid_get_download_urls(api_key, job_id)
    local info, ierr = realdebrid_status(api_key, job_id)
    if not info then return nil, ierr end
    if not info.ready or #info.links == 0 then
        return nil, "Torrent is not finished on Real-Debrid yet."
    end
    local direct_urls = {}
    for _, wrapped in ipairs(info.links) do
        local u_status, u_data, u_err = http_api_request(
            "POST",
            "https://api.real-debrid.com/rest/1.0/unrestrict/link",
            { Authorization = "Bearer " .. api_key },
            "link=" .. url_encode_simple(wrapped),
            "application/x-www-form-urlencoded"
        )
        if not u_err and u_status and u_status < 400 and type(u_data) == "table" and trim(u_data.download or "") ~= "" then
            direct_urls[#direct_urls + 1] = trim(u_data.download)
        end
    end
    if #direct_urls == 0 then
        return nil, "Failed to unrestrict links from Real-Debrid."
    end
    return direct_urls, nil
end

local function alldebrid_add(api_key, magnet)
    local status, data, err = http_api_request(
        "POST",
        "https://api.alldebrid.com/v4/magnet/upload?agent=steam-external-dl",
        { Authorization = "Bearer " .. api_key },
        "magnets[]=" .. url_encode_simple(magnet),
        "application/x-www-form-urlencoded"
    )
    if err then return nil, err end
    if status >= 400 or not data or data.status ~= "success" then
        local msg = type(data and data.error) == "table" and data.error.message or ("AllDebrid HTTP " .. tostring(status))
        return nil, tostring(msg)
    end
    local magnets = type(data.data) == "table" and data.data.magnets or {}
    local first = type(magnets) == "table" and magnets[1] or nil
    if not first or not first.id then
        return nil, "AllDebrid did not return a magnet ID."
    end
    return {
        job_id = tostring(first.id),
        status = first.ready and "ready" or "downloading",
        cached = first.ready == true,
    }, nil
end

local function alldebrid_status(api_key, job_id)
    local url = "https://api.alldebrid.com/v4/magnet/status?agent=steam-external-dl&id=" .. url_encode_simple(job_id)
    local status, data, err = http_api_request("GET", url, {
        Authorization = "Bearer " .. api_key,
    })
    if err then return nil, err end
    if status >= 400 or not data or data.status ~= "success" then
        local msg = type(data and data.error) == "table" and data.error.message or ("AllDebrid HTTP " .. tostring(status))
        return nil, tostring(msg)
    end
    local m = type(data.data) == "table" and data.data.magnets or nil
    if type(m) == "table" and m[1] then m = m[1] end
    if type(m) ~= "table" then
        return nil, "Magnet not found on AllDebrid."
    end
    local size_b = tonumber(m.size) or 0
    local dl_b = tonumber(m.downloaded) or 0
    local code = tonumber(m.statusCode) or 0
    local ready = (code == 4)
    local pct = ready and 100 or (size_b > 0 and math.min(100, (dl_b / size_b) * 100) or 0)
    local raw_links = {}
    if type(m.links) == "table" then
        for _, l in ipairs(m.links) do
            if type(l) == "table" and trim(l.link or "") ~= "" then
                raw_links[#raw_links + 1] = trim(l.link)
            elseif type(l) == "string" and trim(l) ~= "" then
                raw_links[#raw_links + 1] = trim(l)
            end
        end
    end
    return {
        ok = true,
        provider = "alldebrid",
        job_id = tostring(m.id or job_id),
        name = trim(m.filename or "AllDebrid Magnet"),
        status = trim(m.status or (ready and "Ready" or "Downloading")),
        progress = math.floor(pct * 10 + 0.5) / 10,
        speed_bps = tonumber(m.downloadSpeed) or 0,
        seeders = tonumber(m.seeders) or 0,
        size_bytes = size_b,
        ready = ready,
        links = raw_links,
    }, nil
end

local function alldebrid_get_download_urls(api_key, job_id)
    local info, ierr = alldebrid_status(api_key, job_id)
    if not info then return nil, ierr end
    if not info.ready or #info.links == 0 then
        return nil, "Magnet is not ready on AllDebrid yet."
    end
    local direct_urls = {}
    for _, raw_link in ipairs(info.links) do
        local u_status, u_data, u_err = http_api_request(
            "POST",
            "https://api.alldebrid.com/v4/link/unlock?agent=steam-external-dl",
            { Authorization = "Bearer " .. api_key },
            "link=" .. url_encode_simple(raw_link),
            "application/x-www-form-urlencoded"
        )
        if not u_err and u_status and u_status < 400 and type(u_data) == "table" and u_data.status == "success" then
            local unlocked = type(u_data.data) == "table" and trim(u_data.data.link or "") or ""
            if unlocked ~= "" then
                direct_urls[#direct_urls + 1] = unlocked
            end
        end
    end
    if #direct_urls == 0 then
        return nil, "Failed to unlock download links on AllDebrid."
    end
    return direct_urls, nil
end

-- ---------------------------------------------------------------------------
-- Native Windows File Dialogs
-- ---------------------------------------------------------------------------

local function open_file_dialog(title, filter, initial_dir, multi_select)
    local init_clause = ""
    if initial_dir and initial_dir ~= "" then
        init_clause = string.format(
            "if (Test-Path '%s' -PathType Container) { $dlg.InitialDirectory = '%s' }; ",
            ps_escape_single(initial_dir),
            ps_escape_single(initial_dir)
        )
    end
    local ps = string.format(
        "Add-Type -AssemblyName System.Windows.Forms; " ..
        "$dlg = New-Object System.Windows.Forms.OpenFileDialog; " ..
        "$dlg.Title = '%s'; " ..
        "$dlg.Filter = '%s'; " ..
        "$dlg.Multiselect = %s; " ..
        "%s" ..
        "$owner = New-Object System.Windows.Forms.Form; " ..
        "$owner.TopMost = $true; $owner.StartPosition = 'CenterScreen'; " ..
        "if ($dlg.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) { " ..
        "  if ($dlg.Multiselect) { ConvertTo-Json -InputObject @($dlg.FileNames) -Compress } " ..
        "  else { ConvertTo-Json -InputObject @($dlg.FileName) -Compress } " ..
        "} else { '[]' }; " ..
        "$owner.Dispose()",
        ps_escape_single(title),
        ps_escape_single(filter),
        multi_select and "$true" or "$false",
        init_clause
    )

    local out, err = run_powershell(ps, true)
    if err then
        return nil, err
    end
    if not out or out == "" then
        return {}, nil
    end
    local last_line = out:match("([^\r\n]+)$") or out
    local decoded = decode_json_safe(last_line)
    if type(decoded) == "string" and decoded ~= "" then
        return { normalize_win_path(decoded) }, nil
    elseif type(decoded) == "table" then
        local paths = {}
        for _, p in ipairs(decoded) do
            if type(p) == "string" and trim(p) ~= "" then
                paths[#paths + 1] = normalize_win_path(p)
            end
        end
        return paths, nil
    end
    return {}, nil
end

local function open_folder_dialog(title, initial_dir)
    local init_clause = ""
    if initial_dir and initial_dir ~= "" then
        init_clause = string.format(
            "if (Test-Path '%s' -PathType Container) { $dlg.SelectedPath = '%s' }; ",
            ps_escape_single(initial_dir),
            ps_escape_single(initial_dir)
        )
    end
    local ps = string.format(
        "Add-Type -AssemblyName System.Windows.Forms; " ..
        "$dlg = New-Object System.Windows.Forms.FolderBrowserDialog; " ..
        "$dlg.Description = '%s'; " ..
        "$dlg.ShowNewFolderButton = $true; " ..
        "%s" ..
        "$owner = New-Object System.Windows.Forms.Form; " ..
        "$owner.TopMost = $true; $owner.StartPosition = 'CenterScreen'; " ..
        "if ($dlg.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) { " ..
        "  ConvertTo-Json -InputObject $dlg.SelectedPath -Compress " ..
        "} else { '\"\"' }; " ..
        "$owner.Dispose()",
        ps_escape_single(title or "Select Download Folder"),
        init_clause
    )

    local out, err = run_powershell(ps, true)
    if err then
        return nil, err
    end
    if not out or out == "" then
        return "", nil
    end
    local last_line = out:match("([^\r\n]+)$") or out
    local decoded = decode_json_safe(last_line)
    if type(decoded) == "string" then
        return normalize_win_path(decoded), nil
    end
    return "", nil
end

-- ---------------------------------------------------------------------------
-- GitHub Release Update Checker & Auto-Updater
-- ---------------------------------------------------------------------------

local function get_plugin_version()
    local manifest_path = normalize_win_path(fs.join(get_plugin_dir(), "plugin.json"))
    local raw = read_text_file(manifest_path)
    if raw and raw ~= "" then
        local parsed = decode_json_safe(raw)
        if type(parsed) == "table" and trim(parsed.version or "") ~= "" then
            return trim(parsed.version)
        end
    end
    return "3.0.0"
end

local function parse_semver_parts(ver)
    local cleaned = trim(tostring(ver or "")):gsub("^[vV]", "")
    -- Strip pre-release/build suffix for numeric core comparison
    local core = cleaned:match("^([0-9%.]+)") or cleaned
    local parts = {}
    for num in core:gmatch("%d+") do
        parts[#parts + 1] = tonumber(num) or 0
    end
    while #parts < 3 do
        parts[#parts + 1] = 0
    end
    return parts, cleaned
end

local function compare_semver(a, b)
    local pa = parse_semver_parts(a)
    local pb = parse_semver_parts(b)
    local n = math.max(#pa, #pb)
    for i = 1, n do
        local va = pa[i] or 0
        local vb = pb[i] or 0
        if va > vb then return 1 end
        if va < vb then return -1 end
    end
    return 0
end

local file_has_zip_magic -- forward declaration (defined in archive helpers below)

local function is_allowed_github_update_url(url)
    local low = trim(url or ""):lower()
    local repo_low = GITHUB_REPO:lower()
    local gh_prefix = "https://github.com/" .. repo_low .. "/"
    local api_prefix = "https://api.github.com/repos/" .. repo_low .. "/"
    local codeload_prefix = "https://codeload.github.com/" .. repo_low .. "/"
    return low:sub(1, #gh_prefix) == gh_prefix
        or low:sub(1, #api_prefix) == api_prefix
        or low:sub(1, #codeload_prefix) == codeload_prefix
        or low:sub(1, 38) == "https://objects.githubusercontent.com/"
        or low:sub(1, 45) == "https://release-assets.githubusercontent.com/"
end

local function fetch_latest_github_release(force)
    local now = os.time()
    local current_ver = get_plugin_version()
    if (not force) and type(state.update_check_cache) == "table" and (state.update_check_cache.expires_at or 0) > now then
        local cached = state.update_check_cache.result
        if type(cached) == "table" then
            cached.current_version = current_ver
            cached.update_available = compare_semver(cached.latest_version or current_ver, current_ver) > 0
            return cached
        end
    end

    local status, data, err = http_api_request(
        "GET",
        GITHUB_RELEASES_API,
        {
            ["Accept"] = "application/vnd.github+json",
            ["X-GitHub-Api-Version"] = "2022-11-28",
        },
        nil,
        nil,
        12
    )

    if err then
        return {
            ok = false,
            repo = GITHUB_REPO,
            repo_url = GITHUB_REPO_URL,
            current_version = current_ver,
            update_available = false,
            error = "Could not reach GitHub Releases: " .. sanitize_utf8(tostring(err)),
        }
    end

    if status == 404 then
        return {
            ok = true,
            repo = GITHUB_REPO,
            repo_url = GITHUB_REPO_URL,
            current_version = current_ver,
            latest_version = current_ver,
            update_available = false,
            release_url = GITHUB_REPO_URL .. "/releases",
            message = "No GitHub releases published yet.",
        }
    end

    if (status and status >= 400) or type(data) ~= "table" then
        local msg = type(data) == "table" and trim(data.message or "") or ("GitHub HTTP " .. tostring(status))
        return {
            ok = false,
            repo = GITHUB_REPO,
            repo_url = GITHUB_REPO_URL,
            current_version = current_ver,
            update_available = false,
            error = sanitize_utf8(msg ~= "" and msg or ("GitHub HTTP " .. tostring(status))),
        }
    end

    local tag_name = trim(data.tag_name or "")
    local latest_ver = tag_name:gsub("^[vV]", "")
    if latest_ver == "" then
        latest_ver = current_ver
    end

    local download_url = ""
    local asset_name = ""
    local asset_size = 0
    if type(data.assets) == "table" then
        for _, asset in ipairs(data.assets) do
            if type(asset) == "table" then
                local aname = trim(asset.name or "")
                local aurl = trim(asset.browser_download_url or "")
                if aurl ~= "" and aname:lower():sub(-4) == ".zip" then
                    download_url = aurl
                    asset_name = aname
                    asset_size = tonumber(asset.size) or 0
                    break
                end
            end
        end
    end
    if download_url == "" and trim(data.zipball_url or "") ~= "" then
        download_url = trim(data.zipball_url)
        asset_name = "source.zip"
    end

    local notes = sanitize_utf8(trim(data.body or ""))
    if #notes > 1200 then
        notes = notes:sub(1, 1200) .. "..."
    end

    local result = {
        ok = true,
        repo = GITHUB_REPO,
        repo_url = GITHUB_REPO_URL,
        current_version = current_ver,
        latest_version = latest_ver,
        tag_name = tag_name,
        update_available = compare_semver(latest_ver, current_ver) > 0,
        release_name = sanitize_utf8(trim(data.name or tag_name or ("v" .. latest_ver))),
        release_notes = notes,
        release_url = trim(data.html_url or (GITHUB_REPO_URL .. "/releases")),
        download_url = download_url,
        asset_name = sanitize_utf8(asset_name),
        asset_size = asset_size,
        published_at = trim(data.published_at or ""),
    }

    state.update_check_cache = {
        expires_at = now + UPDATE_CHECK_TTL_SECONDS,
        result = result,
    }
    return result
end

function check_plugin_update(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local force = to_bool(args.force, false)
    local res = fetch_latest_github_release(force)
    return json.encode(res)
end

function install_plugin_update(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local check = fetch_latest_github_release(true)
    if not check.ok then
        return json.encode({ ok = false, error = check.error or "Failed to fetch latest release from GitHub." })
    end

    local dl_url = trim(args.download_url or check.download_url or "")
    if dl_url == "" then
        return json.encode({ ok = false, error = "Latest GitHub release does not have a downloadable .zip archive." })
    end
    if not is_allowed_github_update_url(dl_url) then
        return json.encode({ ok = false, error = "Blocked untrusted update download URL." })
    end

    local plugin_dir = normalize_win_path(get_plugin_dir())
    local stamp = tostring(os.time())
    local work_dir = normalize_win_path(fs.join(plugin_dir, ".sedl_update_tmp_" .. stamp))
    pcall(fs.create_directories, work_dir)
    if not is_dir(work_dir) then
        work_dir = get_safe_temp_dir()
    end
    local zip_path = normalize_win_path(fs.join(work_dir, "release.zip"))
    local stage_dir = normalize_win_path(fs.join(work_dir, "stage"))
    local ps_file = normalize_win_path(fs.join(work_dir, "apply.ps1"))
    local res_file = normalize_win_path(fs.join(work_dir, "result.json"))

    append_log("INFO", string.format("Downloading plugin update v%s from %s", tostring(check.latest_version), dl_url))

    -- 1. Download release zip cleanly via silent curl.exe (or PowerShell fallback)
    local dl_ok = false
    local dl_err = nil
    if win32_ffi then
        local cmd = string.format(
            'curl.exe -sSL --ssl-no-revoke --max-time 180 -A %s -o %s -w "%%{http_code}" %s',
            quote_win_arg("steam-external-dl/" .. tostring(check.current_version)),
            quote_win_arg(zip_path),
            quote_win_arg(dl_url)
        )
        local out, cerr = run_command_silent_ffi(cmd, 190000)
        local code = tonumber(trim(out or ""):match("(%d%d%d)$") or "") or 0
        if not cerr and code >= 200 and code < 300 and is_file(zip_path) and file_has_zip_magic(zip_path) then
            dl_ok = true
        else
            dl_err = cerr or ("GitHub download failed (HTTP " .. tostring(code) .. ")")
            pcall(os.remove, zip_path)
        end
    end

    if not dl_ok then
        local ps_dl = string.format(
            "$ProgressPreference='SilentlyContinue'; [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; " ..
            "try { Invoke-WebRequest -Uri '%s' -OutFile '%s' -TimeoutSec 180 -UseBasicParsing -Headers @{'User-Agent'='steam-external-dl'}; Write-Output 'OK' } " ..
            "catch { Write-Output ('ERR:' + $_.Exception.Message) }",
            ps_escape_single(dl_url),
            ps_escape_single(zip_path)
        )
        local out, perr = run_powershell(ps_dl, false, 190000)
        if not perr and out and out:sub(1, 2) == "OK" and is_file(zip_path) and file_has_zip_magic(zip_path) then
            dl_ok = true
        else
            pcall(os.remove, zip_path)
            return json.encode({
                ok = false,
                error = sanitize_utf8(tostring(dl_err or perr or (out and out:gsub("^ERR:", "")) or "Failed to download update zip.")),
            })
        end
    end

    -- 2. Write a standalone .ps1 script using .NET ZipFile (never calls Expand-Archive/Write-Progress,
    --    zero -EncodedCommand length/encoding bugs, writes JSON result directly to result.json,
    --    and strictly preserves config.json, sources/, and logs).
    local ps_lines = {
        "$ErrorActionPreference = 'Stop'",
        "$ProgressPreference = 'SilentlyContinue'",
        string.format("$zip = '%s'", ps_escape_single(zip_path)),
        string.format("$stage = '%s'", ps_escape_single(stage_dir)),
        string.format("$target = '%s'", ps_escape_single(plugin_dir)),
        string.format("$resFile = '%s'", ps_escape_single(res_file)),
        "$cfgPath = Join-Path $target 'config.json'",
        "$cfgBak = Join-Path $target 'config.json.update.bak'",
        "$utf8 = New-Object System.Text.UTF8Encoding($false)",
        "try {",
        "  if (Test-Path -LiteralPath $cfgPath) { Copy-Item -LiteralPath $cfgPath -Destination $cfgBak -Force }",
        "  if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }",
        "  Add-Type -AssemblyName System.IO.Compression.FileSystem",
        "  [System.IO.Compression.ZipFile]::ExtractToDirectory($zip, $stage)",
        "  $manifest = Get-ChildItem -LiteralPath $stage -Filter 'plugin.json' -Recurse -File -Force | Sort-Object { $_.FullName.Length } | Select-Object -First 1",
        "  if (-not $manifest) { throw 'Release archive is missing plugin.json.' }",
        "  $root = $manifest.DirectoryName",
        "  $copied = 0",
        "  $skippedLocked = 0",
        "  $manifestItem = $null",
        "  $allFiles = @(Get-ChildItem -LiteralPath $root -Recurse -File -Force)",
        "  foreach ($f in $allFiles) {",
        "    $rel = $f.FullName.Substring($root.Length).TrimStart('\\', '/')",
        "    $relLow = $rel.ToLowerInvariant().Replace('/', '\\')",
        "    if ($relLow -eq 'config.json' -or $relLow -like 'config.json.*' -or $relLow -like 'sources\\*' -or $relLow -like 'node_modules\\*' -or $relLow -like '*.log' -or $relLow -like '.git\\*' -or $relLow -like '.sedl_update_tmp*') { continue }",
        "    if ($relLow -eq 'plugin.json') { $manifestItem = $f; continue }",
        "    $dest = Join-Path $target $rel",
        "    $destDir = Split-Path -Parent $dest",
        "    if (-not (Test-Path -LiteralPath $destDir)) { New-Item -ItemType Directory -Path $destDir -Force | Out-Null }",
        "    try { Copy-Item -LiteralPath $f.FullName -Destination $dest -Force; $copied++ }",
        "    catch { if ($relLow -eq 'aria2c.exe' -or $relLow -eq 'hz.exe') { $skippedLocked++ } else { throw } }",
        "  }",
        "  if ($manifestItem) {",
        "    Copy-Item -LiteralPath $manifestItem.FullName -Destination (Join-Path $target 'plugin.json') -Force",
        "    $copied++",
        "  }",
        "  if (Test-Path -LiteralPath $cfgBak) {",
        "    if (-not (Test-Path -LiteralPath $cfgPath) -or (Get-Item -LiteralPath $cfgPath).Length -eq 0) { Copy-Item -LiteralPath $cfgBak -Destination $cfgPath -Force }",
        "    Remove-Item -LiteralPath $cfgBak -Force -ErrorAction SilentlyContinue",
        "  }",
        "  $jsonOut = ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$true; copied=$copied; skipped_locked=$skippedLocked }) -Compress",
        "  [System.IO.File]::WriteAllText($resFile, $jsonOut, $utf8)",
        "} catch {",
        "  if (Test-Path -LiteralPath $cfgBak) {",
        "    if (-not (Test-Path -LiteralPath $cfgPath) -or (Get-Item -LiteralPath $cfgPath).Length -eq 0) { Copy-Item -LiteralPath $cfgBak -Destination $cfgPath -Force }",
        "    Remove-Item -LiteralPath $cfgBak -Force -ErrorAction SilentlyContinue",
        "  }",
        "  $jsonOut = ConvertTo-Json -InputObject ([PSCustomObject]@{ ok=$false; error=[string]$_.Exception.Message }) -Compress",
        "  [System.IO.File]::WriteAllText($resFile, $jsonOut, $utf8)",
        "}",
    }

    local ok_w, werr = write_text_file(ps_file, table.concat(ps_lines, "\r\n"))
    if not ok_w then
        return json.encode({ ok = false, error = "Failed to stage updater script: " .. sanitize_utf8(tostring(werr)) })
    end

    local ps_cmd = string.format(
        'powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -WindowStyle Hidden -File %s',
        quote_win_arg(ps_file)
    )
    local out, perr
    if win32_ffi then
        out, perr = run_command_silent_ffi(ps_cmd, 90000)
    else
        local pipe = io.popen(ps_cmd, "r")
        if pipe then
            out = pipe:read("*a") or ""
            pipe:close()
        else
            perr = "Failed to start PowerShell updater"
        end
    end

    local parsed = nil
    if is_file(res_file) then
        local raw_res = read_text_file(res_file)
        parsed = decode_json_safe(raw_res)
    end

    -- Clean up temporary update workspace completely
    pcall(os.remove, zip_path)
    pcall(os.remove, ps_file)
    pcall(os.remove, res_file)
    if work_dir:find("%.sedl_update_tmp_") then
        if win32_ffi then
            run_command_silent_ffi(string.format('cmd.exe /c rmdir /s /q %s', quote_win_arg(work_dir)), 10000)
        end
    end

    if type(parsed) ~= "table" or not parsed.ok then
        local err_msg = (type(parsed) == "table" and parsed.error)
            or perr
            or (out and trim(out) ~= "" and trim(out):sub(1, 240))
            or "Failed to apply update files."
        append_log("ERROR", "Plugin auto-update failed: " .. tostring(err_msg))
        return json.encode({ ok = false, error = sanitize_utf8(tostring(err_msg)) })
    end

    -- Clear cached update check so UI reflects installed version immediately
    state.update_check_cache = nil
    local new_ver = get_plugin_version()
    append_log("INFO", string.format("Plugin auto-updated to v%s (%d files updated, config.json & sources/ preserved)", new_ver, tonumber(parsed.copied) or 0))
    return json.encode({
        ok = true,
        previous_version = check.current_version,
        new_version = new_ver,
        updated_files = tonumber(parsed.copied) or 0,
        skipped_locked = tonumber(parsed.skipped_locked) or 0,
        requires_restart = true,
        message = string.format("Updated to v%s! Restart Steam or reload plugins to apply.", new_ver),
    })
end

-- ---------------------------------------------------------------------------
-- Global RPC Functions (callable from Frontend & WebKit)
-- ---------------------------------------------------------------------------

local get_download_dirs -- forward declaration
local get_active_download_dir -- forward declaration
local serialize_hatchzip -- forward declaration

function get_config()
    ensure_initialized()
    local dm = serialize_manager()
    return json.encode({
        ok = true,
        plugin_version = get_plugin_version(),
        github_repo = GITHUB_REPO,
        theme = state.config.theme,
        open_mode = state.config.open_mode or "manager",
        fdm_path = dm.exe_path,
        fdm_found = dm.found,
        aria2_path = state.config.aria2_path or "aria2c.exe",
        download_dir = get_active_download_dir(),
        download_dirs = get_download_dirs(),
        download_manager = dm,
        debrid = serialize_debrid(),
        hatchzip = serialize_hatchzip(),
        sources_dir = get_sources_dir(),
        sources = serialize_all_sources(),
    })
end

function set_download_dir(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local raw_dir = normalize_win_path(args.download_dir or args.dir or args.value or "")
    if raw_dir == "" then
        return json.encode({ ok = false, error = "Download folder path cannot be empty." })
    end

    -- Create folder if it doesn't exist yet
    if not is_dir(raw_dir) then
        local ok_mk = pcall(fs.create_directories, raw_dir)
        if not ok_mk and not is_dir(raw_dir) then
            run_powershell(string.format("New-Item -ItemType Directory -Path '%s' -Force | Out-Null", ps_escape_single(raw_dir)), false, 5000)
        end
    end

    state.config.download_dir = raw_dir
    state.config.download_dirs = state.config.download_dirs or {}
    local exists = false
    local lower_target = raw_dir:lower()
    for _, d in ipairs(state.config.download_dirs) do
        if normalize_win_path(d):lower() == lower_target then
            exists = true
            break
        end
    end
    if not exists then
        state.config.download_dirs[#state.config.download_dirs + 1] = raw_dir
    end
    save_config()
    append_log("INFO", "Download folder set to '" .. raw_dir .. "'")

    return json.encode({
        ok = true,
        download_dir = get_active_download_dir(),
        download_dirs = get_download_dirs(),
        message = "Download folder set to " .. raw_dir,
    })
end

function browse_download_folder()
    ensure_initialized()
    local chosen, err = open_folder_dialog("Select Download Folder for aria2c (Steam Queue)", get_active_download_dir())
    if err then
        return json.encode({ ok = false, error = tostring(err) })
    end
    if not chosen or chosen == "" then
        return json.encode({ ok = true, cancelled = true, download_dir = get_active_download_dir(), download_dirs = get_download_dirs() })
    end

    -- Save chosen folder immediately as active download_dir
    local saved_raw = set_download_dir({ download_dir = chosen })
    local saved = decode_json_safe(saved_raw)
    if type(saved) == "table" then
        saved.cancelled = false
        return json.encode(saved)
    end
    return json.encode({
        ok = true,
        cancelled = false,
        download_dir = chosen,
        download_dirs = get_download_dirs(),
    })
end

function set_debrid_config(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local provider = trim(args.provider or "none"):lower()
    if not VALID_DEBRID_PROVIDERS[provider] then
        return json.encode({ ok = false, error = "Unsupported debrid provider: " .. tostring(provider) })
    end
    local api_key = trim(args.api_key or "")
    local auto_dl = to_bool(args.auto_download, true)
    local only_cached = to_bool(args.add_only_if_cached, false)

    state.config.debrid = {
        provider = provider,
        api_key = api_key,
        auto_download = auto_dl,
        add_only_if_cached = only_cached,
    }
    save_config()
    local info = serialize_debrid()
    append_log("INFO", string.format("Debrid updated: provider=%s configured=%s", info.provider, tostring(info.configured)))
    return json.encode({
        ok = true,
        debrid = info,
        message = info.configured
            and string.format("Saved %s Debrid settings.", debrid_provider_label(info.provider))
            or "Debrid settings saved (local torrent client mode).",
    })
end

function debrid_test_connection()
    ensure_initialized()
    local d = serialize_debrid()
    if not d.configured then
        return json.encode({ ok = false, error = "Select a debrid provider and enter your API key first." })
    end
    local res
    if d.provider == "torbox" then
        res = torbox_test(d.api_key)
    elseif d.provider == "realdebrid" then
        res = realdebrid_test(d.api_key)
    elseif d.provider == "alldebrid" then
        res = alldebrid_test(d.api_key)
    else
        res = { ok = false, error = "Unsupported provider." }
    end
    return json.encode(res)
end

function debrid_add_torrent(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local magnet = trim(args.magnet or args.url or args.value or "")
    local app_id = trim(args.app_id or "")
    local title = trim(args.title or "")

    if magnet == "" then
        return json.encode({ ok = false, error = "Magnet / torrent link is empty." })
    end

    local d = serialize_debrid()
    if not d.configured then
        return json.encode({
            ok = false,
            error = "No debrid service configured. Open Plugin Settings -> Debrid / Torrents to enter your API key.",
        })
    end

    local added, err
    if d.provider == "torbox" then
        added, err = torbox_add(d.api_key, magnet, d.add_only_if_cached == true)
    elseif d.provider == "realdebrid" then
        added, err = realdebrid_add(d.api_key, magnet)
    elseif d.provider == "alldebrid" then
        added, err = alldebrid_add(d.api_key, magnet)
    else
        err = "Unsupported debrid provider: " .. d.provider
    end

    if not added then
        append_log("ERROR", string.format("debrid_add_torrent (%s) failed: %s", d.provider, tostring(err)))
        return json.encode({ ok = false, provider = d.provider, error = tostring(err) })
    end

    local job_record = {
        provider = d.provider,
        job_id = added.job_id,
        title = title,
        magnet = magnet,
        created_at = utc_now_iso(),
    }
    if app_id ~= "" then
        state.config.active_debrid_jobs = state.config.active_debrid_jobs or {}
        state.config.active_debrid_jobs[app_id] = job_record
        save_config()
    end

    append_log("INFO", string.format("Added torrent to %s (job_id=%s, app_id=%s)", d.provider, added.job_id, app_id))
    return json.encode({
        ok = true,
        provider = d.provider,
        provider_label = debrid_provider_label(d.provider),
        job_id = added.job_id,
        status = added.status,
        cached = added.cached == true,
        job = job_record,
        message = string.format("Added torrent to %s (ID %s).", debrid_provider_label(d.provider), added.job_id),
    })
end

function debrid_get_status(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local d = serialize_debrid()
    local provider = trim(args.provider or d.provider):lower()
    local job_id = trim(args.job_id or "")
    local app_id = trim(args.app_id or "")
    local target_dir = trim(args.dir or "")
    local game_title = trim(args.game_title or "")
    local image_url = trim(args.image_url or "")
    if game_title == "" and app_id ~= "" and type(state.config.active_debrid_jobs) == "table" and type(state.config.active_debrid_jobs[app_id]) == "table" then
        game_title = trim(state.config.active_debrid_jobs[app_id].title or "")
    end

    if job_id == "" and app_id ~= "" and type(state.config.active_debrid_jobs) == "table" then
        local saved = state.config.active_debrid_jobs[app_id]
        if type(saved) == "table" then
            job_id = trim(saved.job_id or "")
            if provider == "none" or provider == "" then
                provider = trim(saved.provider or "")
            end
        end
    end

    if job_id == "" then
        return json.encode({ ok = false, error = "No active debrid job ID provided." })
    end
    if not d.configured or d.api_key == "" then
        return json.encode({ ok = false, error = "Debrid API key is not configured." })
    end

    local info, err
    if provider == "torbox" then
        info, err = torbox_status(d.api_key, job_id)
    elseif provider == "realdebrid" then
        info, err = realdebrid_status(d.api_key, job_id)
    elseif provider == "alldebrid" then
        info, err = alldebrid_status(d.api_key, job_id)
    else
        err = "Unsupported debrid provider: " .. tostring(provider)
    end

    if not info then
        local err_msg = sanitize_utf8(tostring(err))
        append_log("WARN", string.format("debrid_get_status (%s job_id=%s) failed: %s", tostring(provider), tostring(job_id), err_msg))
        return json.encode({ ok = false, provider = provider, job_id = job_id, error = err_msg })
    end

    info.provider_label = debrid_provider_label(provider)
    info.name = sanitize_utf8(tostring(info.name or ""))
    info.status = sanitize_utf8(tostring(info.status or ""))
    -- Strip bulky raw file/link arrays from the status RPC response (frontend only uses file_count)
    info.files = nil
    info.links = nil
    return json.encode(info)
end

local aria2_queue_urls -- forward declaration (defined in aria2c section below)

function debrid_download_ready(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local d = serialize_debrid()
    local provider = trim(args.provider or d.provider):lower()
    local job_id = trim(args.job_id or "")
    local app_id = trim(args.app_id or "")
    local target_dir = trim(args.dir or "")
    local game_title = trim(args.game_title or "")
    local image_url = trim(args.image_url or "")
    if game_title == "" and app_id ~= "" and type(state.config.active_debrid_jobs) == "table" and type(state.config.active_debrid_jobs[app_id]) == "table" then
        game_title = trim(state.config.active_debrid_jobs[app_id].title or "")
    end

    if job_id == "" then
        return json.encode({ ok = false, error = "Missing debrid job_id." })
    end
    if not d.configured or d.api_key == "" then
        return json.encode({ ok = false, error = "Debrid API key is not configured." })
    end

    local urls, err
    if provider == "torbox" then
        urls, err = torbox_get_download_urls(d.api_key, job_id)
    elseif provider == "realdebrid" then
        urls, err = realdebrid_get_download_urls(d.api_key, job_id)
    elseif provider == "alldebrid" then
        urls, err = alldebrid_get_download_urls(d.api_key, job_id)
    else
        err = "Unsupported debrid provider: " .. tostring(provider)
    end

    if not urls or #urls == 0 then
        return json.encode({ ok = false, provider = provider, job_id = job_id, error = tostring(err or "No download URLs ready.") })
    end

    local handoff
    if (state.config.open_mode or "manager") == "aria2" then
        handoff = aria2_queue_urls(urls, nil, target_dir, { app_id = app_id, game_title = game_title, image_url = image_url })
    else
        handoff = launch_manager_for_urls(urls)
    end
    if handoff.ok and type(state.config.active_debrid_jobs) == "table" then
        local cleared = false
        if app_id ~= "" and state.config.active_debrid_jobs[app_id] ~= nil then
            state.config.active_debrid_jobs[app_id] = nil
            cleared = true
        end
        for k, v in pairs(state.config.active_debrid_jobs) do
            if type(v) == "table" and tostring(v.job_id or "") == job_id then
                state.config.active_debrid_jobs[k] = nil
                cleared = true
            end
        end
        if cleared then
            save_config()
        end
    end

    handoff.provider = provider
    handoff.provider_label = debrid_provider_label(provider)
    handoff.job_id = job_id
    handoff.final_urls = urls
    return json.encode(handoff)
end

function debrid_clear_job(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local app_id = trim(args.app_id or args.value or "")
    if app_id ~= "" and type(state.config.active_debrid_jobs) == "table" then
        state.config.active_debrid_jobs[app_id] = nil
        save_config()
    end
    return json.encode({ ok = true, app_id = app_id })
end

function check_torbox_cache(payload)
    ensure_initialized()
    local api_key = get_torbox_api_key_for_cache()
    if api_key == "" then
        return "{}"
    end

    local args = unpack_payload(payload)
    local items = nil
    if type(args) == "table" then
        if type(args.items) == "table" then
            items = args.items
        elseif type(args.hashes) == "table" then
            items = args.hashes
        elseif type(args.items) == "string" then
            local dec = decode_json_safe(args.items)
            if type(dec) == "table" then items = dec end
        elseif type(args.value) == "string" and trim(args.value) ~= "" then
            items = { trim(args.value) }
        elseif #args > 0 then
            items = args
        end
    end

    if type(items) ~= "table" or #items == 0 then
        return "{}"
    end

    local map = check_torbox_cached_lua(items, api_key)
    local has_any = false
    for _ in pairs(map) do
        has_any = true
        break
    end
    if not has_any then
        return "{}"
    end
    return json.encode(map)
end

function set_open_mode(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local mode = trim(args.open_mode or args.value or ""):lower()
    if not VALID_OPEN_MODES[mode] then
        return json.encode({ ok = false, error = "Invalid open mode: " .. tostring(mode) })
    end
    state.config.open_mode = mode
    save_config()
    append_log("INFO", "Link open mode updated to '" .. mode .. "'")
    return json.encode({ ok = true, open_mode = mode })
end

function open_url_in_browser(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local url = trim(args.url or args.value or "")
    local mode = trim(args.mode or "external_browser"):lower()
    local ok_u, cleaned = validate_download_url(url)
    if not ok_u then
        return json.encode({ ok = false, error = cleaned })
    end

    local target = cleaned
    if mode == "steam_browser" then
        target = "steam://openurl/" .. cleaned
    end

    if shell_open_ffi(target) then
        append_log("INFO", string.format("Opened URL (%s): %s", mode, cleaned))
        return json.encode({
            ok = true,
            url = cleaned,
            mode = mode,
            message = mode == "steam_browser"
                and "Opened link in Steam browser."
                or "Opened link in default browser.",
        })
    end

    local ps = string.format("Start-Process '%s'; Write-Output 'OK'", ps_escape_single(target))
    local out, err = run_powershell(ps, false)
    if err or not out or out:sub(1, 2) ~= "OK" then
        return json.encode({ ok = false, error = tostring(err or out or "Failed to open URL in browser.") })
    end
    append_log("INFO", string.format("Opened URL (%s): %s", mode, cleaned))
    return json.encode({
        ok = true,
        url = cleaned,
        mode = mode,
        message = mode == "steam_browser"
            and "Opened link in Steam browser."
            or "Opened link in default browser.",
    })
end

function set_theme(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local next_theme = trim(args.theme or args.value or ""):lower()
    if not VALID_THEMES[next_theme] then
        return json.encode({ ok = false, error = "Invalid theme: " .. tostring(next_theme) })
    end
    state.config.theme = next_theme
    save_config()
    append_log("INFO", "Theme updated to '" .. next_theme .. "'")
    return json.encode({ ok = true, theme = next_theme })
end

function search_download_managers()
    ensure_initialized()
    local managers = search_installed_managers_full()
    return json.encode({
        ok = true,
        managers = managers,
        active = serialize_manager(),
        message = #managers > 0
            and string.format("Found %d installed download manager(s) on your PC.", #managers)
            or "No known download managers were auto-detected. Use Browse to pick any .exe manually.",
    })
end

function set_download_manager(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local exe = normalize_win_path(args.exe_path or args.fdm_path or args.value or "")
    local inf_id, inf_name, inf_args = "custom", "Download Manager", "{url}"
    if exe ~= "" then
        inf_id, inf_name, inf_args = infer_manager_metadata(exe)
    end

    local final_id = trim(args.manager_id or args.id)
    if final_id == "" then final_id = inf_id end
    local final_name = trim(args.name)
    if final_name == "" then final_name = inf_name end
    local final_args = trim(args.args_template)
    if final_args == "" then final_args = inf_args end

    state.config.download_manager = {
        id = final_id,
        name = final_name,
        exe_path = exe,
        args_template = final_args,
    }
    state.config.fdm_path = exe
    save_config()

    local dm = serialize_manager()
    append_log("INFO", string.format("Download manager set to '%s' (%s, found=%s)", dm.name, dm.exe_path, tostring(dm.found)))
    return json.encode({
        ok = true,
        download_manager = dm,
        fdm_path = dm.exe_path,
        fdm_found = dm.found,
        message = dm.found
            and string.format("Saved %s as active download manager.", dm.name)
            or "Settings saved, but executable was not found at that path.",
    })
end

function detect_fdm()
    ensure_initialized()
    local managers = search_installed_managers_full()
    if #managers > 0 then
        local chosen = managers[1]
        for _, m in ipairs(managers) do
            if m.id == "fdm" then
                chosen = m
                break
            end
        end
        return set_download_manager({
            exe_path = chosen.exe_path,
            name = chosen.name,
            args_template = chosen.args_template,
            manager_id = chosen.id,
        })
    end
    local dm = serialize_manager()
    return json.encode({
        ok = true,
        download_manager = dm,
        fdm_path = dm.exe_path,
        fdm_found = dm.found,
        detected = false,
        message = "Could not auto-detect any download manager. Use Browse to select an .exe manually.",
    })
end

function set_fdm_path(payload)
    local args = unpack_payload(payload)
    return set_download_manager({ exe_path = args.fdm_path or args.value or "" })
end

local function internal_add_source(raw_target)
    local raw = strip_quotes(raw_target)
    if raw == "" then
        return { ok = false, error = "Please provide a local .json file path, a folder of .json files, or a remote URL." }
    end

    if not is_remote_url(raw) then
        local resolved_dir = resolve_local_path(raw)
        if is_dir(resolved_dir) then
            local files = list_json_files_in_dir(resolved_dir)
            if #files == 0 then
                return { ok = false, error = "No .json files found in folder: " .. resolved_dir }
            end
            local added_count = 0
            local last_source = nil
            local errs = {}
            for _, fpath in ipairs(files) do
                local sub = internal_add_source(fpath)
                if sub.ok then
                    added_count = added_count + 1
                    last_source = sub.source
                elseif sub.error then
                    errs[#errs + 1] = basename(fpath) .. ": " .. sub.error
                end
            end
            if added_count == 0 then
                return {
                    ok = false,
                    error = #errs > 0 and table.concat(errs, "; ") or "No new valid Hydra .json files found in folder.",
                }
            end
            return {
                ok = true,
                added_count = added_count,
                source = last_source,
                sources = serialize_all_sources(),
            }
        end
    end

    local key = canonical_source_key(raw)
    for _, existing in ipairs(state.config.sources) do
        if canonical_source_key(existing.path_or_url) == key then
            return { ok = false, error = string.format("Source '%s' is already registered.", existing.name) }
        end
    end

    local target = is_remote_url(raw) and raw or resolve_local_path(raw)
    local name, entries, err = fetch_hydra_source(target)
    if err then
        append_log("WARN", string.format("add_source failed for '%s': %s", raw, err))
        return { ok = false, error = err }
    end

    local src_id = hash_key(key)
    local rec = {
        id = src_id,
        name = name,
        path_or_url = target,
        enabled = true,
        entry_count = #entries,
        last_updated = utc_now_iso(),
    }
    state.config.sources[#state.config.sources + 1] = rec
    state.cache[src_id] = {
        loaded = true,
        name = name,
        entries = entries,
        error = "",
    }
    save_config()
    append_log("INFO", string.format("Added source '%s' (%d entries)", name, #entries))
    return {
        ok = true,
        source = serialize_source(rec),
        sources = serialize_all_sources(),
    }
end

function add_source(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    return json.encode(internal_add_source(args.path_or_url or args.value or ""))
end

function remove_source(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local target_id = trim(args.id or args.value or "")
    local remaining = {}
    local removed = false
    for _, src in ipairs(state.config.sources) do
        if src.id == target_id then
            removed = true
        else
            remaining[#remaining + 1] = src
        end
    end
    if not removed then
        return json.encode({ ok = false, error = "Source not found: " .. target_id })
    end
    state.config.sources = remaining
    state.cache[target_id] = nil
    save_config()
    append_log("INFO", "Removed source " .. target_id)
    return json.encode({
        ok = true,
        removed_id = target_id,
        sources = serialize_all_sources(),
    })
end

function toggle_source(payload, enabled_arg)
    ensure_initialized()
    local args = unpack_payload(payload)
    local target_id = trim(args.id or args.value or "")
    local enabled = to_bool(args.enabled ~= nil and args.enabled or enabled_arg, true)

    for _, src in ipairs(state.config.sources) do
        if src.id == target_id then
            src.enabled = enabled
            save_config()
            append_log("INFO", string.format("Toggled source '%s' enabled=%s", src.name, tostring(enabled)))
            return json.encode({
                ok = true,
                source = serialize_source(src),
                sources = serialize_all_sources(),
            })
        end
    end
    return json.encode({ ok = false, error = "Source not found: " .. target_id })
end

function refresh_sources(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local target_id = trim(args.id or args.value or "")
    local refreshed = 0
    local errors = {}

    for _, src in ipairs(state.config.sources) do
        if target_id == "" or src.id == target_id then
            load_source_into_cache(src, true)
            refreshed = refreshed + 1
            local err = state.cache[src.id] and state.cache[src.id].error or ""
            if err ~= "" then
                errors[#errors + 1] = { id = src.id, name = src.name, error = err }
            end
        end
    end
    save_config()
    return json.encode({
        ok = true,
        refreshed = refreshed,
        errors = errors,
        sources = serialize_all_sources(),
    })
end

function rescan_local_sources()
    ensure_initialized()
    return json.encode(do_rescan_local_sources())
end

function browse_source_files()
    ensure_initialized()
    local paths, err = open_file_dialog(
        "Select Hydra JSON Download Source File(s)",
        "Hydra JSON Files (*.json)|*.json|All Files (*.*)|*.*",
        get_sources_dir(),
        true
    )
    if err then
        return json.encode({ ok = false, error = err })
    end
    if not paths or #paths == 0 then
        return json.encode({ ok = true, cancelled = true, added = 0, errors = {} })
    end

    local added = 0
    local errors = {}
    for _, p in ipairs(paths) do
        local res = internal_add_source(p)
        if res.ok then
            added = added + 1
        elseif res.error then
            errors[#errors + 1] = basename(p) .. ": " .. res.error
        end
    end

    return json.encode({
        ok = (added > 0) or (#errors == 0),
        cancelled = false,
        added = added,
        errors = errors,
        sources = serialize_all_sources(),
        error = (added == 0 and #errors > 0) and table.concat(errors, "; ") or "",
    })
end

function browse_download_manager_exe()
    ensure_initialized()
    local dm = serialize_manager()
    local init_dir = [[C:\Program Files]]
    if dm.exe_path ~= "" then
        local ok, parent = pcall(fs.parent_path, dm.exe_path)
        if ok and parent and parent ~= "" then
            init_dir = parent
        end
    end

    local paths, err = open_file_dialog(
        "Select Download Manager Executable (.exe)",
        "Executable Files (*.exe)|*.exe|All Files (*.*)|*.*",
        init_dir,
        false
    )
    if err then
        return json.encode({ ok = false, error = err })
    end
    if not paths or #paths == 0 then
        return json.encode({ ok = true, cancelled = true })
    end

    local chosen = paths[1]
    local inf_id, inf_name, inf_args = infer_manager_metadata(chosen)
    return json.encode({
        ok = true,
        cancelled = false,
        id = inf_id,
        name = inf_name,
        exe_path = chosen,
        args_template = inf_args,
    })
end

function open_sources_folder()
    ensure_initialized()
    local dir = ensure_sources_dir()
    if shell_open_ffi(dir) then
        return json.encode({ ok = true, sources_dir = dir })
    end
    local ps = string.format("Start-Process explorer.exe -ArgumentList '%s'; Write-Output 'OK'", ps_escape_single(dir))
    local out, err = run_powershell(ps, false)
    if err or not out or out:sub(1, 2) ~= "OK" then
        return json.encode({ ok = false, error = tostring(err or out or "Could not open Explorer") })
    end
    return json.encode({ ok = true, sources_dir = dir })
end

function get_sources_for_game(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local raw_title = trim(args.game_title or args.value or "")
    local app_id = trim(args.app_id or "")
    local norm_game = normalize_title(raw_title)

    local enabled_count = 0
    local matches = {}

    if norm_game ~= "" then
        for _, src in ipairs(state.config.sources) do
            if src.enabled ~= false then
                enabled_count = enabled_count + 1
                local entries = load_source_into_cache(src, false)
                for _, entry in ipairs(entries) do
                    local score = compute_match_score(norm_game, entry.norm_title or normalize_title(entry.title))
                    if score >= 0.72 then
                        matches[#matches + 1] = {
                            source_id = src.id,
                            source_name = src.name,
                            title = entry.title,
                            uris = entry.uris,
                            fileSize = entry.fileSize or "",
                            uploadDate = entry.uploadDate or "",
                            score = score,
                        }
                    end
                end
            end
        end
    end

    table.sort(matches, function(a, b)
        if a.score ~= b.score then return a.score > b.score end
        if a.uploadDate ~= b.uploadDate then return a.uploadDate > b.uploadDate end
        return a.source_name:lower() < b.source_name:lower()
    end)

    local dm = serialize_manager()
    local saved_job = (app_id ~= "" and type(state.config.active_debrid_jobs) == "table")
        and state.config.active_debrid_jobs[app_id]
        or nil
    append_log("INFO", string.format("Lookup '%s' -> %d match(es) across %d enabled source(s)", raw_title, #matches, enabled_count))
    return json.encode({
        ok = true,
        game_title = raw_title,
        normalized_title = norm_game,
        theme = state.config.theme,
        open_mode = state.config.open_mode or "manager",
        download_dir = get_active_download_dir(),
        download_dirs = get_download_dirs(),
        fdm_found = dm.found,
        download_manager = dm,
        debrid = serialize_debrid(),
        active_debrid_job = saved_job,
        enabled_source_count = enabled_count,
        matches = matches,
    })
end

function resolve_and_download(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local raw_url = trim(args.url or args.value or "")
    local referer = trim(args.referer or "")

    local valid, cleaned_or_err = validate_download_url(raw_url)
    if not valid then
        return json.encode({
            ok = false,
            resolver = "invalid",
            final_url = raw_url,
            resolved_url = raw_url,
            requires_browser = false,
            error = cleaned_or_err,
        })
    end

    local cleaned = cleaned_or_err
    if not is_remote_url(cleaned) then
        local handoff = launch_manager_for_urls({ cleaned })
        handoff.resolver = "scheme_direct"
        handoff.requires_browser = false
        handoff.original_url = cleaned
        handoff.final_url = cleaned
        handoff.resolved_url = cleaned
        handoff.status_code = 0
        handoff.content_type = ""
        return json.encode(handoff)
    end

    -- 1. Domain-based public REST API resolver registry
    local domain = extract_domain_and_path(cleaned)
    local resolver_fn = DOMAIN_RESOLVERS[domain]
    if resolver_fn then
        local ok_call, resolved = pcall(resolver_fn, cleaned)
        if not ok_call or type(resolved) ~= "table" then
            return json.encode({
                ok = false,
                resolver = domain,
                final_url = cleaned,
                resolved_url = cleaned,
                original_url = cleaned,
                requires_browser = true,
                error = "Resolver error for " .. domain .. ": " .. tostring(resolved),
            })
        end

        local resolver_name = tostring(resolved.resolver or domain)
        local final_url = tostring(resolved.final_url or cleaned)
        if not resolved.ok or resolved.requires_browser then
            return json.encode({
                ok = false,
                resolver = resolver_name,
                final_url = final_url,
                resolved_url = final_url,
                original_url = cleaned,
                requires_browser = resolved.requires_browser ~= false,
                error = tostring(resolved.error or "Failed to resolve direct download URL."),
            })
        end

        local handoff
        if (state.config.open_mode or "manager") == "aria2" then
            handoff = aria2_queue_urls({ final_url }, resolved.filename)
        else
            handoff = launch_manager_for_urls({ final_url })
        end
        handoff.resolver = resolver_name
        handoff.final_url = final_url
        handoff.resolved_url = final_url
        handoff.original_url = cleaned
        handoff.requires_browser = false
        if resolved.auth_token then handoff.auth_token = resolved.auth_token end
        if resolved.cookie then handoff.cookie = resolved.cookie end
        if resolved.headers then handoff.headers = resolved.headers end
        if resolved.filename then handoff.filename = resolved.filename end
        return json.encode(handoff)
    end

    -- 2. Fallback for unregistered domains: HTTP redirect + Content-Type probe
    local probed, perr = probe_http_url(cleaned, referer ~= "" and referer or nil)
    if not probed then
        append_log("ERROR", string.format("resolve_and_download probe error for '%s': %s", cleaned, tostring(perr)))
        return json.encode({
            ok = false,
            resolver = "http_probe",
            original_url = cleaned,
            final_url = cleaned,
            resolved_url = cleaned,
            status_code = 0,
            content_type = "",
            requires_browser = false,
            error = tostring(perr),
        })
    end

    local resolved_url = probed.resolved_url ~= "" and probed.resolved_url or cleaned
    local status_code = probed.status_code
    local content_type = probed.content_type
    local mime_type = trim((content_type:match("^([^;]+)") or content_type)):lower()
    local is_html = (mime_type == "text/html") or (mime_type == "application/xhtml+xml")

    append_log(
        "INFO",
        string.format(
            "Resolved URL '%s' -> '%s' (HTTP %d, Content-Type='%s')",
            cleaned,
            resolved_url,
            status_code,
            content_type
        )
    )

    if is_html then
        return json.encode({
            ok = true,
            resolver = "browser_fallback",
            requires_browser = true,
            original_url = cleaned,
            final_url = resolved_url,
            resolved_url = resolved_url,
            status_code = status_code,
            content_type = content_type,
            message = string.format(
                "URL resolved to an HTML page (HTTP %d); opening in browser.",
                status_code
            ),
        })
    end

    if status_code >= 400 then
        local needs_browser = (status_code == 401 or status_code == 403 or status_code == 429 or status_code == 503)
        return json.encode({
            ok = false,
            resolver = "http_probe",
            requires_browser = needs_browser,
            original_url = cleaned,
            final_url = resolved_url,
            resolved_url = resolved_url,
            status_code = status_code,
            content_type = content_type,
            error = string.format("Server returned HTTP %d for '%s'.", status_code, resolved_url),
        })
    end

    local handoff
    if (state.config.open_mode or "manager") == "aria2" then
        handoff = aria2_queue_urls({ resolved_url })
    else
        handoff = launch_manager_for_urls({ resolved_url })
    end
    handoff.resolver = "http_direct"
    handoff.requires_browser = false
    handoff.original_url = cleaned
    handoff.final_url = resolved_url
    handoff.resolved_url = resolved_url
    handoff.status_code = status_code
    handoff.content_type = content_type
    return json.encode(handoff)
end

get_download_dirs = function()
    local dirs = {}
    local seen = {}
    local function add_dir(raw)
        local norm = normalize_win_path(raw)
        if norm == "" then return end
        local key = norm:lower()
        if not seen[key] then
            seen[key] = true
            dirs[#dirs + 1] = norm
        end
    end

    -- Put the explicitly chosen download_dir first if set
    add_dir(state.config.download_dir or "")
    if type(state.config.download_dirs) == "table" then
        for _, d in ipairs(state.config.download_dirs) do
            add_dir(d)
        end
    end

    local user_profile = get_env_utf8("USERPROFILE")
    if user_profile ~= "" then
        add_dir(user_profile .. "\\Downloads")
    end
    add_dir([[D:\Games]])
    add_dir([[E:\Games]])
    add_dir([[F:\Games]])
    return dirs
end

get_active_download_dir = function()
    local explicit = normalize_win_path(state.config.download_dir or "")
    if explicit ~= "" then
        return explicit
    end
    local dirs = get_download_dirs()
    return dirs[1] or get_plugin_dir()
end

local function get_file_size_bytes(path)
    if not path or path == "" then return nil end
    local fh = io.open(path, "rb")
    if not fh then return nil end
    local sz = fh:seek("end")
    fh:close()
    return tonumber(sz)
end

local function sanitize_filename(name)
    local cleaned = trim(name):gsub('[<>:"/\\|%?%*]+', "_"):gsub("^[%.%s]+", ""):gsub("[%.%s]+$", "")
    if cleaned == "" then return "download.bin" end
    return cleaned
end

local function register_fdm_download_entry(dl_id, name, file_path, total_bytes, url)
    local clean_id = trim(dl_id)
    local clean_path = normalize_win_path(file_path)
    local clean_name = trim(name)
    if clean_name == "" then clean_name = basename(clean_path) end
    local now = os.time()
    local temp_path = clean_path .. ".fdmdownload"
    local initial_dl = 0
    local initial_status = "queued"
    local initial_prog = 0
    local total = tonumber(total_bytes) or 0

    local done_sz = get_file_size_bytes(clean_path)
    if done_sz then
        initial_dl = done_sz
        if total <= 0 and done_sz > 0 then total = done_sz end
        initial_status = "completed"
        initial_prog = 100
    else
        local part_sz = get_file_size_bytes(temp_path)
        if part_sz then
            initial_dl = part_sz
            initial_status = "downloading"
            if total > 0 then
                initial_prog = math.min(99.9, math.floor((part_sz / total) * 10000 + 0.5) / 100)
            end
        end
    end

    state.fdm_downloads[clean_id] = {
        dl_id = clean_id,
        name = clean_name,
        file_path = clean_path,
        url = tostring(url or ""),
        total_bytes = total,
        downloaded_bytes = initial_dl,
        progress = initial_prog,
        speed_bps = 0,
        status = initial_status,
        started_at = now,
        updated_at = now,
        _temp_path = temp_path,
        _last_bytes = initial_dl,
        _last_ts = now,
    }
end

local function scan_folder_for_fdm_partials(folder)
    local ok_list, listed = pcall(fs.list, folder)
    if not ok_list or type(listed) ~= "table" then return end
    for _, entry in ipairs(listed) do
        local raw_name = type(entry) == "table" and (entry.name or entry.path) or tostring(entry)
        if raw_name and raw_name ~= "" then
            local base = basename(raw_name)
            local full_entry = raw_name:match("^%a:\\") and normalize_win_path(raw_name) or normalize_win_path(fs.join(folder, base))
            if base:lower():sub(-12) == ".fdmdownload" then
                local target_name = base:sub(1, #base - 12)
                if target_name ~= "" then
                    local target_path = normalize_win_path(fs.join(folder, target_name))
                    local auto_id = "fdm_" .. hash_key(target_path:lower())
                    if not state.fdm_downloads[auto_id] then
                        register_fdm_download_entry(auto_id, target_name, target_path, 0, "")
                    end
                end
            end
        end
    end
end

local function find_node_exe()
    local user_profile = get_env_utf8("USERPROFILE")
    local candidates = {
        user_profile ~= "" and (user_profile .. [[\scoop\apps\nodejs-lts\current\node.exe]]) or "",
        user_profile ~= "" and (user_profile .. [[\scoop\apps\nodejs\current\node.exe]]) or "",
        [[C:\Program Files\nodejs\node.exe]],
        [[C:\Program Files (x86)\nodejs\node.exe]],
    }
    for _, p in ipairs(candidates) do
        if p ~= "" and is_file(p) then
            return p
        end
    end
    return nil
end

local function sync_fdm_sqlite_db(now)
    -- Throttle db.sqlite reads to once every 3 seconds
    if (now - (state.fdm_last_db_sync or 0)) < 3 then return end
    state.fdm_last_db_sync = now

    local local_app = get_env_utf8("LOCALAPPDATA")
    if local_app == "" then return end
    local db_path = normalize_win_path(local_app .. [[\Softdeluxe\Free Download Manager\db.sqlite]])
    if not is_file(db_path) then return end

    local node_exe = find_node_exe()
    if not node_exe or not win32_ffi then return end

    local js_code = [[
const { DatabaseSync } = require('node:sqlite');
const path = require('path');
try {
  const dbPath = process.argv[1];
  const sinceTs = Number(process.argv[2] || 0);
  const db = new DatabaseSync(dbPath, { readOnly: true });
  const rows = db.prepare("SELECT id, destinationPath, title, url, creationTime, finishedTime, files FROM downloads WHERE finishedTime IS NULL OR finishedTime = 0 OR finishedTime >= ? ORDER BY id DESC LIMIT 20").all(sinceTs);
  const pKey = Buffer.from([0,0,0,8, 0,112,0,97,0,116,0,104]);
  const sKey = Buffer.from([0,0,0,8, 0,115,0,105,0,122,0,101]);
  const out = [];
  for (const r of rows) {
    let relPath = '';
    let totalSize = 0;
    if (r.files) {
      const buf = Buffer.from(r.files);
      const pIdx = buf.indexOf(pKey);
      if (pIdx !== -1 && pIdx + pKey.length + 9 <= buf.length) {
        const lenOff = pIdx + pKey.length + 5;
        const bLen = buf.readUInt32BE(lenOff);
        if (bLen > 0 && bLen < 4000 && lenOff + 4 + bLen <= buf.length) {
          const sl = Buffer.from(buf.subarray(lenOff + 4, lenOff + 4 + bLen));
          sl.swap16();
          relPath = sl.toString('utf16le');
        }
      }
      let searchFrom = 0;
      while (true) {
        const sIdx = buf.indexOf(sKey, searchFrom);
        if (sIdx === -1 || sIdx + sKey.length + 9 > buf.length) break;
        const qType = buf.readUInt32BE(sIdx + sKey.length);
        const valOff = sIdx + sKey.length + 5;
        if ((qType === 4 || qType === 5) && valOff + 8 <= buf.length) {
          totalSize += Number(buf.readBigUInt64BE(valOff));
        } else if ((qType === 2 || qType === 3) && valOff + 4 <= buf.length) {
          totalSize += buf.readUInt32BE(valOff);
        }
        searchFrom = sIdx + sKey.length;
      }
    }
    const dest = String(r.destinationPath || '').replace(/\//g, '\\');
    const name = relPath ? path.basename(relPath.replace(/\//g, '\\')) : (r.title || ('FDM #' + r.id));
    const filePath = (dest && relPath) ? path.join(dest, relPath.replace(/\//g, '\\')) : '';
    out.push({
      id: r.id,
      name,
      file_path: filePath,
      url: String(r.url || ''),
      total_bytes: totalSize,
      finished: Number(r.finishedTime || 0) > 0,
      creation_time: Number(r.creationTime || 0),
    });
  }
  db.close();
  process.stdout.write(JSON.stringify(out));
} catch (e) {
  process.stdout.write('[]');
}
]]
    local script_path = normalize_win_path(fs.join(get_plugin_dir(), ".sedl_fdm_db.cjs"))
    if not is_file(script_path) then
        write_text_file(script_path, js_code)
    end

    local cmd = string.format(
        '%s %s %s %d',
        quote_win_arg(node_exe),
        quote_win_arg(script_path),
        quote_win_arg(db_path),
        tonumber(state.fdm_session_start) or now
    )
    local out = run_command_silent_ffi(cmd, 3000)
    if not out or out == "" then return end

    local rows = decode_json_safe(out)
    if type(rows) ~= "table" then return end

    for _, row in ipairs(rows) do
        if type(row) == "table" and trim(row.file_path or "") ~= "" then
            local target_path = normalize_win_path(row.file_path)
            local dl_id = "fdm_db_" .. tostring(row.id)
            local total_b = tonumber(row.total_bytes) or 0
            local existing = state.fdm_downloads[dl_id]
            -- Also check if already registered by path hash
            if not existing then
                local path_id = "fdm_" .. hash_key(target_path:lower())
                if state.fdm_downloads[path_id] then
                    existing = state.fdm_downloads[path_id]
                    dl_id = path_id
                end
            end

            if existing then
                if total_b > 0 then existing.total_bytes = total_b end
                if trim(row.name or "") ~= "" then existing.name = trim(row.name) end
                if row.finished then
                    existing._db_finished = true
                else
                    existing._db_active = true
                    existing._db_finished = false
                end
            else
                register_fdm_download_entry(dl_id, row.name, target_path, total_b, row.url)
                local rec = state.fdm_downloads[dl_id]
                if rec then
                    rec._db_active = not row.finished
                    rec._db_finished = row.finished == true
                    if row.finished then
                        rec.status = "completed"
                        rec.progress = 100
                        rec.speed_bps = 0
                        if total_b > 0 and (rec.downloaded_bytes or 0) <= 0 then
                            rec.downloaded_bytes = total_b
                        end
                    end
                end
            end
        end
    end
end

local function poll_fdm_downloads_snapshot()
    local now = os.time()
    -- 1. Sync active/recent downloads directly from FDM's db.sqlite (works on ANY drive/folder & provides exact total_bytes!)
    pcall(sync_fdm_sqlite_db, now)

    -- 2. Also auto-discover active *.fdmdownload partial files across watched folders (and 1 level of subfolders)
    for _, dl_dir in ipairs(get_download_dirs()) do
        if is_dir(dl_dir) then
            scan_folder_for_fdm_partials(dl_dir)
            local ok_sub, sub_entries = pcall(fs.list, dl_dir)
            if ok_sub and type(sub_entries) == "table" then
                for _, entry in ipairs(sub_entries) do
                    local raw_name = type(entry) == "table" and (entry.name or entry.path) or tostring(entry)
                    if raw_name and raw_name ~= "" then
                        local base = basename(raw_name)
                        if base:sub(1, 1) ~= "." then
                            local full_sub = raw_name:match("^%a:\\") and normalize_win_path(raw_name) or normalize_win_path(fs.join(dl_dir, base))
                            if is_dir(full_sub) then
                                scan_folder_for_fdm_partials(full_sub)
                            end
                        end
                    end
                end
            end
        end
    end

    local snapshot = {}
    for _, item in pairs(state.fdm_downloads) do
        if item.status ~= "completed" then
            local part_sz = get_file_size_bytes(item._temp_path or (item.file_path .. ".fdmdownload"))
            local done_sz = get_file_size_bytes(item.file_path)

            if part_sz then
                local dt = math.max(now - (item._last_ts or now), 1)
                local delta = math.max(0, part_sz - (item._last_bytes or part_sz))
                item.downloaded_bytes = part_sz
                item.speed_bps = math.floor((delta / dt) * 100 + 0.5) / 100
                if (item.total_bytes or 0) > 0 then
                    item.progress = math.min(99.9, math.floor((part_sz / item.total_bytes) * 10000 + 0.5) / 100)
                else
                    item.progress = 0
                end
                item.status = "downloading"
                item.updated_at = now
                item._last_bytes = part_sz
                item._last_ts = now
            elseif done_sz and (not item._db_active or item._db_finished) then
                item.downloaded_bytes = done_sz
                if (item.total_bytes or 0) <= 0 and done_sz > 0 then
                    item.total_bytes = done_sz
                end
                item.progress = 100
                item.speed_bps = 0
                item.status = "completed"
                item.updated_at = now
                item._last_bytes = done_sz
                item._last_ts = now
            elseif done_sz and item._db_active then
                -- FDM is actively writing directly to destination file without .fdmdownload extension
                local dt = math.max(now - (item._last_ts or now), 1)
                local delta = math.max(0, done_sz - (item._last_bytes or done_sz))
                item.downloaded_bytes = done_sz
                item.speed_bps = math.floor((delta / dt) * 100 + 0.5) / 100
                if (item.total_bytes or 0) > 0 then
                    item.progress = math.min(99.9, math.floor((done_sz / item.total_bytes) * 10000 + 0.5) / 100)
                else
                    item.progress = 0
                end
                item.status = "downloading"
                item.updated_at = now
                item._last_bytes = done_sz
                item._last_ts = now
            else
                item.speed_bps = 0
                item._last_ts = now
            end
        end

        snapshot[#snapshot + 1] = {
            dl_id = item.dl_id,
            name = item.name,
            file_path = item.file_path,
            url = item.url,
            total_bytes = item.total_bytes,
            downloaded_bytes = item.downloaded_bytes,
            progress = item.progress,
            speed_bps = item.speed_bps,
            status = item.status,
            started_at = item.started_at,
            updated_at = item.updated_at,
        }
    end

    table.sort(snapshot, function(a, b)
        local ra = (a.status == "downloading") and 0 or ((a.status == "queued") and 1 or 2)
        local rb = (b.status == "downloading") and 0 or ((b.status == "queued") and 1 or 2)
        if ra ~= rb then return ra < rb end
        return (a.started_at or 0) > (b.started_at or 0)
    end)

    return snapshot
end

function get_fdm_downloads()
    ensure_initialized()
    return json.encode(poll_fdm_downloads_snapshot())
end

function register_fdm_download(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local file_path = trim(args.file_path or "")
    if file_path == "" then
        return json.encode({ ok = false, error = "file_path is required" })
    end
    local name = trim(args.name or basename(file_path))
    local dl_id = trim(args.dl_id or ("fdm_" .. hash_key(file_path:lower())))
    local total_bytes = tonumber(args.total_bytes) or 0
    local url = trim(args.url or "")
    register_fdm_download_entry(dl_id, name, file_path, total_bytes, url)
    return json.encode({ ok = true, dl_id = dl_id })
end

-- ---------------------------------------------------------------------------
-- Built-in aria2c JSON-RPC Daemon & Controls (http://127.0.0.1:6800/jsonrpc)
-- ---------------------------------------------------------------------------

local ARIA2_RPC_URL = "http://127.0.0.1:6800/jsonrpc"

local function resolve_aria2_executable()
    local configured = normalize_win_path(state.config.aria2_path or "aria2c.exe")
    local plugin_dir = get_plugin_dir()
    local user_profile = get_env_utf8("USERPROFILE")

    local candidates = {}
    if configured ~= "" then
        if configured:match("^%a:\\") or configured:sub(1, 2) == "\\\\" then
            candidates[#candidates + 1] = configured
        else
            candidates[#candidates + 1] = normalize_win_path(fs.join(plugin_dir, configured))
        end
    end
    candidates[#candidates + 1] = normalize_win_path(fs.join(plugin_dir, "aria2c.exe"))
    candidates[#candidates + 1] = normalize_win_path(fs.join(plugin_dir, "bin\\aria2c.exe"))
    candidates[#candidates + 1] = [[C:\Program Files\aria2\aria2c.exe]]
    if user_profile ~= "" then
        candidates[#candidates + 1] = normalize_win_path(user_profile .. [[\scoop\shims\aria2c.exe]])
    end

    for _, p in ipairs(candidates) do
        if p ~= "" and is_file(p) then
            return p
        end
    end

    -- Fallback: locate aria2c.exe on system PATH silently
    local out = run_powershell(
        "$c = Get-Command aria2c.exe, aria2c -ErrorAction SilentlyContinue | Select-Object -First 1; if ($c) { $c.Source }",
        false,
        4000
    )
    local found = normalize_win_path(out or "")
    if found ~= "" and is_file(found) then
        return found
    end
    return ""
end

local function aria2_curl_post(body, timeout_sec)
    if not win32_ffi then return nil, "ffi unavailable" end
    local tmp_dir = get_safe_temp_dir()
    local tmp_file = fs.join(tmp_dir, string.format("sedl_aria2_%d.json", state.aria2_rpc_seq or 1))
    local fh = io.open(tmp_file, "wb")
    if not fh then
        return nil, "Failed to write temp RPC body"
    end
    fh:write(body)
    fh:close()

    local t = math.max(2, tonumber(timeout_sec) or 3)
    local cmd = string.format(
        'curl.exe --noproxy "*" -sS --max-time %d -H "Content-Type: application/json" --data-binary %s %s',
        t,
        quote_win_arg("@" .. tmp_file),
        quote_win_arg(ARIA2_RPC_URL)
    )
    local out, err = run_command_silent_ffi(cmd, (t + 2) * 1000)
    pcall(os.remove, tmp_file)

    if err then
        return nil, tostring(err)
    end
    if not out or trim(out) == "" then
        return nil, "Empty response from 127.0.0.1:6800 (aria2c not listening)"
    end
    local parsed = decode_json_safe(out)
    if type(parsed) ~= "table" then
        return nil, "Non-JSON response from aria2c: " .. trim(out):sub(1, 160)
    end
    return parsed, nil
end

local function aria2_rpc_call(method, params, timeout_sec)
    state.aria2_rpc_seq = (state.aria2_rpc_seq or 0) + 1
    local req_obj = {
        jsonrpc = "2.0",
        id = "sedl-" .. tostring(state.aria2_rpc_seq),
        method = method,
    }
    -- IMPORTANT: Lua json.encode({}) produces "{}" (JSON object), which aria2c rejects with HTTP 500.
    -- Only include "params" when it is a non-empty array; otherwise omit it (valid JSON-RPC 2.0).
    if type(params) == "table" and #params > 0 then
        req_obj.params = params
    end
    local body = json.encode(req_obj)

    -- 1. Primary local loopback transport: silent Win32 FFI curl.exe (~15ms, --noproxy "*", zero quoting issues)
    local data, err
    if win32_ffi then
        data, err = aria2_curl_post(body, timeout_sec or 3)
    else
        -- 2. Fallback when FFI is unavailable: http_api_request
        local status, hdata, herr = http_api_request(
            "POST",
            ARIA2_RPC_URL,
            nil,
            body,
            "application/json",
            math.max(5, tonumber(timeout_sec) or 5)
        )
        if not herr and status and status >= 200 and status < 600 and type(hdata) == "table" and (hdata.result ~= nil or hdata.error ~= nil) then
            data, err = hdata, nil
        else
            err = herr or ("aria2 RPC HTTP " .. tostring(status or 0))
        end
    end

    if err then
        return nil, err
    end
    if type(data) == "table" and data.error then
        local msg = type(data.error) == "table" and (data.error.message or json.encode(data.error)) or tostring(data.error)
        return nil, tostring(msg)
    end
    if type(data) == "table" and data.result ~= nil then
        return data.result, nil
    end
    return nil, "Invalid aria2 RPC response (missing result)"
end

local function aria2_is_alive()
    local res, err = aria2_rpc_call("aria2.getVersion", nil, 2)
    if (not err) and type(res) == "table" and res.version ~= nil then
        return true, nil
    end
    return false, err or "aria2.getVersion returned unexpected response"
end

local function aria2_ensure_daemon()
    if aria2_is_alive() then
        return true, nil
    end

    local exe = resolve_aria2_executable()
    if exe == "" then
        return false, "aria2c.exe not found. Drop aria2c.exe in the plugin folder (" .. get_plugin_dir() .. "), add it to PATH, or set 'aria2_path' in config.json."
    end

    local dl_dir = get_active_download_dir():gsub("\\", "/")
    local aria2_log_path = fs.join(get_plugin_dir(), "aria2c.log"):gsub("\\", "/")
    local args = {
        "--enable-rpc",
        "--rpc-listen-port=6800",
        "--rpc-listen-all=false",
        "--quiet=true",
        "--log=" .. aria2_log_path,
        "--log-level=warn",
        "--continue=true",
        "--file-allocation=none",
        "--stream-piece-selector=inorder",
        "--reuse-uri=false",
        "--max-tries=10",
        "--retry-wait=3",
        "--disk-cache=16M",
        "--min-split-size=10M",
        "--max-connection-per-server=8",
        "--split=8",
        "--content-disposition-default-utf8=true",
        "--auto-file-renaming=true",
        "--dir=" .. dl_dir,
    }

    local launched, lerr
    if win32_ffi then
        launched, lerr = launch_detached_ffi(exe, args)
    else
        local quoted = {}
        for _, a in ipairs(args) do
            quoted[#quoted + 1] = "'" .. ps_escape_single(a) .. "'"
        end
        local ps = string.format(
            "Start-Process -FilePath '%s' -ArgumentList @(%s) -WindowStyle Hidden; Write-Output 'OK'",
            ps_escape_single(exe),
            table.concat(quoted, ", ")
        )
        local out, perr = run_powershell(ps, false, 6000)
        launched = (not perr) and out and out:sub(1, 2) == "OK"
        lerr = perr or out
    end

    if not launched then
        return false, "Failed to start aria2c daemon: " .. tostring(lerr)
    end

    state.aria2_spawned_by_plugin = true
    state.aria2_last_dead_ts = 0
    append_log("INFO", string.format("Spawned aria2c RPC daemon (%s) dir='%s'", exe, dl_dir))

    -- Wait briefly for port 6800 to accept JSON-RPC requests
    local last_probe_err = nil
    for _ = 1, 16 do
        local alive, perr = aria2_is_alive()
        if alive then
            return true, nil
        end
        last_probe_err = perr
        if win32_ffi then
            win32_ffi.C.Sleep(250)
        end
    end

    append_log("ERROR", "Timed out waiting for aria2c JSON-RPC on 127.0.0.1:6800: " .. tostring(last_probe_err))
    return false, "Timed out waiting for aria2c JSON-RPC on 127.0.0.1:6800 (" .. tostring(last_probe_err or "no response") .. ")."
end

local function aria2_extract_name(raw)
    if type(raw.bittorrent) == "table" and type(raw.bittorrent.info) == "table" and trim(raw.bittorrent.info.name or "") ~= "" then
        return trim(raw.bittorrent.info.name)
    end
    if type(raw.files) == "table" and type(raw.files[1]) == "table" then
        local f = raw.files[1]
        if trim(f.path or "") ~= "" then
            local b = basename(f.path)
            if b ~= "" then return b end
        end
        if type(f.uris) == "table" and type(f.uris[1]) == "table" and trim(f.uris[1].uri or "") ~= "" then
            local uri = trim(f.uris[1].uri):gsub("[?#].*$", "")
            local b = basename(uri)
            if b ~= "" then return b end
        end
    end
    return "Download " .. tostring(raw.gid or "")
end

local function aria2_extract_file_path(raw)
    if type(raw.files) == "table" and type(raw.files[1]) == "table" and trim(raw.files[1].path or "") ~= "" then
        return normalize_win_path(raw.files[1].path)
    end
    return ""
end

local function sanitize_windows_filename(name)
    local s = sanitize_utf8(trim(name or ""))
    -- Strip common trademark symbols
    s = s:gsub("\226\132\162", "")
    s = s:gsub("\194\174", "")
    s = s:gsub("\194\169", "")
    -- Replace illegal Windows filename characters with space
    s = s:gsub('[<>:"/\\|%?%*]', " ")
    s = s:gsub("[%c]+", " ")
    s = trim(s:gsub("%s+", " "))
    -- Windows forbids trailing dots or spaces in filenames
    s = s:gsub("[%.%s]+$", "")
    if #s > 120 then
        s = trim(s:sub(1, 120)):gsub("[%.%s]+$", "")
    end
    return s
end

file_has_zip_magic = function(path)
    local fh = io.open(path, "rb")
    if not fh then return false end
    local head = fh:read(4)
    fh:close()
    return head == "PK\3\4" or head == "PK\5\6" or head == "PK\7\8"
end

local function is_supported_archive_path(path)
    local low = tostring(path or ""):lower()
    return low:sub(-4) == ".zip"
        or low:sub(-3) == ".7z"
        or low:sub(-4) == ".rar"
        or low:sub(-4) == ".tar"
        or low:sub(-4) == ".tgz"
        or low:sub(-7) == ".tar.gz"
        or low:sub(-7) == ".tar.xz"
        or low:sub(-8) == ".tar.zst"
        or low:sub(-8) == ".tar.bz2"
end

local function strip_archive_ext(path)
    local norm = normalize_win_path(path)
    local low = norm:lower()
    for _, ext in ipairs({ ".tar.zst", ".tar.bz2", ".tar.gz", ".tar.xz", ".zip", ".7z", ".rar", ".tar", ".tgz" }) do
        if low:sub(-#ext) == ext then
            return norm:sub(1, #norm - #ext)
        end
    end
    return norm
end

local function resolve_hatchzip_executable()
    local hz = type(state.config.hatchzip) == "table" and state.config.hatchzip or {}
    local configured = normalize_win_path(hz.exe_path or "")
    local plugin_dir = get_plugin_dir()
    local local_app = get_env_utf8("LOCALAPPDATA")
    local user_profile = get_env_utf8("USERPROFILE")

    local candidates = {}
    if configured ~= "" then
        if configured:match("^%a:\\") or configured:sub(1, 2) == "\\\\" then
            candidates[#candidates + 1] = configured
        else
            candidates[#candidates + 1] = normalize_win_path(fs.join(plugin_dir, configured))
        end
    end
    candidates[#candidates + 1] = normalize_win_path(fs.join(plugin_dir, "hz.exe"))
    candidates[#candidates + 1] = normalize_win_path(fs.join(plugin_dir, "hatchzip.exe"))
    if local_app ~= "" then
        candidates[#candidates + 1] = normalize_win_path(local_app .. [[\Programs\HatchZip\hz.exe]])
        candidates[#candidates + 1] = normalize_win_path(local_app .. [[\Programs\HatchZip\hatchzip.exe]])
    end
    candidates[#candidates + 1] = [[C:\Program Files\HatchZip\hz.exe]]
    candidates[#candidates + 1] = [[C:\Program Files\HatchZip\hatchzip.exe]]
    if user_profile ~= "" then
        candidates[#candidates + 1] = normalize_win_path(user_profile .. [[\scoop\shims\hz.exe]])
        candidates[#candidates + 1] = normalize_win_path(user_profile .. [[\scoop\shims\hatchzip.exe]])
    end

    for _, p in ipairs(candidates) do
        if p ~= "" and is_file(p) then
            return p
        end
    end

    if state.hatchzip_path_checked then
        return state.hatchzip_cached_exe or ""
    end
    state.hatchzip_path_checked = true
    local out = run_powershell(
        "$c = Get-Command hz.exe, hatchzip.exe -ErrorAction SilentlyContinue | Select-Object -First 1; if ($c) { $c.Source }",
        false,
        4000
    )
    local found = normalize_win_path(out or "")
    if found ~= "" and is_file(found) then
        state.hatchzip_cached_exe = found
        return found
    end
    state.hatchzip_cached_exe = ""
    return ""
end

serialize_hatchzip = function()
    local hz = type(state.config.hatchzip) == "table" and state.config.hatchzip or {}
    local exe = resolve_hatchzip_executable()
    local found = exe ~= "" and is_file(exe)
    local enabled = hz.enabled
    if enabled == nil then
        enabled = found
    end
    return {
        enabled = enabled == true,
        exe_path = trim(hz.exe_path or "") ~= "" and normalize_win_path(hz.exe_path) or exe,
        resolved_exe = exe,
        found = found,
        keep_archive = hz.keep_archive == true,
    }
end

function set_hatchzip_config(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local enabled = to_bool(args.enabled, true)
    local exe_path = normalize_win_path(args.exe_path or "")
    local keep_archive = to_bool(args.keep_archive, false)

    state.config.hatchzip = {
        enabled = enabled,
        exe_path = exe_path,
        keep_archive = keep_archive,
    }
    state.hatchzip_path_checked = false
    save_config()

    local info = serialize_hatchzip()
    append_log("INFO", string.format("HatchZip updated: enabled=%s found=%s keep_archive=%s exe='%s'", tostring(info.enabled), tostring(info.found), tostring(info.keep_archive), info.resolved_exe))
    return json.encode({
        ok = true,
        hatchzip = info,
        message = info.enabled
            and (info.found and "HatchZip auto-extraction enabled." or "HatchZip enabled, but hz.exe was not found yet.")
            or "HatchZip auto-extraction disabled.",
    })
end

function browse_hatchzip_exe()
    ensure_initialized()
    local info = serialize_hatchzip()
    local init_dir = (get_env_utf8("LOCALAPPDATA") ~= "" and get_env_utf8("LOCALAPPDATA") or [[C:\Program Files]]) .. [[\Programs\HatchZip]]
    if info.resolved_exe ~= "" then
        local ok_p, parent = pcall(fs.parent_path, info.resolved_exe)
        if ok_p and parent and parent ~= "" then init_dir = parent end
    end
    local paths, err = open_file_dialog(
        "Select HatchZip Executable (hz.exe or hatchzip.exe)",
        "Executable Files (*.exe)|*.exe|All Files (*.*)|*.*",
        init_dir,
        false
    )
    if err then
        return json.encode({ ok = false, error = tostring(err) })
    end
    if not paths or #paths == 0 then
        return json.encode({ ok = true, cancelled = true, hatchzip = info })
    end
    local saved_raw = set_hatchzip_config({
        enabled = true,
        exe_path = paths[1],
        keep_archive = info.keep_archive,
    })
    local saved = decode_json_safe(saved_raw)
    if type(saved) == "table" then
        saved.cancelled = false
        return json.encode(saved)
    end
    return json.encode({ ok = true, cancelled = false, hatchzip = serialize_hatchzip() })
end

function open_download_folder(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local target = normalize_win_path(args.dir or args.path or args.value or "")
    if target == "" then
        target = get_active_download_dir()
    end
    if not is_dir(target) then
        local ok_p, parent = pcall(fs.parent_path, target)
        if ok_p and parent and is_dir(parent) then
            target = parent
        end
    end
    if target == "" or not is_dir(target) then
        return json.encode({ ok = false, error = "Folder not found: " .. tostring(target) })
    end
    if shell_open_ffi(target) then
        return json.encode({ ok = true, dir = target })
    end
    local ps = string.format("Start-Process explorer.exe -ArgumentList '%s'; Write-Output 'OK'", ps_escape_single(target))
    local out, err = run_powershell(ps, false, 5000)
    return json.encode({ ok = (not err and out and out:sub(1, 2) == "OK"), dir = target, error = err })
end

local function list_dir_entries(dir)
    local files, dirs = {}, {}
    if not dir or dir == "" or not is_dir(dir) then
        return files, dirs
    end

    local ok, listed = pcall(fs.list, dir)
    if ok and type(listed) == "table" then
        for _, entry in ipairs(listed) do
            local name = type(entry) == "table" and (entry.name or entry.path) or tostring(entry)
            local base = basename(name)
            if base ~= "" and base ~= "." and base ~= ".." and base:lower():sub(1, 9) ~= ".hatchzip" then
                local full = name:match("^%a:\\") and normalize_win_path(name) or normalize_win_path(fs.join(dir, base))
                if is_dir(full) then
                    dirs[#dirs + 1] = full
                elseif is_file(full) then
                    files[#files + 1] = full
                end
            end
        end
        return files, dirs
    end

    -- Fallback via PowerShell if fs.list is unavailable
    local ps = string.format(
        "if (Test-Path -LiteralPath '%s') { " ..
        "  $items = @(Get-ChildItem -LiteralPath '%s' -Force | Where-Object { $_.Name -notlike '.hatchzip*' }); " ..
        "  ConvertTo-Json -InputObject ([PSCustomObject]@{ " ..
        "    files = @($items | Where-Object { -not $_.PSIsContainer } | ForEach-Object { $_.FullName }); " ..
        "    dirs = @($items | Where-Object { $_.PSIsContainer } | ForEach-Object { $_.FullName }) " ..
        "  }) -Compress " ..
        "} else { '{\"files\":[],\"dirs\":[]}' }",
        ps_escape_single(dir),
        ps_escape_single(dir)
    )
    local out = run_powershell(ps, false, 6000)
    local decoded = decode_json_safe(out)
    if type(decoded) == "table" then
        if type(decoded.files) == "table" then
            for _, f in ipairs(decoded.files) do
                if type(f) == "string" and trim(f) ~= "" then files[#files + 1] = normalize_win_path(f) end
            end
        elseif type(decoded.files) == "string" and trim(decoded.files) ~= "" then
            files[#files + 1] = normalize_win_path(decoded.files)
        end
        if type(decoded.dirs) == "table" then
            for _, d in ipairs(decoded.dirs) do
                if type(d) == "string" and trim(d) ~= "" then dirs[#dirs + 1] = normalize_win_path(d) end
            end
        elseif type(decoded.dirs) == "string" and trim(decoded.dirs) ~= "" then
            dirs[#dirs + 1] = normalize_win_path(decoded.dirs)
        end
    end
    return files, dirs
end

-- Returns the inner archive path ONLY when the extracted folder contains exclusively
-- a single archive file (optionally wrapped inside single-child folders) and NO other files.
local function find_sole_nested_archive(root_dir)
    if not root_dir or root_dir == "" or not is_dir(root_dir) then
        return nil
    end
    local cur = normalize_win_path(root_dir)
    for _ = 1, 3 do
        local files, dirs = list_dir_entries(cur)
        if #files == 0 and #dirs == 1 then
            cur = dirs[1]
        elseif #files == 1 and #dirs == 0 then
            local candidate = files[1]
            if is_supported_archive_path(candidate) then
                return candidate
            end
            if file_has_zip_magic(candidate) then
                local renamed = candidate .. ".zip"
                if not is_file(renamed) and os.rename(candidate, renamed) then
                    append_log("INFO", string.format("Detected extensionless sole nested ZIP; renamed '%s' -> '%s'", candidate, renamed))
                    return renamed
                end
            end
            return nil
        else
            -- Other files or multiple entries exist -> leave completely untouched
            return nil
        end
    end
    return nil
end

local function maybe_start_hatchzip_extract(gid, archive_path)
    state.aria2_extract = state.aria2_extract or {}
    if state.aria2_extract[gid] then return end
    if not is_file(archive_path) then return end

    -- Safety net: if a server omitted .zip on an archive (e.g. UUID filename), detect ZIP magic bytes and append .zip
    if not is_supported_archive_path(archive_path) then
        if file_has_zip_magic(archive_path) then
            local renamed = archive_path .. ".zip"
            if not is_file(renamed) and os.rename(archive_path, renamed) then
                append_log("INFO", string.format("Detected extensionless ZIP archive; renamed '%s' -> '%s'", archive_path, renamed))
                archive_path = renamed
            else
                return
            end
        else
            return
        end
    end

    local hz = serialize_hatchzip()
    if not hz.enabled or not hz.found or hz.resolved_exe == "" then return end

    local initial_size = get_file_size_bytes(archive_path) or 0
    local out_dir = strip_archive_ext(archive_path)
    local args = { "extract", archive_path }
    if hz.keep_archive then
        args[#args + 1] = "--keep-archive"
    else
        args[#args + 1] = "--yes"
    end

    local hProc, lerr = launch_tracked_console_ffi(hz.resolved_exe, args)
    if not hProc then
        append_log("ERROR", string.format("Failed to start HatchZip for '%s': %s", archive_path, tostring(lerr)))
        state.aria2_extract[gid] = {
            state = "error",
            archive_path = archive_path,
            out_dir = out_dir,
            error = tostring(lerr),
        }
        return
    end

    local now = os.time()
    state.aria2_extract[gid] = {
        state = "extracting",
        pass = 1,
        exe_path = hz.resolved_exe,
        hProcess = hProc,
        archive_path = archive_path,
        out_dir = out_dir,
        keep_archive = hz.keep_archive,
        initial_size = initial_size,
        last_remaining = initial_size,
        last_ts = now,
        speed_bps = 0,
        progress = 0,
    }
    append_log("INFO", string.format("Started HatchZip extraction (pass 1) for gid=%s archive='%s' (in_place=%s)", gid, archive_path, tostring(not hz.keep_archive)))
end

local function update_hatchzip_extract_job(gid)
    if type(state.aria2_extract) ~= "table" then return nil end
    local job = state.aria2_extract[gid]
    if not job then return nil end

    if job.state == "extracting" and job.hProcess then
        local exited, code = poll_process_exit_ffi(job.hProcess)
        if exited then
            pcall(win32_ffi.C.CloseHandle, job.hProcess)
            job.hProcess = nil
            if code == 0 then
                local cur_pass = tonumber(job.pass) or 1
                -- If pass 1 extracted ONLY another archive (no other files), run HatchZip once more on it
                if cur_pass < 2 and job.out_dir and job.out_dir ~= "" then
                    local inner_archive = find_sole_nested_archive(job.out_dir)
                    local hz_exe = trim(job.exe_path or "")
                    if hz_exe == "" then hz_exe = resolve_hatchzip_executable() end
                    if inner_archive and hz_exe ~= "" and is_file(hz_exe) then
                        local inner_size = get_file_size_bytes(inner_archive) or 0
                        local inner_out_dir = strip_archive_ext(inner_archive)
                        local args = { "extract", inner_archive }
                        if job.keep_archive then
                            args[#args + 1] = "--keep-archive"
                        else
                            args[#args + 1] = "--yes"
                        end
                        local hProc2, lerr2 = launch_tracked_console_ffi(hz_exe, args)
                        if hProc2 then
                            local now = os.time()
                            job.pass = cur_pass + 1
                            job.hProcess = hProc2
                            job.archive_path = inner_archive
                            job.out_dir = inner_out_dir
                            job.initial_size = inner_size
                            job.last_remaining = inner_size
                            job.last_ts = now
                            job.speed_bps = 0
                            job.progress = 0
                            job.processed_bytes = 0
                            append_log("INFO", string.format("Detected sole nested archive '%s'; started HatchZip pass %d/2 for gid=%s", inner_archive, job.pass, gid))
                            return job
                        else
                            append_log("WARN", string.format("Failed to start HatchZip pass 2 for '%s': %s", inner_archive, tostring(lerr2)))
                        end
                    end
                end

                job.state = "done"
                job.progress = 100
                job.speed_bps = 0
                append_log("INFO", string.format("HatchZip extraction completed (pass %d) for gid=%s -> '%s'", cur_pass, gid, job.out_dir))
            else
                job.state = "error"
                job.speed_bps = 0
                job.error = "HatchZip exited with code " .. tostring(code)
                append_log("ERROR", string.format("HatchZip extraction failed for gid=%s: %s", gid, job.error))
            end
        else
            -- In-place extraction shrinks the archive from initial_size -> 0 bytes, giving exact live progress!
            local now = os.time()
            if (not job.keep_archive) and (job.initial_size or 0) > 0 then
                local rem = get_file_size_bytes(job.archive_path) or 0
                local processed = math.max(0, job.initial_size - rem)
                local dt = math.max(1, now - (job.last_ts or now))
                local delta = math.max(0, (job.last_remaining or rem) - rem)
                if delta > 0 or dt >= 2 then
                    job.speed_bps = math.floor((delta / dt) * 100 + 0.5) / 100
                    job.last_remaining = rem
                    job.last_ts = now
                end
                job.progress = math.min(99.9, math.floor((processed / job.initial_size) * 1000 + 0.5) / 10)
                job.processed_bytes = processed
            end
        end
    end

    return job
end

local function aria2_normalize_item(raw)
    local gid = tostring(raw.gid or "")
    local st = tostring(raw.status or "waiting"):lower()
    local total = tonumber(raw.totalLength) or 0
    local completed = tonumber(raw.completedLength) or 0
    local speed = tonumber(raw.downloadSpeed) or 0
    local progress = 0
    local file_path = aria2_extract_file_path(raw)
    local extract_dir = ""
    local extracted = false

    state.aria2_seen_active = state.aria2_seen_active or {}
    if st == "active" or st == "waiting" or st == "paused" then
        state.aria2_seen_active[gid] = true
    end

    if st == "complete" then
        progress = 100
        if total <= 0 and completed > 0 then total = completed end
        speed = 0
        -- Auto-trigger HatchZip extraction for archives that just finished downloading
        if state.aria2_seen_active[gid] and file_path ~= "" then
            maybe_start_hatchzip_extract(gid, file_path)
        end
        local ex = update_hatchzip_extract_job(gid)
        if ex then
            extract_dir = ex.out_dir or ""
            if ex.state == "extracting" then
                st = "extracting"
                progress = ex.progress or 0
                speed = ex.speed_bps or 0
                if (ex.initial_size or 0) > 0 then
                    total = ex.initial_size
                    completed = ex.processed_bytes or 0
                end
            elseif ex.state == "done" then
                extracted = true
                progress = 100
            end
        end
    elseif total > 0 then
        progress = math.min(99.9, math.floor((completed / total) * 10000 + 0.5) / 100)
    end

    local meta = (type(state.config.aria2_meta) == "table" and state.config.aria2_meta[gid]) or nil
    local app_id = meta and trim(meta.app_id or "") or ""
    local game_title = meta and trim(meta.game_title or "") or ""
    local image_url = meta and trim(meta.image_url or "") or ""
    if image_url == "" and app_id ~= "" then
        image_url = "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/" .. app_id .. "/header.jpg"
    end

    return {
        gid = gid,
        name = aria2_extract_name(raw),
        dir = trim(raw.dir or ""),
        extract_dir = extract_dir,
        extracted = extracted,
        game_title = game_title,
        app_id = app_id,
        image_url = image_url,
        status = st,
        total_bytes = total,
        completed_bytes = completed,
        speed_bps = speed,
        progress = progress,
    }
end

aria2_queue_urls = function(urls, filename, target_dir, meta)
    if type(urls) ~= "table" or #urls == 0 then
        return { ok = false, error = "No download URLs provided.", manager_name = "aria2c (Steam Queue)" }
    end

    state.aria2_last_dead_ts = 0
    local ok_daemon, derr = aria2_ensure_daemon()
    if not ok_daemon then
        return { ok = false, error = tostring(derr), manager_name = "aria2c (Steam Queue)" }
    end

    local final_dir = (target_dir and trim(target_dir) ~= "")
        and normalize_win_path(target_dir)
        or get_active_download_dir()

    local meta_app_id = (type(meta) == "table" and trim(meta.app_id or "")) or ""
    local meta_title = (type(meta) == "table" and trim(meta.game_title or "")) or ""
    local meta_image = (type(meta) == "table" and trim(meta.image_url or "")) or ""
    if meta_image == "" and meta_app_id ~= "" then
        meta_image = "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/" .. meta_app_id .. "/header.jpg"
    end

    local gids = {}
    local last_err = nil
    for _, raw_u in ipairs(urls) do
        local valid, cleaned_or_err = validate_download_url(raw_u)
        if valid then
            local is_torbox_zip = cleaned_or_err:lower():find("zip_link=true", 1, true) ~= nil
                or cleaned_or_err:lower():find("/zip/", 1, true) ~= nil
            local opts = {
                ["file-allocation"] = "none",
                ["stream-piece-selector"] = "inorder",
                ["min-split-size"] = "10M",
            }
            -- TorBox's dynamic /zip/ endpoint ignores Range headers (errorCode=8 if split > 1)
            -- and redirects to an extensionless UUID path (/zip/<uuid>), so always assign a clean .zip filename
            local effective_out = (#urls == 1 and filename and trim(filename) ~= "") and trim(filename) or ""
            if is_torbox_zip then
                opts["split"] = "1"
                opts["max-connection-per-server"] = "1"
                if effective_out == "" then
                    local base_label = sanitize_windows_filename(meta_title)
                    if base_label == "" then
                        local tid = cleaned_or_err:match("torrent_id=([^&]+)") or "download"
                        base_label = "TorBox_" .. sanitize_windows_filename(tid)
                    end
                    if base_label:lower():sub(-4) ~= ".zip" then
                        effective_out = base_label .. ".zip"
                    else
                        effective_out = base_label
                    end
                elseif effective_out:lower():sub(-4) ~= ".zip" then
                    effective_out = effective_out .. ".zip"
                end
            end
            if final_dir ~= "" then opts.dir = final_dir end
            if effective_out ~= "" then
                opts.out = effective_out
            end
            local gid, rerr = aria2_rpc_call("aria2.addUri", { { cleaned_or_err }, opts }, 5)
            if gid and not rerr then
                local gid_str = tostring(gid)
                gids[#gids + 1] = gid_str
                state.aria2_seen_active = state.aria2_seen_active or {}
                state.aria2_seen_active[gid_str] = true
                state.config.aria2_meta = state.config.aria2_meta or {}
                state.config.aria2_meta[gid_str] = {
                    app_id = meta_app_id,
                    game_title = meta_title,
                    image_url = meta_image,
                    original_url = cleaned_or_err,
                    dir = final_dir,
                    filename = effective_out,
                    retry_count = (type(meta) == "table" and tonumber(meta.retry_count)) or 0,
                }
                save_config()
                append_log("INFO", string.format("Queued aria2 download gid=%s app_id=%s zip=%s url=%s", gid_str, meta_app_id, tostring(is_torbox_zip), cleaned_or_err))
            else
                last_err = tostring(rerr or "aria2.addUri failed")
                append_log("ERROR", "aria2.addUri failed: " .. last_err)
            end
        else
            last_err = tostring(cleaned_or_err)
        end
    end

    if #gids == 0 then
        return {
            ok = false,
            error = last_err or "aria2c failed to queue download.",
            manager_name = "aria2c (Steam Queue)",
        }
    end

    return {
        ok = true,
        gid = gids[1],
        gids = gids,
        sent_count = #gids,
        total = #urls,
        url = urls[1],
        dir = final_dir,
        manager_name = "aria2c (Steam Queue)",
        message = #gids == 1
            and "Queued download in aria2c (Steam Queue) — track progress in Steam's bottom bar & Downloads page."
            or string.format("Queued %d download(s) in aria2c (Steam Queue).", #gids),
    }
end

function aria2_add_download(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local raw_url = trim(args.url or args.value or "")
    local filename = trim(args.filename or "")
    local target_dir = trim(args.dir or "")
    local app_id = trim(args.app_id or "")
    local game_title = trim(args.game_title or "")
    local image_url = trim(args.image_url or "")
    return json.encode(aria2_queue_urls({ raw_url }, filename, target_dir, { app_id = app_id, game_title = game_title, image_url = image_url }))
end

local function aria2_requeue_gid(old_gid, row_opt, is_auto)
    local meta = (type(state.config.aria2_meta) == "table" and state.config.aria2_meta[old_gid]) or {}
    local orig_url = trim(meta.original_url or "")
    local target_dir = trim(meta.dir or "")
    local out_name = trim(meta.filename or "")

    -- Fall back to extracting URI & file path directly from aria2c if meta didn't store it
    local info = row_opt or aria2_rpc_call("aria2.tellStatus", { old_gid, { "dir", "files" } }, 3)
    if type(info) == "table" then
        if target_dir == "" then target_dir = trim(info.dir or "") end
        if type(info.files) == "table" and type(info.files[1]) == "table" then
            local f = info.files[1]
            if out_name == "" and trim(f.path or "") ~= "" then
                out_name = basename(f.path)
            end
            if orig_url == "" and type(f.uris) == "table" and type(f.uris[1]) == "table" then
                orig_url = trim(f.uris[1].uri or "")
            end
        end
    end

    if orig_url == "" then
        return { ok = false, error = "Cannot retry download: original URL unavailable." }
    end

    local next_retries = is_auto and ((tonumber(meta.retry_count) or 0) + 1) or 0
    -- Remove old stopped error record from aria2c (keeping partial file + .aria2 intact so --continue=true resumes!)
    pcall(aria2_rpc_call, "aria2.removeDownloadResult", { old_gid }, 3)
    if type(state.config.aria2_meta) == "table" and state.config.aria2_meta[old_gid] ~= nil then
        state.config.aria2_meta[old_gid] = nil
    end

    local res = aria2_queue_urls({ orig_url }, out_name, target_dir, {
        app_id = meta.app_id or "",
        game_title = meta.game_title or "",
        image_url = meta.image_url or "",
        retry_count = next_retries,
    })
    if res.ok then
        append_log("INFO", string.format("%s-retried aria2 download old_gid=%s -> new_gid=%s (attempt %d, resuming with --continue=true)", is_auto and "Auto" or "Manual", old_gid, tostring(res.gid), next_retries))
    end
    return res
end

function aria2_retry(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local gid = trim(args.gid or args.value or "")
    if gid == "" then return json.encode({ ok = false, error = "Missing gid." }) end
    state.aria2_last_items = nil
    state.aria2_busy_misses = 0
    return json.encode(aria2_requeue_gid(gid, nil, false))
end

function aria2_get_downloads()
    ensure_initialized()
    local now = os.time()
    local has_cached = type(state.aria2_last_items) == "table" and #state.aria2_last_items > 0

    if (not state.aria2_spawned_by_plugin) and (not has_cached) and state.aria2_last_dead_ts and (now - state.aria2_last_dead_ts) < 5 then
        return "[]"
    end

    local fields = { "gid", "status", "errorCode", "errorMessage", "dir", "totalLength", "completedLength", "downloadSpeed", "files", "bittorrent" }
    local batch = {
        { methodName = "aria2.tellActive", params = { fields } },
        { methodName = "aria2.tellWaiting", params = { 0, 50, fields } },
        { methodName = "aria2.tellStopped", params = { 0, 20, fields } },
    }

    -- Single system.multicall RPC instead of 4 separate calls (4x faster, less contention during heavy disk I/O)
    local mc_res, mc_err = aria2_rpc_call("system.multicall", { batch }, 4)
    if mc_err or type(mc_res) ~= "table" then
        -- During heavy disk writes/allocation, aria2c's single-threaded event loop can pause RPC briefly.
        -- Keep returning the last known snapshot for up to 30 consecutive transient timeouts so the UI never blinks out!
        if has_cached and (state.aria2_busy_misses or 0) < 30 then
            state.aria2_busy_misses = (state.aria2_busy_misses or 0) + 1
            return json.encode(state.aria2_last_items)
        end
        state.aria2_last_items = nil
        state.aria2_busy_misses = 0
        state.aria2_last_dead_ts = now
        return "[]"
    end

    state.aria2_last_dead_ts = 0
    state.aria2_busy_misses = 0

    local combined = {}
    local seen = {}
    local retryable_codes = { ["2"] = true, ["6"] = true, ["8"] = true, ["19"] = true, ["22"] = true, ["29"] = true }

    for _, slot in ipairs(mc_res) do
        local rows = (type(slot) == "table" and type(slot[1]) == "table") and slot[1] or nil
        if type(rows) == "table" then
            for _, row in ipairs(rows) do
                if type(row) == "table" then
                    local gid = tostring(row.gid or "")
                    local st = tostring(row.status or ""):lower()
                    if gid ~= "" and not seen[gid] and st ~= "removed" then
                        seen[gid] = true
                        -- Auto-refresh & resume if a TorBox/CDN presigned token expired mid-download (e.g. HTTP 400 at 43%)!
                        local err_code = tostring(row.errorCode or "")
                        local meta = (type(state.config.aria2_meta) == "table" and state.config.aria2_meta[gid]) or nil
                        local retry_count = meta and (tonumber(meta.retry_count) or 0) or 0
                        if st == "error" and retryable_codes[err_code] and state.aria2_seen_active and state.aria2_seen_active[gid] and retry_count < 6 then
                            local retried = aria2_requeue_gid(gid, row, true)
                            if retried and retried.ok then
                                local resumed_item = aria2_normalize_item(row)
                                resumed_item.gid = tostring(retried.gid or gid)
                                resumed_item.status = "active"
                                combined[#combined + 1] = resumed_item
                            else
                                combined[#combined + 1] = aria2_normalize_item(row)
                            end
                        else
                            combined[#combined + 1] = aria2_normalize_item(row)
                        end
                    end
                end
            end
        end
    end

    state.aria2_last_items = combined
    if #combined == 0 then
        return "[]"
    end
    return json.encode(combined)
end

function aria2_pause(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local gid = trim(args.gid or args.value or "")
    if gid == "" then return json.encode({ ok = false, error = "Missing gid." }) end
    local res, err = aria2_rpc_call("aria2.pause", { gid }, 3)
    if err then
        res, err = aria2_rpc_call("aria2.forcePause", { gid }, 3)
    end
    if err then
        return json.encode({ ok = false, gid = gid, error = tostring(err) })
    end
    return json.encode({ ok = true, gid = tostring(res or gid) })
end

function aria2_resume(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local gid = trim(args.gid or args.value or "")
    if gid == "" then return json.encode({ ok = false, error = "Missing gid." }) end
    local res, err = aria2_rpc_call("aria2.unpause", { gid }, 3)
    if err then
        return json.encode({ ok = false, gid = gid, error = tostring(err) })
    end
    return json.encode({ ok = true, gid = tostring(res or gid) })
end

local function delete_file_with_retry(file_path)
    local p = normalize_win_path(file_path)
    if p == "" then return false end
    for attempt = 1, 4 do
        if not is_file(p) then
            return attempt > 1
        end
        local ok_rm = os.remove(p)
        if ok_rm then return true end
        local ok_fs = pcall(fs.remove, p)
        if ok_fs and not is_file(p) then return true end
        if attempt < 4 and win32_ffi then
            win32_ffi.C.Sleep(250)
        end
    end
    return not is_file(p)
end

function aria2_remove(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local gid = trim(args.gid or args.value or "")
    if gid == "" then return json.encode({ ok = false, error = "Missing gid." }) end

    -- Inspect status and file paths BEFORE removing so we can clean up partial files on Cancel
    -- (never delete finished files when clearing a Completed download!)
    local files_to_delete = {}
    local info = aria2_rpc_call("aria2.tellStatus", { gid, { "status", "files" } }, 3)
    if type(info) == "table" then
        local st = tostring(info.status or ""):lower()
        if st ~= "complete" and type(info.files) == "table" then
            for _, f in ipairs(info.files) do
                if type(f) == "table" and trim(f.path or "") ~= "" then
                    local fpath = normalize_win_path(f.path)
                    if fpath ~= "" then
                        files_to_delete[#files_to_delete + 1] = fpath
                        files_to_delete[#files_to_delete + 1] = fpath .. ".aria2"
                    end
                end
            end
        end
    end

    local ok_any = false
    local last_err = nil
    local _, err1 = aria2_rpc_call("aria2.forceRemove", { gid }, 3)
    if not err1 then
        ok_any = true
    else
        last_err = err1
        local _, err2 = aria2_rpc_call("aria2.remove", { gid }, 3)
        if not err2 then ok_any = true else last_err = err2 end
    end

    local _, err3 = aria2_rpc_call("aria2.removeDownloadResult", { gid }, 3)
    if not err3 then ok_any = true elseif not ok_any then last_err = err3 end

    if ok_any then
        state.aria2_last_items = nil
        state.aria2_busy_misses = 0
        -- Give aria2c a brief moment to release file handles, then delete partial files + .aria2
        local deleted_count = 0
        if #files_to_delete > 0 then
            if win32_ffi then
                win32_ffi.C.Sleep(200)
            end
            for _, fpath in ipairs(files_to_delete) do
                if delete_file_with_retry(fpath) then
                    deleted_count = deleted_count + 1
                    append_log("INFO", "Deleted canceled partial file: " .. fpath)
                end
            end
        end

        if type(state.config.aria2_meta) == "table" and state.config.aria2_meta[gid] ~= nil then
            state.config.aria2_meta[gid] = nil
            save_config()
        end
        return json.encode({ ok = true, gid = gid, deleted_files = deleted_count })
    end
    return json.encode({ ok = false, gid = gid, error = tostring(last_err or "Failed to remove download.") })
end

function send_to_fdm(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local url = trim(args.url or args.value or "")
    return json.encode(launch_manager_for_urls({ url }))
end

function send_batch_to_fdm(payload)
    ensure_initialized()
    local args = unpack_payload(payload)
    local raw_urls = args.urls or args.value
    local list = {}

    if type(raw_urls) == "table" then
        for _, u in ipairs(raw_urls) do
            if type(u) == "string" and trim(u) ~= "" then
                list[#list + 1] = trim(u)
            end
        end
    elseif type(raw_urls) == "string" then
        local decoded = decode_json_safe(raw_urls)
        if type(decoded) == "table" then
            for _, u in ipairs(decoded) do
                if type(u) == "string" and trim(u) ~= "" then
                    list[#list + 1] = trim(u)
                end
            end
        elseif trim(raw_urls) ~= "" then
            list[1] = trim(raw_urls)
        end
    end

    return json.encode(launch_manager_for_urls(list))
end

-- ---------------------------------------------------------------------------
-- Millennium Lifecycle Hooks
-- ---------------------------------------------------------------------------

local function on_load()
    millennium.ready()
    local ok, err = pcall(ensure_initialized)
    if not ok then
        append_log("ERROR", "Initialization error: " .. tostring(err))
    else
        append_log(
            "INFO",
            string.format(
                "Loaded %s (sources=%d, theme=%s, manager='%s', silent_ffi=%s)",
                PLUGIN_NAME,
                #state.config.sources,
                state.config.theme,
                state.config.download_manager.name,
                tostring(win32_ffi ~= nil)
            )
        )
    end
end

local function on_frontend_loaded()
    append_log("INFO", "Frontend connected.")
end

local function on_unload()
    if type(state.aria2_extract) == "table" and win32_ffi then
        for _, job in pairs(state.aria2_extract) do
            if type(job) == "table" and job.hProcess then
                pcall(win32_ffi.C.CloseHandle, job.hProcess)
                job.hProcess = nil
            end
        end
    end
    if state.aria2_spawned_by_plugin then
        pcall(aria2_rpc_call, "aria2.shutdown", nil, 1)
        state.aria2_spawned_by_plugin = false
    end
    append_log("INFO", "Backend unloading.")
end

return {
    on_load = on_load,
    on_frontend_loaded = on_frontend_loaded,
    on_unload = on_unload,
}
