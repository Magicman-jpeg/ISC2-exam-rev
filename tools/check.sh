#!/usr/bin/env bash
# tools/check.sh — the project's whole check suite: syntax, token contrast (both themes), bank
# schema, page integration, then the localStorage key and shape guard.
# Run from anywhere: ./tools/check.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "== node --check over assets/js and data =="
while IFS= read -r -d '' file; do
  node --check "$file"
  echo "ok  $file"
done < <(find assets/js data -type f -name '*.js' -print0 | sort -z)

echo
echo "== node tools/contrast.mjs =="
node tools/contrast.mjs

echo
echo "== node tools/validate-bank.mjs =="
node tools/validate-bank.mjs

echo
echo "== node tools/smoke.mjs =="
node tools/smoke.mjs

echo
echo "== node tools/storage-keys.mjs =="
node tools/storage-keys.mjs
