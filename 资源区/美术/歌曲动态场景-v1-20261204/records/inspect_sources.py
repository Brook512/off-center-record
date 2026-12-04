from pathlib import Path
import hashlib
import json
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parents[2]
GODOT = REPO / '代码区/雨夜录音室Godot'
skin = json.loads((GODOT / 'content/paper_skin.json').read_text(encoding='utf-8-sig'))
catalog = json.loads((GODOT / 'content/songs.json').read_text(encoding='utf-8-sig'))
songs = {s['id']: s for s in catalog['songs']}
assets = []
for song_id, theme in skin['themes'].items():
    song = songs[song_id]
    slots = {}
    for slot in ('scene', 'cover', 'front', 'back'):
        texture_id = theme[slot]
        texture = skin['textures'][texture_id]
        path = GODOT / texture['path'].removeprefix('res://')
        with Image.open(path) as image:
            size = list(image.size)
        slots[slot] = {
            'texture_id': texture_id,
            'godot_path': texture['path'],
            'repository_path': path.relative_to(REPO).as_posix(),
            'source_size': size,
            'region': texture.get('region'),
            'sha256': hashlib.sha256(path.read_bytes()).hexdigest(),
            'file_exists': path.is_file(),
            'source_status': 'existing_composition_draft' if slot == 'scene' else 'existing_runtime_asset',
        }
    assets.append({
        'song_id': song_id,
        'title': song['name'],
        'meter': song['meter'],
        'quarter_bpm': song['bpm'],
        'pulse_steps': song.get('pulse_steps'),
        'current_rain_amount': theme.get('rain', 0),
        'slots': slots,
        'native_fullscreen_requirement_met': slots['scene']['source_size'][0] >= 1920 and slots['scene']['source_size'][1] >= 1080,
    })
out = {
    'schema': 'rainy-night/album-environment-source-audit/v1',
    'date': '2026-12-04',
    'scope': 'Existing web/Godot artwork bindings, no new image or runtime change',
    'repository_root': REPO.as_posix(),
    'songs': assets,
    'summary': {
        'song_count': len(assets),
        'unique_background_files': len({a['slots']['scene']['repository_path'] for a in assets}),
        'unique_background_sha256': len({a['slots']['scene']['sha256'] for a in assets}),
        'native_fullscreen_ready_count': sum(a['native_fullscreen_requirement_met'] for a in assets),
        'runtime_motion_tested': False,
    },
}
assert len(assets) == 11
assert out['summary']['unique_background_sha256'] == 11
(ROOT / 'asset-sources.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(out['summary'], ensure_ascii=False))
