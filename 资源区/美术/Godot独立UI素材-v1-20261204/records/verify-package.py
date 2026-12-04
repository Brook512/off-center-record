from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote
import json,hashlib,zipfile,re
root=Path(__file__).resolve().parent.parent
manifest=json.loads((root/'manifest.json').read_text(encoding='utf-8'))
assert manifest['summary']['new_generated_png']==84
assert manifest['summary']['total_png']==95
assert not manifest['summary']['failed_transparency_checks']
def strings(value):
 if isinstance(value,str): yield value
 elif isinstance(value,list):
  for x in value: yield from strings(x)
 elif isinstance(value,dict):
  for x in value.values(): yield from strings(x)
sources=set()
for p in (root/'records').glob('*generation.json'):
 for s in strings(json.loads(p.read_text(encoding='utf-8-sig'))):
  if 'generated_images' in s and s.endswith('.png') and '\n' not in s and len(s)<400 and Path(s).is_file(): sources.add(Path(s))
source_hashes={hashlib.sha256(p.read_bytes()).hexdigest() for p in sources}
unmatched=[]
for asset in manifest['assets']:
 p=root/asset['path']; assert p.is_file()
 assert hashlib.sha256(p.read_bytes()).hexdigest()==asset['sha256']
 if asset['category']!='covers' and asset['sha256'] not in source_hashes: unmatched.append(asset['path'])
assert not unmatched,unmatched
class Links(HTMLParser):
 def __init__(self):super().__init__();self.refs=[]
 def handle_starttag(self,tag,attrs):
  for k,v in attrs:
   if k in ['src','href'] and v and not v.startswith(('#','data:','http:','https:')):self.refs.append(v)
html=(root/'index.html').read_text(encoding='utf-8'); parser=Links();parser.feed(html)
for ref in parser.refs:
 assert (root/unquote(ref.split('#')[0])).is_file(),ref
bind=json.loads((root/'resource-bindings.json').read_text(encoding='utf-8'))
for value in strings(bind):
 if value.endswith('.png') and '{' not in value: assert (root/value).is_file(),value
script='\n'.join(re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',html))
(root/'records/gallery-syntax-check.js').write_text(script,encoding='utf-8')
report={'date':'2026-12-04','new_generated_png':84,'reused_cover_png':11,'reused_fonts':3,'source_byte_exact_matches':84,'transparent_new_sprites':81,'opaque_scene_layers':3,'all_manifest_hashes_match':True,'missing_local_links':[],'bindings_files_exist':True,'raw_images_modified':False,'runtime_or_animation_acceptance':False,'note':'RGBA check accepts <=2/255 corner residue and >=16 alpha visible bounds; see per-file notes. Browser gallery not yet UI-tested.'}
(root/'records/verification-summary.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
out=root.parent/(root.name+'.zip')
assert not out.exists(),'Archive exists; create a new version instead.'
files=[p for p in root.rglob('*') if p.is_file() and p.suffix not in ['.py','.js'] or p.is_file() and p.name in ['asset-index.js']]
with zipfile.ZipFile(out,'x',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for p in files:z.write(p,p.relative_to(root).as_posix())
with zipfile.ZipFile(out) as z:
 assert z.testzip() is None
 for asset in manifest['assets']:
  assert hashlib.sha256(z.read(asset['path'])).hexdigest()==asset['sha256']
report.update({'archive_file':str(out),'archive_bytes':out.stat().st_size,'archive_entries':len(files),'archive_sha256':hashlib.sha256(out.read_bytes()).hexdigest()})
(root/'records/delivery-receipt.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False,indent=2))
