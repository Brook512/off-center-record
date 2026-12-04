import hashlib
import json
from pathlib import Path
from PIL import Image

ROOT = Path('D:/casual/off-center-record')
OUT = ROOT/'文档区/美术接入验收-20261204'
GAME = ROOT/'代码区/雨夜录音室Godot'
EV = GAME/'verification/art-integration-20261204'
load = lambda p: json.loads(p.read_text(encoding='utf-8-sig'))
def sha(p):
    with p.open('rb') as f: return hashlib.file_digest(f,'sha256').hexdigest()
def save(p,d): p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

page=load(OUT/'package-round03-pages-review.json')
supp=load(OUT/'package-round04-supplemental-delta-review.json')
theme=load(OUT/'package-round04-themes-review.json')
delta=load(OUT/'package-round04-independent-delta-audit.json')
assert page['status']=='PASS_FOR_27_CAPTURED_PAGE_STATES' and not page['open_blockers']
assert supp['verdict']=='PASS_FOR_TARGETED_GROWTH_DELTA' and not supp['open_issues_in_this_scope']
assert theme['verdict']=='PASS' and len(theme['per_theme'])==11 and all(x['verdict']=='PASS' for x in theme['per_theme']) and not theme['open_environment_issues']
exe=GAME/'builds/windows64/RainyNightRecords.exe'
package=sha(exe)
assert package==theme['final_package_sha256']==supp['package_sha256']==delta['final_package_sha256']
suites=[]
verified=[]
for suite,count,checks in [('pages',27,184),('supplemental',18,168),('themes',88,219)]:
    wp=GAME/f'verification/pck-art-package-round04-{suite}.json'
    mp=EV/f'package-round04-{suite}/manifest.json'
    w=load(wp);m=load(mp)
    assert w['exit_code']==0 and w['checks']==checks and w['failures']==0 and not w['evidence_errors']
    assert w['package_sha256_before']==w['package_sha256_after']==m['package_sha256']==package
    assert w['source_runtime_sha256_before']==w['source_runtime_sha256_after']==m['source_runtime_sha256']==delta['current_runtime_sha256']
    assert len(m['captures'])==count
    for c in m['captures']:
        p=Path(c['path']);assert sha(p)==c['sha256']
        with Image.open(p) as im: assert im.size==(1920,1080)
        verified.append({'suite':suite,'id':c['id'],'sha256':c['sha256'],'canvas':[1920,1080]})
    suites.append({'suite':suite,'captures':count,'checks':checks,'failures':0,'wrapper':str(wp),'wrapper_sha256':sha(wp),'manifest':str(mp),'manifest_sha256':sha(mp)})
actualpath=GAME/'verification/actual-exe-0.7-final/report.json'
actual=load(actualpath)
actualpng=GAME/'verification/actual-exe-0.7-final/actual-exe-studio.png'
assert actual['package_sha256_before']==actual['package_sha256_after']==package
assert actual['exit_code']==0 and not actual['errors']
assert actual['screenshot_sha256']==sha(actualpng) and actual['qa_files_restored'] and actual['player_files_unchanged']

evidence={
'V01':'pages 01/18; physical warm lights, short labels, real empty/continue entry',
'V02':'pages 02/03/04; eleven records, two pages, separate preview/free/commission',
'V03':'pages 05/06/07 plus supplemental devices; two empty tracks, pending and audible states',
'V04':'pages 13/14; actual round04 regression samples of complementary main/tail',
'V05':'pages 11/12 plus round04 supplemental15 physical free-growth and real keys release',
'V06':'pages 15/16/17/20; saved five-part record, collection, read-only replay',
'V07':'pages 09/10/14/19 and supplemental pause/manual/credits/overwrite',
'V08':'pages 08/08b/08c/08d; explicit confirmation and single payment, cancellation unchanged',
'V09':'27 page states plus18 supplemental; source/control rectangles in manifests; clipping/contrast/hitbox issues closed',
'V10':'actual render physical rack/jacks/cords/cassette/turntable; source layering and modular asset manifest',
'V11':'133 final native1920x1080 PNG dimensions and SHA independently verified; source per-layer dimensions recorded, no concept screenshot presented as runtime',
'I01':'record hover/down/cancel actual visuals; real input release/disabled/focus/Escape assertions; shared state feedback and feedback67',
'I02':'pending/audible actual transport captures and runtime assertions; phrase/score regression; no human listening claim',
'I03':'actual archive/replay/error retry/overwrite/legacy captures and protected save assertions',
'I04':'11 pause and11 reduced pairs pixel-equal; actual state samples; clock121 covers continuity/focus/size',
'R01':'final exported pack133 captures/571 checks, actual EXE startup, protected saves, authenticated runtime delta, regression logs'
}
method='Round03主页面27个状态、次级18个状态已实际看图（主页面02继承已看round02完全相同SHA）；11曲各实际看00/15帧。最终round04只改自由成长，定向实看修复页、2张主页面回归和2张环境状态；独立237文件摘要认证未变范围，最终包完整重跑采集。动态PNG不冒称全部重新看过或逐像素相同。实际最终EXE启动图已独立看过。'
qa=load(OUT/'qa-plan.json')
for x in qa['checks']:
    x['status']='PASS'
    x['review_evidence']=('package-round04-themes-review.json + pixel-audit: '+x['id'][2:] if x['id'].startswith('E_') else evidence[x['id']])
    x['acceptance_scope']='Approved captured states with supporting runtime/code assertions; not every possible hardware/resolution/input combination.'
