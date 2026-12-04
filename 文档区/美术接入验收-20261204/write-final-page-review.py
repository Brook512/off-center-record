import hashlib
import json
from pathlib import Path

ROOT = Path('D:/casual/off-center-record')
OUT = ROOT / '文档区/美术接入验收-20261204'
GAME = ROOT / '代码区/雨夜录音室Godot'
EVIDENCE = GAME / 'verification/art-integration-20261204'
load = lambda p: json.loads(p.read_text(encoding='utf-8-sig'))
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
m = load(EVIDENCE/'package-round03-pages/manifest.json')
notes = {
'01-main-menu-empty': '暖灯对应实际灯罩与砖墙，橱窗唱片有层次；入口及四个导航图标明确，无存档为进店。',
'01b-library-empty': '空收藏以空封套表达，回放按钮明确禁用，短提示不冒称已有作品。',
'02-album-page1': '4×2唱片架与右侧真实所选唱片/试听/委托/自由入口完整；与已实看round02同名PNG字节一致。',
'03-album-page2': '剩余三张封套清楚，02/02及翻页入口可见，右侧维持当前选择而非偷换歌曲。',
'04-commission-select': '三张纸页以留白、错拍、延音图示区别；保留必要短条件说明与五段/四印章目标。',
'05-studio-two-empty': '主旋律+两条空伴奏，键盘锁定；五张卡约200高，纸签名称清晰，未遮谱屏。',
'06-studio-two-pending': '待发声音型使用暗谱/时钟，录制键未可用；占轨与手牌变化可见，不假称已经发声。',
'07-studio-two-audible': '实际开始后鼓谱变亮、鼓组与音符状态出现，录制键亮红，谱屏与设备线缆关系明确。',
'state-record-hover': '由独立次级QA实际看图：悬浮提亮，业务状态未提交。',
'state-record-pressed': '由独立次级QA实际看图：按下压暗/压低，业务状态未提交。',
'state-record-cancelled': '由独立次级QA实际看图：移出释放复原；outside-cancel行为断言保持业务状态。',
'08-exchange-open': '全宽抽屉、真实音型、器材分页、预算/价格/余额齐全；独立纸签覆盖旧标题槽，夹子不挡字。',
'08b-exchange-selected': '选择高亮与付款预览同时存在，未立即扣款；确认/取消均可辨。',
'08c-exchange-cancelled': '取消后同手牌和12预算返回工作台，没有发生换句。',
'08d-exchange-committed': '确认后钱包9、实际入手卡与一次换句用量一致；不可再次误换。',
'09-settings': '材质滑杆、音量/动态开关与返回一致；文字用于必要设置意义，无重叠。',
'10-guidance': '短纸签引导位于卡片上方，不盖中央谱屏，关闭热区已扩至52。',
'11-workshop-can-buy': '设备、四张真实键盘音型、扩轨插口、专精工具与预算构成实物工坊；可购买状态明确。',
'12-workshop-insufficient': '5预算与10/8价格呈禁用锁态；已购键盘/免费继续可辨，非仅变颜色。',
'13-studio-three-pair': '3/3伴奏、主尾图标清楚；主句前三小节和尾句末小节互补，HUD深托盘/纸签对比足够。',
'14-replacement-main-tail': '两个候选有当前卡图与真实音型，明确撤回整组或恢复主句全段后果，取消出口清楚。',
'15-result': '未达委托仍保存作品；封套、唱机与0/4状态明确，回放/收藏/首页无文字溢出。',
'16-library': '封套和唱片机焦点明确，实际五段保存作品可回放，列表缩略项与大封套一致。',
'17-replay': '作品回放无可编辑手牌；回放纸签、只读设备状态与正在播放音型明确。',
'18-main-menu-continue': '有存档时实物入口为继续，暖灯与四导航保持；退出采用独立门图标。',
'19-save-error': '实际写入失败明确显示未完成收藏与重试，不以完成图文掩盖失败。',
'20-result-contract': '实际重试成功后显示委托完成4/4，回放/唱片架/首页入口一致。'
}
base02 = EVIDENCE/'round02-pages/02-album-page1.png'
rows=[]
for c in m['captures']:
    p=Path(c['path'])
    assert sha(p)==c['sha256'] and c['canvas']==[1920,1080]
    reviewer = '/root/dedicated_visual_qa/supplemental_ui_qa' if c['id'].startswith('state-record-') else '/root/dedicated_visual_qa'
    method = 'actual view_image of original native PNG'
    if c['id']=='02-album-page1':
        assert sha(base02)==c['sha256']
        method='actual round02 view_image review inherited by verified identical PNG SHA256'
    rows.append({'id':c['id'],'status':'PASS','reviewer':reviewer,'method':method,'path':str(p),'sha256':c['sha256'],'canvas':c['canvas'],'note':notes[c['id']]})
