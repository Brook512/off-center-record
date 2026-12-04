from pathlib import Path
import csv, hashlib, json, re, zipfile
from html.parser import HTMLParser
from urllib.parse import unquote

art = Path(__file__).resolve().parent
root = art.parents[2]
docs = root / '文档区' / 'UI美术升级-20261204'
meta = json.loads((art / 'generation-record.json').read_text(encoding='utf-8-sig'))
final_images = [art / (key + '.png') for key in meta['finals']]
html = (art / 'index.html').read_text(encoding='utf-8-sig')
class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs = []
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ('href', 'src') and value and not value.startswith(('#', 'data:')):
                self.refs.append(value)
links = Links(); links.feed(html)
assert not any(x.startswith(('http:', 'https:')) for x in links.refs), 'unexpected remote dependency'
missing = [x for x in links.refs if not (art / unquote(x.split('#')[0])).resolve().is_file()]
missing += [str(p) for p in final_images if not p.is_file()]
assert not missing, missing
for p in final_images:
    assert p.name in html, ('gallery missing image', p.name)
with (docs / 'ui-asset-manifest.csv').open(encoding='utf-8-sig', newline='') as f:
    assets = list(csv.DictReader(f))
with (docs / 'ui-state-matrix.csv').open(encoding='utf-8-sig', newline='') as f:
    states = list(csv.DictReader(f))
ids = {x['state_id'] for x in states}
assert len(ids) == len(states)
assert len({x['asset_id'] for x in assets}) == len(assets)
assert all(s in ids for a in assets for s in a['state_ids'].split('|') if s)
validation = json.loads((art / 'asset-validation.json').read_text(encoding='utf-8-sig'))
assert len(final_images) == 9 and len(assets) == 113 and len(states) == 42
assert validation['image_count'] == 9

out = root / 'output' / 'Godot完整UI设计-v1-20261204.zip'
out.parent.mkdir(parents=True, exist_ok=True)
assert not out.exists(), 'Archive already exists; use a new version rather than silently replace.'
files = final_images + [art / x for x in ('index.html', 'generation-record.json', 'design-tokens.json', 'asset-validation.json')]
files += sorted(docs.glob('*.txt')) + sorted(docs.glob('*.csv'))
with zipfile.ZipFile(out, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for p in files:
        z.write(p, p.relative_to(root).as_posix())
    z.writestr('先读我.txt', '雨夜录音室完整UI设计包。打开 资源区/美术/Godot完整UI-v1-20261204/index.html。含9张概念参考、15类流程与42状态规范，生产资产尚待制作，尚未接入Godot。生成图片1672×941，未通过原生1080p要求，没有插值放大。')
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    for p in files:
        assert z.read(p.relative_to(root).as_posix()) == p.read_bytes()
report = {
    'gallery_local_links_checked': len(links.refs), 'missing_links': [],
    'images': 9, 'assets': len(assets), 'states': len(states),
    'planned': sum(a['status'] == 'planned' for a in assets),
    'reuse_candidate': sum(a['status'] == 'reuse_candidate' for a in assets),
    'native_1080_images_passed': sum(x['native_1080_pass'] for x in validation['images']),
    'native_resolution_status': 'NOT_PASSED',
    'archive': str(out), 'archive_sha256': hashlib.sha256(out.read_bytes()).hexdigest(),
    'archive_bytes': out.stat().st_size, 'archive_entries': len(files) + 1,
    'browser_ui_tested': False, 'godot_runtime_modified': False,
}
(art / 'delivery-validation.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(report, ensure_ascii=False, indent=2))
