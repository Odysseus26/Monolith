export const FILETYPES = [
    // --- Dotfiles / metadata ---
    ".gitignore", ".gitattributes", ".gitmodules",
    ".dockerignore", ".npmignore", ".eslintignore",
    ".ds_store", ".thumbs.db",

    // --- Secrets / credentials (don't leak these) ---
    ".env", ".npmrc", ".pypirc", ".netrc", ".htpasswd",
    ".secrets", ".secret",
    ".pem", ".key", ".crt", ".cer", ".p12", ".pfx", ".jks", ".keystore",
    ".asc", ".gpg", ".kdbx",

    // --- Lock / log / build artifacts ---
    ".lock", ".log", ".map", ".min.js", ".min.css",

    // --- Structured data / config ---
    ".json", ".yaml", ".yml", ".toml", ".xml",
    ".csv", ".tsv", ".parquet", ".avro",
    ".db", ".sqlite", ".sqlite3", ".mdb",

    // --- Images ---
    ".png", ".jpg", ".jpeg", ".gif", ".bmp", ".ico", ".svg", ".webp",
    ".tiff", ".tif", ".avif", ".heic", ".heif", ".psd", ".ai", ".eps",

    // --- Video ---
    ".mp4", ".mov", ".avi", ".mkv", ".webm", ".flv", ".wmv",
    ".m4v", ".mpeg", ".mpg",

    // --- Audio ---
    ".mp3", ".wav", ".ogg", ".flac", ".aac", ".m4a", ".wma", ".opus",

    // --- Archives ---
    ".zip", ".tar", ".gz", ".tgz", ".bz2", ".xz", ".7z", ".rar",
    ".zst", ".lz", ".lzma", ".iso",

    // --- Executables / binaries / bytecode ---
    ".exe", ".dll", ".so", ".dylib", ".bin", ".app", ".deb", ".rpm",
    ".msi", ".dmg", ".apk", ".ipa", ".wasm",
    ".pyc", ".pyo", ".class", ".o", ".obj", ".a", ".lib",

    // --- Fonts ---
    ".ttf", ".otf", ".woff", ".woff2", ".eot",

    // --- Documents ---
    ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".odt",

    // --- ML / data blobs ---
    ".pt", ".pth", ".onnx", ".h5", ".pkl", ".pickle", ".npy", ".npz",
    ".ckpt", ".safetensors",

    ".gitkeep",
];

const IGNORED_SUFFIXES = FILETYPES.map((t) => t.toLowerCase());

// Names that carry arbitrary suffixes on purpose: `.env.local`, `.env.prod`, …
const IGNORED_PREFIXES = [".env."];

export function isIgnored(fileName) {
    const name = fileName.toLowerCase();
    if (IGNORED_SUFFIXES.some((suffix) => name.endsWith(suffix))) return true;
    if (IGNORED_PREFIXES.some((prefix) => name.startsWith(prefix))) return true;
    return false;
}

// Folders that should never be descended into.
// Matched by name (case-insensitive) during directory traversal.
export const IGNORED_FOLDERS = [
    "node_modules",
    "bower_components",
    "jspm_packages",
    ".git",
    ".svn",
    ".hg",
    "dist",
    "build",
    "out",
    "coverage",
    ".next",
    ".nuxt",
    ".svelte-kit",
    ".parcel-cache",
    ".turbo",
    ".cache",
    "vendor",
    "target",
    ".venv",
    "venv",
    "__pycache__",
    ".idea",
    ".vscode",
    "tmp",
    ".tmp"
];

const IGNORED_FOLDER_NAMES = IGNORED_FOLDERS.map((f) => f.toLowerCase());

export function isIgnoredFolder(folderName) {
    return IGNORED_FOLDER_NAMES.includes(folderName.toLowerCase());
}
