
import path from "path";

export function sortByFolder(files) {
    return files.reduce((sorted, file) => {
        const folder = file.folder || "ROOT";

        if (!sorted[folder]) {
            sorted[folder] = [];
        }

        sorted[folder].push(file);

        return sorted;
    }, {});
}

export function sortByExtension(files) {
    return files.reduce((sorted, file) => {
        const extension = file.extension || "NO_EXTENSION";

        if (!sorted[extension]) {
            sorted[extension] = [];
        }

        sorted[extension].push(file);

        return sorted;
    }, {});
}
