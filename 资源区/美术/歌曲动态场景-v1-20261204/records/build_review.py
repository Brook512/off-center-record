from pathlib import Path
import html
import json
import os
import shutil

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parents[2]
REVIEW = REPO / '文档区/歌曲动态场景评审-20261204'

def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))

source = read(ROOT / 'asset-sources.json')
design = read(REVIEW / 'design-review.json')
art = read(REVIEW / 'art-review.json')
ta = read(REVIEW / 'ta-audit.json')
source_by_id = {s['song_id']: s for s in source['songs']}
art_songs = art.get('songs', art.get('themes', []))
assert isinstance(art_songs, list) and len(art_songs) == 11, 'Art review must cover 11 songs'
art_by_id = {s.get('song_id', s.get('id')): s for s in art_songs}
assert set(source_by_id) == set(art_by_id)
assert set(source_by_id) == {s['song_id'] for s in design['songs']}

profiles = []
for song in design['songs']:
    sid = song['song_id']
    needs_visibility = sid in ['nocturne-op9-2', 'clair-de-lune', 'blue-danube']
    profiles.append({
        'song_id': sid,
        'title': song['title'],
        'decision': 'revise_visible_water_area_before_asset_production' if needs_visibility else 'direction_accepted_subject_to_layers_and_anchors',
        'scene_identity': song['scene_identity'],
        'source_binding': source_by_id[sid],
        'ambient_count': 1,
        'selected_ambient': art_by_id[sid]['ambient'],
        'design_intent': song['ambient'],
        'art_review': art_by_id[sid],
        'music_event_effect': None,
        'timing': {
            'environment_clock': 'pausable_ambient_clock_not_audio_beat',
            'meter': song['meter'],
            'quarter_bpm': song['quarter_bpm'],
            'pulse_steps': song['pulse_steps'],
            'first_pickup': song['first_pickup'],
        },
        'new_layer_asset_paths': [],
        'new_layer_asset_status': 'not_generated_in_this_review',
        'validation': {
            'ai_art_design_ta_desktop_review_complete': True,
            'visible_effect_zone_final': False,
            'native_source_composite_verified': False,
            'motion_layers_and_masks_reviewed': False,
            'pause_and_reduced_motion_tested': False,
            'in_game_1080p_video_reviewed': False,
            'runtime_approved': False,
        },
    })

