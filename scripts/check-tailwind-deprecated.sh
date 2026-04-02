#!/usr/bin/env bash
# -------------------------------------------------------------------
# Check for deprecated Tailwind CSS v3 class names that should use
# their canonical Tailwind v4 equivalents.
#
# Usage:  ./scripts/check-tailwind-deprecated.sh
# Exit 1 if any deprecated patterns are found, 0 otherwise.
# -------------------------------------------------------------------

set -euo pipefail

SRC_DIR="src"
EXIT_CODE=0

# Each entry: "pattern|replacement|description"
DEPRECATED_PATTERNS=(
  "bg-gradient-to-|bg-linear-to-|bg-gradient-to-* renamed to bg-linear-to-*"
  "flex-grow|grow|flex-grow renamed to grow"
  "flex-shrink|shrink|flex-shrink renamed to shrink"
  "overflow-ellipsis|text-ellipsis|overflow-ellipsis renamed to text-ellipsis"
  "decoration-slice|box-decoration-slice|decoration-slice renamed to box-decoration-slice"
  "decoration-clone|box-decoration-clone|decoration-clone renamed to box-decoration-clone"
  "bg-opacity-|opacity modifier (e.g. bg-red-500/50)|bg-opacity-* removed in v4"
  "text-opacity-|opacity modifier (e.g. text-red-500/50)|text-opacity-* removed in v4"
  "border-opacity-|opacity modifier|border-opacity-* removed in v4"
  "ring-opacity-|opacity modifier|ring-opacity-* removed in v4"
  "placeholder-opacity-|opacity modifier|placeholder-opacity-* removed in v4"
  "divide-opacity-|opacity modifier|divide-opacity-* removed in v4"
)

FOUND_ANY=false

for entry in "${DEPRECATED_PATTERNS[@]}"; do
  IFS='|' read -r pattern replacement description <<< "$entry"

  # Search .tsx/.ts/.jsx/.js files in src/
  matches=$(grep -rn --include='*.tsx' --include='*.ts' --include='*.jsx' --include='*.js' \
    "$pattern" "$SRC_DIR" 2>/dev/null || true)

  if [ -n "$matches" ]; then
    if [ "$FOUND_ANY" = false ]; then
      echo ""
      echo "❌  Deprecated Tailwind v3 classes found:"
      echo "──────────────────────────────────────────"
      FOUND_ANY=true
    fi
    echo ""
    echo "  ⚠  $description"
    echo "     Replace with: $replacement"
    echo "$matches" | while IFS= read -r line; do
      echo "     $line"
    done
    EXIT_CODE=1
  fi
done

if [ "$FOUND_ANY" = false ]; then
  echo "✅  No deprecated Tailwind v3 classes found."
fi

exit $EXIT_CODE
