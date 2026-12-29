#!/usr/bin/env bash
# Builds ../kiro-kit.zip from this folder. Idempotent.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -f kiro-kit.zip
if command -v zip >/dev/null 2>&1; then
  zip -r -q kiro-kit.zip kiro-kit
else
  python3 - <<'PY'
import os, zipfile
with zipfile.ZipFile("kiro-kit.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk("kiro-kit"):
        for f in sorted(files):
            z.write(os.path.join(root, f))
PY
fi
echo "built $(pwd)/kiro-kit.zip"
