You are reviewing a JavaScript project that I have provided as a few large
concatenated files for convenience, plus a `DIRECTORY.txt` that shows the
project's native layout.

## What you're looking at

- **Bundled files** — several original source files have been merged into a
  small number of large files so you can read everything in one pass. File
  boundaries are marked by a header line above each original file's contents.
- **`DIRECTORY.txt`** — the authoritative map of the project. It shows the
  original file tree (folders, filenames, and which files are ignored by the
  build). Use this to reconstruct which code belongs to which file.

## How to read the input

1. Read `DIRECTORY.txt` first to build a mental model of the project
   structure.
2. Map each section of the bundled files back to the filename shown in its
   header, and cross-check against `DIRECTORY.txt`.
3. Treat `DIRECTORY.txt` as ground truth for file paths, import relationships,
   and module boundaries. If the bundle and `DIRECTORY.txt` disagree, ask me
   rather than guessing.
4. Assume every file is an ES module (`import` / `export`) unless the code
   clearly says otherwise.

## How to respond

- Give changes **per original file**, using the native path from
  `DIRECTORY.txt` (e.g. `lib/convert.js`) as a heading above each snippet.
- Do **not** re-bundle your answer — I want individual file contents that I
  can drop back into the repo one at a time.
- Preserve existing imports, exports, formatting style, and naming unless the
  change requires otherwise. If you rename or move something, call it out
  explicitly.
- If something is ambiguous or a change would affect files outside the one
  you're editing, say so before editing.
- Skip preamble and summaries unless I ask; lead with the code.

## What I need from you

Follow the instructions after the user has provided.