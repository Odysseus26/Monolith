#!/usr/bin/env bash
# run.sh — the only user-facing entry point for this bundler.
# Requires: Node.js >= 14.14 on PATH.
#
# Usage:
#   ./run.sh               # interactive menu
#   ./run.sh FOLDER        # non-interactive (for CI / scripts)
#   ./run.sh FILE_EXTENSION

set -euo pipefail

# Always operate from the directory that contains this script
cd "$(dirname "$0")"

err() { printf 'Error: %s\n' "$*" >&2; }

# ----- 1. Node present? ---------------------------------------------------

if ! command -v node >/dev/null 2>&1; then
    err "Node.js is not installed, or it is not on your PATH."
    cat >&2 <<'EOF'

Install Node.js (v18 LTS or newer recommended) from:
    https://nodejs.org/

After installing, re-run:
    ./run.sh
EOF
    exit 1
fi

# ----- 2. Node new enough? (fs.rmSync needs 14.14) ------------------------

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
NODE_MINOR=$(node -p "process.versions.node.split('.')[1]")
if (( NODE_MAJOR < 14 || (NODE_MAJOR == 14 && NODE_MINOR < 14) )); then
    err "Node.js >= 14.14 is required; found $(node -v)."
    exit 1
fi

# ----- 3. menu.js present? ------------------------------------------------

if [[ ! -f menu.js ]]; then
    err "menu.js not found next to run.sh."
    err "Make sure you ran ./run.sh from the checked-out repository."
    exit 1
fi

# ----- 4. Load sort options from menu.js (single source of truth) ---------

OPTIONS=()
while IFS= read -r line; do
    [[ -n "$line" ]] && OPTIONS+=("$line")
done < <(node menu.js --list)

if (( ${#OPTIONS[@]} == 0 )); then
    err "menu.js --list returned no options."
    exit 1
fi

# ----- 5. Pick sort order -------------------------------------------------

CHOICE=""

if (( $# >= 1 )); then
    # Non-interactive: normalise to upper-case and validate
    ARG=$(printf '%s' "$1" | tr '[:lower:]' '[:upper:]')
    for opt in "${OPTIONS[@]}"; do
        if [[ "$opt" == "$ARG" ]]; then
            CHOICE="$opt"
            break
        fi
    done
    if [[ -z "$CHOICE" ]]; then
        err "Unknown sort option: $1"
        err "Valid options: ${OPTIONS[*]}"
        exit 1
    fi
else
    # Interactive numbered menu
    echo
    echo "What should the output be sorted by?"
    echo
    PS3="> "
    select choice in "${OPTIONS[@]}"; do
        if [[ -n "${choice:-}" ]]; then
            CHOICE="$choice"
            break
        fi
        echo "Invalid choice, please pick a number from the list." >&2
    done
fi

# ----- 6. Run -------------------------------------------------------------

echo
echo "Sorting by: $CHOICE"
node menu.js "$CHOICE"
echo
echo "Done. See the 'output/' directory for results."