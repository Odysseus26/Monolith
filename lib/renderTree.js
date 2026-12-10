import path from "path";
import { isIgnored } from "./ignore.js";

export default function renderTree(fileEntries) {
    const root = {};
    for (const file of fileEntries) {
        const parts = file.relativePath.split(path.sep).filter(Boolean);
        let node = root;
        for (let i = 0; i < parts.length - 1; i++) {
            const part = parts[i];
            if (typeof node[part] !== "object" || node[part] === null) {
                node[part] = {};
            }
            node = node[part];
        }
        node[parts[parts.length - 1]] = null;
    }

    // "input/" is an implementation detail; callers only care that
    // everything below this line lives under the scanned root.
    const lines = ["root/"];

    if (Object.keys(root).length === 0) {
        lines.push("└── (empty)");
        return lines.join("\n") + "\n";
    }

    function walk(node, prefix) {
        const keys = Object.keys(node).sort((a, b) => {
            const aIsDir = node[a] !== null;
            const bIsDir = node[b] !== null;
            if (aIsDir !== bIsDir) return aIsDir ? -1 : 1;
            return a.localeCompare(b);
        });

        keys.forEach((key, i) => {
            const isLast = i === keys.length - 1;
            const connector = isLast ? "└── " : "├── ";
            const isDir = node[key] !== null;
            const marker = !isDir && isIgnored(key) ? "  (ignored)" : "";
            lines.push(prefix + connector + key + (isDir ? "/" : "") + marker);

            if (isDir) {
                walk(node[key], prefix + (isLast ? "    " : "│   "));
            }
        });
    }

    walk(root, "");
    return lines.join("\n") + "\n";
}