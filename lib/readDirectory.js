import fs from "fs";
import path from "path";
import { isIgnoredFolder } from "./ignore.js";

export default function readFileDirectory(target = "./input") {
    return fs.readdirSync(target).flatMap(file => {
        const location = path.join(target, file);
        const stats = fs.statSync(location);

        if (stats.isDirectory()) {
            if (isIgnoredFolder(file)) return [];
            return readFileDirectory(location);
        }

        return [{
            name: file,
            path: location,
            relativePath: path.relative("./input", location),
            extension: path.extname(file).toLowerCase(),
            folder: path.dirname(
                path.relative("./input", location)
            )
        }];
    });
}