out = {
    'schema': 'rainy-night/album-motion-design-profiles/v1',
    'date': '2026-12-04',
    'status': 'joint_desktop_design_review_not_runtime_config',
    'canvas': [1920, 1080],
    'review_notice': 'AI 主美 + AI 玩法策划 + AI TA 的设计桌面评审；不是已接入效果或真人验收。',
    'supersedes': '经典唱片十套-v1/art-direction.json 的宽泛 runtimeEffects 建议；静态主题身份仍保留。',
    'shared_kit_scope': 'Godot独立UI素材-v1-20261204 的设备/控件可共用；雨夜环境层仅原作/菜单使用，不覆盖其他十曲。',
    'interpretation': 'selected_ambient 为最终逐物件方案，其幅度/位置优先于通用起始值；design_intent 解释策划目的。所有数值仍须满配实机复审。没有配置新素材路径不代表可用整图拉扯代替。',
    'global_contract': design['global_contract'],
    'state_contract': design['transport_contract'],
    'performance_budgets_unmeasured': ta['recommended_budgets'],
    'layer_order': ta['proposed_layer_stack'],
    'profiles': profiles,
    'review_files': ['reviews/art-review.json', 'reviews/design-review.json', 'reviews/ta-audit.json'],
}
(ROOT / 'motion-profiles.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
(ROOT / 'reviews').mkdir(exist_ok=True)
for name in ['art-review.json', 'design-review.json', 'ta-audit.json']:
    shutil.copy2(REVIEW / name, ROOT / 'reviews' / name)

e = html.escape
cards = []
for profile in profiles:
    scene = profile['source_binding']['slots']['scene']
    image_path = os.path.relpath(REPO / scene['repository_path'], ROOT).replace(os.sep, '/')
    flagged = profile['decision'].startswith('revise_')
    status = '需先修改水域可见性' if flagged else '方向通过，待分层与装配'
    ambient = profile['design_intent']
    selected = profile['selected_ambient']
    article = f'''<article id="{e(profile['song_id'])}" class="{'revision' if flagged else ''}">
<a class="scene" href="{e(image_path)}"><img loading="lazy" src="{e(image_path)}" alt="{e(profile['title'])}现有构图稿"><span>现有构图稿 · {scene['source_size'][0]} × {scene['source_size'][1]} · 无新动态</span></a>
<div class="copy"><div class="status">{status}</div><h2>{e(profile['title'])}</h2><p class="identity">{e(profile['scene_identity'])}</p>
<dl><dt>动态</dt><dd>{e(selected['name'])}</dd><dt>意义</dt><dd>{e(selected['meaning'])}</dd><dt>幅度</dt><dd>{e(selected['amplitude'])}；{e(selected['period'])}</dd><dt>边界</dt><dd>{e(ambient['limit'])}</dd></dl>
<details><summary>查看主美评审条件</summary><pre>{e(json.dumps(profile['art_review'], ensure_ascii=False, indent=2))}</pre></details>
</div></article>'''
    cards.append(article)
page = '''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>逐唱片动态场景 · 设计评审</title><style>
*{box-sizing:border-box}body{margin:0;background:#171d22;color:#eee4d2;font:16px/1.65 system-ui,"Microsoft YaHei",sans-serif}main{max-width:1440px;margin:auto;padding:40px 32px 80px}header{max-width:960px;margin-bottom:32px}small{color:#b5c7b0;letter-spacing:3px}h1{font-size:38px;line-height:1.2;margin:14px 0}p{color:#c4c8c8}a{color:#efc78c}nav{display:flex;gap:20px;flex-wrap:wrap}.notice{border-left:3px solid #cf9e57;padding:14px 18px;background:#25292e}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}article{background:#212930;border:1px solid #3d4950;border-radius:10px;overflow:hidden}.scene{display:block;position:relative}.scene img{width:100%;display:block;aspect-ratio:1672/941}.scene span{display:block;padding:5px 12px;background:#111a22;font-size:12px;color:#abb6bf}.copy{padding:22px}h2{font-size:26px;margin:5px 0}.status{color:#a9c9aa;font-size:13px}.revision .status{color:#f1bc7c}.identity{min-height:3em;margin:6px 0 18px}dl{display:grid;grid-template-columns:36px 1fr;gap:10px 16px;margin:0}dt{color:#d1ae7c}dd{margin:0;color:#d0d6d8}details{margin-top:22px;border-top:1px solid #41505a;padding-top:12px}summary{cursor:pointer;color:#aabec9}pre{white-space:pre-wrap;font:13px/1.7 system-ui;color:#b2c1ca;overflow-wrap:anywhere}footer{padding-top:32px;color:#a0afb4}@media(max-width:800px){main{padding:28px 18px}.grid{grid-template-columns:1fr}h1{font-size:30px}.identity{min-height:0}}
</style><main><header><small>RAINY NIGHT RECORDS / ART · DESIGN · TA</small><h1>每张唱片，自己的空间与呼吸</h1><p>11 个不同环境，共用清晰的操作布局。第一版每曲只保留一项有物理来源的环境动态，音乐联动背景特效暂不增加。</p><p class="notice">本页是 AI 联合设计评审。下方展示现有静态构图稿，动态尚未制作或接入。原生 1080p 分层素材、遮罩、状态和实机录屏仍需逐项验收。</p><nav><a href="使用说明.txt">接入约定</a><a href="motion-profiles.json">11 曲动态清单</a><a href="asset-sources.json">真实素材绑定</a><a href="reviews/art-review.json">主美</a><a href="reviews/design-review.json">策划</a><a href="reviews/ta-audit.json">TA</a></nav></header><section class="grid">'''+''.join(cards)+'''</section><footer>当前缺口：三首水景曲目的动态可能被设备遮挡；全曲共用暖光需要拆除；11 张底图仍是 1672 × 941 草稿。允许关闭全部环境动态，独立主题与玩法信息仍应完整。</footer></main></html>'''
(ROOT / 'index.html').write_text(page, encoding='utf-8')
print(json.dumps({'profiles': len(profiles), 'needs_visibility_revision': [p['song_id'] for p in profiles if p['decision'].startswith('revise_')], 'runtime_approved': 0}, ensure_ascii=False))