assert len(qa['checks'])==27 and all(x['required'] and x['status']=='PASS' for x in qa['checks'])
qa.update(status='PASS_FINAL_ART_INTEGRATION',github_gate='OPEN',accepted_package_sha256=package,accepted_source_runtime_sha256=delta['current_runtime_sha256'],current_page_review='package-round03-pages-review.json',current_theme_review='package-round04-themes-review.json',current_supplemental_review='package-round04-supplemental-delta-review.json',final_review='final-acceptance.json',review_method_note=method,history_note='Intermediate FAIL reports retained; all blockers closed in final reports.')
limits=['独立AI参考对照、看图和程序化输入/状态验收；采集音频静音，不声明真人听音或外部玩家测试。','环境动画依据00/05/10/15采样帧及代码/状态断言；不声明连续视频观感验收。','通过仅覆盖所列Windows游戏包的本次美术接入，不代表Steam正式发行或全设备认证。']
reports=['package-round03-pages-review.json','package-round03-supplemental-review.json','package-round04-supplemental-delta-review.json','package-round04-themes-review.json','package-round04-themes-pixel-audit.json','package-round04-independent-delta-audit.json']
final={'schema':'rainy-night/independent-final-art-acceptance/v1','date':'2026-12-04','reviewer':'/root/dedicated_visual_qa','status':'PASS','github_gate':'OPEN','required_checks_passed':27,'required_checks_total':27,'open_blockers':[],'accepted_executable':str(exe),'accepted_package_sha256':package,'source_runtime_sha256':delta['current_runtime_sha256'],'native_canvas':[1920,1080],'rendered_suites':suites,'total_final_captures':133,'total_final_runtime_checks':571,'runtime_failures':0,'visual_review_method':method,'reports':reports,'actual_executable_launch':{'report':str(actualpath),'report_sha256':sha(actualpath),'screenshot':str(actualpng),'screenshot_sha256':sha(actualpng),'actual_view_image':True,'verdict':'PASS','scope':'CLI --studio full-equipped demo fixture, not a natural new session; actual exported EXE native screenshot'},'closed_issue_groups':['Round01 nine UI composition/readability/hitbox findings','Round02 shared phrase title/clipboard overlap','Round01 environment mover size/placement and HUD contrast','Supplemental free-growth pure-text choices'], 'supporting_regression_logs':['verification/art-final-test_phrase_resolver.log','verification/art-final-test_commission_run.log','verification/art-ui-feedback-teardown.log','verification/art-final-environment-clock.log'],'limits':limits,'verified_final_capture_index':verified}
save(OUT/'final-acceptance.json',final)
save(OUT/'qa-plan.json',qa)
text=f'''最终验收结论：通过（PASS）

27项必验矩阵全部通过，无开放阻断，当前GitHub同步门槛已打开。
范围：主菜单、11张唱片选关、双轨/三轨工作台、工坊、换句、替换、设置/引导、收藏/回放、保存失败及11套有物理来源的动态场景。

参考图：资源区/美术/Godot完整UI-v1-20261204/ 下01、02、03-v2、04-v3、05-v2、06、07-v2、09-v2。逐曲动态依据资源区/美术/歌曲动态场景-v1-20261204/reviews/ 的美术、策划、TA评审。

问题闭环：暖光与橱窗层次、卡名/夹子遮挡、HUD与提示对比、尾句图标、换句音型/预算/确认、主尾替换后果、工坊牌面、退出与关闭热区、环境动件异常放大、自由成长页缺设备/扩轨图示，均已修正复验。

看图与继承范围：{method}

最终游戏包重新采集133张原生1920×1080图，571项检查通过。全部PNG尺寸和SHA已独立核对。11组暂停与11组减弱动态A/B像素完全一致，恢复/失焦/动件尺寸另有121项断言。
最终EXE SHA-256：{package}
源码运行时摘要：{delta['current_runtime_sha256']}

边界：{' '.join(limits)}

详细记录（同目录）：
qa-plan.json — 27项矩阵
final-acceptance.json — 最终包与证据索引
package-round03-pages-review.json — 主页面逐图结论
package-round03-supplemental-review.json / package-round04-supplemental-delta-review.json — 次级页面与修复闭环
package-round04-themes-review.json / package-round04-themes-pixel-audit.json — 11主题视觉与像素检查
package-round04-independent-delta-audit.json — 独立范围差异认证
'''
(OUT/'最终验收结论.txt').write_text(text,encoding='utf-8')
(OUT/'验收说明.txt').write_text('本轮独立美术接入验收已完成：27/27 PASS，GitHub门槛OPEN。\n批准对象仅限final-acceptance.json记录的最终EXE与运行时摘要。\n\n先读《最终验收结论.txt》，矩阵见qa-plan.json，证据和差异继承范围见final-acceptance.json。中间轮次FAIL报告保留为历史问题记录，闭环以最终报告为准。\n\n本验收包含实际看图和真实输入/运行时状态检查，不以脚本通过替代视觉；未声明真人听音、连续视频观感或Steam正式发行验收。\n',encoding='utf-8')
print(json.dumps({'status':'PASS','gate':'OPEN','matrix':27,'captures':len(verified),'checks':571,'package_sha256':package}))
