import ReadCode from "./lib/convert.js";
import readFileDirectory from "./lib/readDirectory.js";
import { isIgnored } from "./lib/ignore.js";
import {
    sortByFolder,
    sortByExtension
} from "./lib/sort.js";
import renderTree from "./lib/renderTree.js";
import fs from "fs";
import path from "path";

const DIRECTORY = "./input";
const OUTPUT_DIR = "output";
const DIRECTORY_TREE_FILE = path.join(OUTPUT_DIR, "DIRECTORY.txt");

const SORTERS = {
    FOLDER: sortByFolder,
    FILE_EXTENSION: sortByExtension
};
const SORT_OPTIONS = Object.keys(SORTERS);


if (process.argv.includes("--list")) {
    process.stdout.write(SORT_OPTIONS.join("\n") + "\n");
    process.exit(0);
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
    console.log("Usage: node menu.js <SORT_ON>");
    console.log("       node menu.js --list");
    console.log("");
    console.log("SORT_ON is one of: " + SORT_OPTIONS.join(", "));
    process.exit(0);
}

const requested = (process.argv[2] ?? "").toUpperCase();
if (!requested) {
    console.error("Error: no sort option given.");
    console.error("Run via ./run.sh, or pass one of: " + SORT_OPTIONS.join(", "));
    process.exit(1);
}
if (!SORTERS[requested]) {
    console.error(`Error: SORT_ON "${requested}" not valid.`);
    console.error("Valid options: " + SORT_OPTIONS.join(", "));
    process.exit(1);
}
const SORT_ON = requested;

const resolvedOut = path.resolve(OUTPUT_DIR);
const resolvedIn = path.resolve(DIRECTORY);
const resolvedRoot = path.parse(resolvedOut).root;

if (resolvedOut === resolvedIn || resolvedOut === resolvedRoot) {
    throw new Error(`Refusing to wipe unsafe OUTPUT_DIR: ${OUTPUT_DIR}`);
}

fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const allFiles = readFileDirectory(DIRECTORY);
fs.writeFileSync(DIRECTORY_TREE_FILE, renderTree(allFiles), "utf8");

const files = allFiles.filter((file) => !isIgnored(file.name));
const sortedFiles = SORTERS[SORT_ON](files);

for (const key in sortedFiles) {
    const group = sortedFiles[key];
    let output = OUTPUT_DIR + "/";

    if (SORT_ON === "FOLDER") {
        const folderName = (key === "." || key === "") ? "ROOT" : key;
        output += folderName;

        const tag = group[0].extension;
        let tagSame = true;
        for (let i = 1; i < group.length; i++) {
            if (group[i].extension !== tag) {
                tagSame = false;
                break;
            }
        }
        output += tagSame ? tag : ".txt";
    } else {
        output += "main" + key;
    }

    fs.mkdirSync(path.dirname(output), { recursive: true });

    const contentArray = [];
    for (let i = 0; i < group.length; i++) {
        contentArray.push(group[i].path);
        contentArray.push(ReadCode(group[i].path));
    }
    fs.writeFileSync(output, contentArray.join("\n"), "utf8");
}

