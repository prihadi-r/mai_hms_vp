#!/usr/bin/env bash
# Generate only the metadata/import plumbing Odoo requires:
#   __manifest__.json -> __manifest__.py
#   __init__.json     -> __init__.py
# All application logic in the release is compiled to Cython .so files.
set -euo pipefail
ROOT="${1:?usage: generate-metadata.sh <addons-dir>}"
python3 - "$ROOT" <<'PY'
from pathlib import Path
import json
import pprint
import sys

root = Path(sys.argv[1])
for manifest in root.rglob('__manifest__.json'):
    data = json.loads(manifest.read_text(encoding='utf-8'))
    manifest.with_suffix('.py').write_text(
        pprint.pformat(data, width=120, sort_dicts=False) + '\n',
        encoding='utf-8',
    )
    manifest.unlink()
for init_file in root.rglob('__init__.json'):
    data = json.loads(init_file.read_text(encoding='utf-8'))
    init_file.with_name('__init__.py').write_text(data['source'], encoding='utf-8')
    init_file.unlink()
PY
