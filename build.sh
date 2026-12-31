#!/bin/sh
# Đóng gói tu_tu_luyen.zip từ mod.yaml + main.js. Nhớ tăng version ở cả hai file trước khi chạy.
set -e
cd "$(dirname "$0")"
python3 - <<'PY'
import re, zipfile
y = re.search(r'^version: (\S+)', open('mod.yaml', encoding='utf-8').read(), re.M).group(1)
j = re.search(r"__ttlBan = '([^']+)'", open('main.js', encoding='utf-8').read()).group(1)
assert y == j, f'version lệch: mod.yaml {y}, main.js {j}'
with zipfile.ZipFile('tu_tu_luyen.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for f in ('mod.yaml', 'main.js'):
        z.write(f, 'tu_tu_luyen/' + f)
print('tu_tu_luyen.zip', y)
PY
