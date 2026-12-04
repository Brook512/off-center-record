"""Copy approved generated originals unchanged; write runtime atlas views only."""
from pathlib import Path
import hashlib, json, shutil
from PIL import Image

root = Path(__file__).resolve().parents[1]
web = root.parent / '雨夜像素录音室' / 'dist' / 'assets'
target = root / 'assets' / 'paper'
target.mkdir(parents=True, exist_ok=True)
manifest = {'version': 1, 'origin': 'Approved generated paper-c-v1 and classic-albums-v1 originals', 'textures': {}}
names = ['scene-room', 'monitor', 'paper-label', 'card-front', 'card-back', 'deck-stack',
         'module-drums', 'module-bass', 'module-keys', 'icon-drums', 'icon-bass', 'icon-keys',
         'icon-melody', 'recorder', 'pedal-delay', 'pedal-reverb']
for name in names:
    source = web / 'paper-c-v1' / (name + '.png')
    dest = target / (name + '.png')
    shutil.copy2(source, dest)
    im = Image.open(source).convert('RGBA')
    box = im.getchannel('A').point(lambda p: 255 if p > 8 else 0).getbbox()
    x, y, right, bottom = box or (0, 0, im.width, im.height)
    manifest['textures'][name] = {'path': 'res://assets/paper/' + dest.name,
        'region': [x,y,right-x,bottom-y], 'source_size': list(im.size),
        'sha256': hashlib.sha256(source.read_bytes()).hexdigest()}
for name in ['cover','scene-draft','cards']:
    source = web / 'classic-albums-v1' / 'canon-in-d' / (name + '.png')
    dest = target / ('canon-' + name + '.png')
    shutil.copy2(source, dest)
    im = Image.open(source)
    manifest['textures']['canon-' + name] = {'path': 'res://assets/paper/' + dest.name,
        'region': [0,0,im.width,im.height], 'source_size': list(im.size),
        'sha256': hashlib.sha256(source.read_bytes()).hexdigest()}
manifest['textures']['canon-front'] = {'path':'res://assets/paper/canon-cards.png','region':[40,21,773,902]}
manifest['textures']['canon-back'] = {'path':'res://assets/paper/canon-cards.png','region':[857,24,767,899]}
(root / 'content' / 'paper_skin.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
fonts = root / 'assets' / 'fonts'
fonts.mkdir(exist_ok=True)
for source in (web / 'fonts').iterdir():
    if source.suffix in ['.woff2','.txt'] or source.name == 'font-manifest.json':
        shutil.copy2(source, fonts / source.name)
print(f'Copied {len(names) + 3} unchanged PNG originals and local licensed fonts.')