assert len(rows)==27

# Independently verify the narrow runtime delta against the prior captured digest.
delta=EVIDENCE/'source-delta'
files=[]
for folder in ['ui','core','audio','services','framework','content','shaders','assets','scenes']:
    files.extend(p for p in (GAME/folder).rglob('*') if p.is_file() and p.suffix in ['.gd','.gdshader','.tscn','.json','.png','.woff2'])
files.sort(key=lambda p:'res://'+p.relative_to(GAME).as_posix())
current=[];previous=[]
for p in files:
    ref='res://'+p.relative_to(GAME).as_posix()
    current.append(ref+':'+sha(p))
    previous.append(ref+':'+(sha(delta/'studio-round03.gd.txt') if ref=='res://ui/studio.gd' else sha(p)))
digest=lambda a:hashlib.sha256('\n'.join(a).encode()).hexdigest()
proof={'reviewer':'/root/dedicated_visual_qa','method':'Recompute all runtime/art digests independently; substitute authenticated reconstructed prior studio bytes, not an alleged pre-change backup. Read narrow patch and both SHA identities.','files_count':len(files),'prior_runtime_sha256':digest(previous),'current_runtime_sha256':digest(current),'prior_matches_round03':digest(previous)==m['source_runtime_sha256'],'current_studio_matches_snapshot':sha(GAME/'ui/studio.gd')==sha(delta/'studio-round04.gd.txt'),'only_changed_runtime_scope':'ui/studio.gd: _show_result non-legacy free-growth branch and new _free_growth; no menu, theme, shared card, shader or art bytes changed'}
assert proof['prior_matches_round03'] and proof['current_studio_matches_snapshot']
assert proof['current_runtime_sha256']==load(EVIDENCE/'package-round04-pages/manifest.json')['source_runtime_sha256']
(OUT/'package-round04-independent-delta-audit.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
report={'schema':'rainy-night/independent-page-visual-review/v1','date':'2026-12-04','reviewer':'/root/dedicated_visual_qa','status':'PASS_FOR_27_CAPTURED_PAGE_STATES','gate_note':'This page review is one input, not the final GitHub gate. Supplemental and 11-theme review must independently pass.','package_sha256':m['package_sha256'],'source_runtime_sha256':m['source_runtime_sha256'],'native_canvas':[1920,1080],'coverage':{'total':27,'this_agent':24,'delegated_independent_record_states':3,'byte_identical_prior_view_included':1},'reference_root':'资源区/美术/Godot完整UI-v1-20261204','reference_files':['01-main-menu.png','02-album-select.png','03-studio-two-tracks-v2.png','04-studio-three-tracks-v3.png','05-workshop-v2.png','06-result-replay.png','07-system-ui-v2.png','09-card-exchange-detail-v2.png'],'criteria':'Validate approved layout/material hierarchy and real states; concept counters, music and generated lettering are not literal content requirements. Later per-song motion reviews supersede common rainy window in UI references.','captures':rows,'closed_interim_issues':['R01-01 storefront physical warm lighting','R01-02 main card title clipping','R01-03 exchange actual score previews/budget/explicit confirmation','R01-04 main/tail replacement actual card choices and consequence','R01-05 enlarged tail icon','R01-06 readable feedback and top HUD','R01-07 real workshop phrase previews','R01-08 exit door icon','R01-09 Credits and guide hit areas','R02 shared phrase_card title slot clipping','R02 exchange payment header occluded by clip'],'open_blockers':[],'supporting_record_state_review':'package-round03-supplemental-review.json additional_main_pages','round04_inheritance':'Final runtime delta independently rehashed in package-round04-independent-delta-audit.json. Only free-growth changed. These 27 page conclusions can carry forward with final-package runtime replay and sampled regression; dynamic PNGs are not claimed identical.','limitations':['AI screenshot/reference and instrumented input QA; not human listening or a human usability study.','Captured states are fixtures created through legal public run actions; no claim that every capture is an uninterrupted human play session.','This review does not claim every possible button state on every resolution or device.']}
(OUT/'package-round03-pages-review.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'pages':len(rows),'source_delta':proof},ensure_ascii=True))
