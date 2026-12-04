"""Launch the shipped executable itself and preserve existing QA/player files."""
import hashlib
import json
import os
import re
from pathlib import Path
import shutil
import subprocess
import sys
import time

from PIL import Image

project = Path(__file__).resolve().parent.parent
exe = project / 'builds/windows64/RainyNightRecords.exe'
user = Path(os.environ['APPDATA']) / 'RainyNightRecords'
tag = sys.argv[1] if len(sys.argv) > 1 else 'actual-exe-0.7'
assert re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]{0,79}', tag), 'Invalid evidence tag'
out = project / 'verification' / tag
out.mkdir(parents=True, exist_ok=False)
capture = user / 'qa_studio-1920x1080.png'
names = ['qa_run.json', 'qa_run.json.bak', 'qa_library.json', 'qa_library.json.bak', 'qa_settings.cfg', capture.name]
snapshots = {name: (user / name).read_bytes() if (user / name).is_file() else None for name in names}
real_names = ['run.json', 'run.json.bak', 'library.json', 'library.json.bak', 'settings.cfg']
real = {name: (user / name).read_bytes() if (user / name).is_file() else None for name in real_names}
sha = lambda path: hashlib.sha256(path.read_bytes()).hexdigest()
before = sha(exe)
report = {'package_sha256_before': before, 'method': 'actual exported Windows executable; native Godot viewport capture', 'visual_acceptance': 'requires independent review', 'human_listening': False}
try:
    start = time.time()
    result = subprocess.run([str(exe), '--', '--qa', '--studio', '--song=rain-night-walk', '--capture-exit'], cwd=exe.parent, capture_output=True, timeout=60)
    log = result.stdout.decode('utf-8', errors='replace') + result.stderr.decode('utf-8', errors='replace')
    (out / 'launch.log').write_text(log, encoding='utf-8')
    assert result.returncode == 0, log
    assert capture.is_file() and capture.stat().st_mtime >= start, 'Fresh viewport capture missing'
    assert Image.open(capture).size == (1920, 1080), 'Native resolution differs'
    errors = [line for line in log.splitlines() if line.startswith(('ERROR:', 'SCRIPT ERROR:')) or 'ObjectDB instances were leaked' in line]
    assert not errors, errors
    target = out / 'actual-exe-studio.png'
    shutil.copy2(capture, target)
    report.update(exit_code=result.returncode, screenshot_sha256=sha(target), screenshot=target.name, canvas=[1920, 1080], errors=errors, status='LAUNCH_AND_CAPTURE_PASSED')
finally:
    for name, data in snapshots.items():
        path = user / name
        if data is None:
            if path.is_file(): path.unlink()
        else: path.write_bytes(data)
    report['qa_files_restored'] = all(((user / name).read_bytes() if (user / name).is_file() else None) == data for name, data in snapshots.items())
    report['player_files_unchanged'] = all(((user / name).read_bytes() if (user / name).is_file() else None) == data for name, data in real.items())
    report['package_sha256_after'] = sha(exe)
    (out / 'report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
assert report['qa_files_restored'] and report['player_files_unchanged'] and report['package_sha256_after'] == before
print(json.dumps(report, ensure_ascii=True))
