"""Build editable SVG + native 1920x1080 PNG documentation diagrams.

No runtime assets are modified. PNG is rendered from the same vector primitives
and text specifications using Pillow; SVG remains readable/editable source.
"""
from pathlib import Path
from html import escape
import hashlib, json, math
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'docs/media'
FONT_DIR=ROOT/'代码区/雨夜像素录音室/art-source/fonts'
FONT=FONT_DIR/'NotoSansSC-wght.ttf'
CODE_FONT=FONT_DIR/'BarlowSemiCondensed-SemiBold.ttf'
W,H,S=1920,1080,2
C={'bg':'#101B2E','panel':'#1B2A41','panel2':'#21334B','border':'#3C4D60','cream':'#F8EDD4','text':'#F4EAD6','muted':'#B3C2D0','brass':'#D7AF67','mint':'#8DDCC6','orange':'#E7A170','ink':'#18253A','line':'#658094'}
font_cache={}
def font(size,weight=500,code=False):
 key=(size,weight,code)
 if key not in font_cache:
  f=ImageFont.truetype(str(CODE_FONT if code else FONT),round(size*S))
  if not code:
   try:f.set_variation_by_axes([weight])
   except (OSError,AttributeError):pass
  font_cache[key]=f
 return font_cache[key]

class Figure:
 def __init__(self,title,description):
  self.im=Image.new('RGB',(W*S,H*S),C['bg']);self.d=ImageDraw.Draw(self.im)
  self.svg=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc">',f'<title id="title">{escape(title)}</title><desc id="desc">{escape(description)}</desc>',f'<rect width="{W}" height="{H}" fill="{C["bg"]}"/>']
 def rect(self,x,y,w,h,fill,stroke=None,r=0,sw=1):
  args={'fill':fill}
  if stroke:args.update(outline=stroke,width=max(1,round(sw*S)))
  self.d.rounded_rectangle((x*S,y*S,(x+w)*S,(y+h)*S),radius=r*S,**args)
  self.svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"'+(f' stroke="{stroke}" stroke-width="{sw}"' if stroke else '')+'/>')
 def circle(self,x,y,r,fill,stroke=None,sw=1):
  self.d.ellipse(((x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S),fill=fill,outline=stroke,width=max(1,round(sw*S)))
  self.svg.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"'+(f' stroke="{stroke}" stroke-width="{sw}"' if stroke else '')+'/>')
 def line(self,pts,color,width=3,dashed=False,arrow=False):
  if dashed:
   for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
    length=math.hypot(x2-x1,y2-y1)
    for a in range(0,int(length),18):
     b=min(a+9,length)
     self.d.line(((x1+(x2-x1)*a/length)*S,(y1+(y2-y1)*a/length)*S,(x1+(x2-x1)*b/length)*S,(y1+(y2-y1)*b/length)*S),fill=color,width=round(width*S))
  else:self.d.line([(x*S,y*S) for x,y in pts],fill=color,width=round(width*S),joint='curve')
  self.svg.append('<polyline points="'+' '.join(f'{x},{y}' for x,y in pts)+f'" fill="none" stroke="{color}" stroke-width="{width}" stroke-linejoin="round" stroke-linecap="round"'+(' stroke-dasharray="9 9"' if dashed else '')+'/>')
  if arrow:
   x,y=pts[-1];px,py=pts[-2];angle=math.atan2(y-py,x-px);size=13
   tri=[(x,y),(x-size*math.cos(angle)+size*.55*math.sin(angle),y-size*math.sin(angle)-size*.55*math.cos(angle)),(x-size*math.cos(angle)-size*.55*math.sin(angle),y-size*math.sin(angle)+size*.55*math.cos(angle))]
   self.d.polygon([(a*S,b*S) for a,b in tri],fill=color)
   self.svg.append('<polygon points="'+' '.join(f'{a:.2f},{b:.2f}' for a,b in tri)+f'" fill="{color}"/>')
 def text(self,x,y,s,size=28,color=None,weight=500,anchor='start',code=False):
  color=color or C['text'];f=font(size,weight,code)
  # Both renderers use a top-aligned em box. CJK ascender/baseline differences
  # are absorbed by the same fixed-height text rows, not by raster rescaling.
  width=self.d.textlength(s,font=f)/S
  tx=x if anchor=='start' else x-width/2 if anchor=='middle' else x-width
  self.d.text((tx*S,y*S),s,font=f,fill=color,anchor='lt')
  family='Barlow Semi Condensed,Arial,sans-serif' if code else 'Noto Sans SC,Microsoft YaHei,PingFang SC,sans-serif'
  self.svg.append(f'<text x="{x}" y="{y+size*.88:.2f}" fill="{color}" font-family="{family}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}">{escape(s)}</text>')
  return width
 def pill(self,x,y,w,label,color=None,fill=None,size=24):
  color=color or C['mint'];fill=fill or C['panel2']
  self.rect(x,y,w,43,fill,None,21)
  self.text(x+w/2,y+9,label,size,color,600,'middle')
 def panel(self,x,y,w,h,accent=None,fill=None):
  self.rect(x+3,y+7,w,h,'#0A1322',None,22)
  self.rect(x,y,w,h,fill or C['panel'],C['border'],22,2)
  if accent:self.rect(x+24,y+24,7,34,accent,None,3)
 def header(self,eyebrow,title,subtitle):
  self.text(70,45,eyebrow,23,C['brass'],600,code=True)
  self.text(70,92,title,53,C['cream'],700)
  self.text(70,165,subtitle,27,C['muted'])
  self.line([(70,214),(1850,214)],C['border'],2)
 def save(self,name):
  self.svg.append('</svg>')
  (OUT/(name+'.svg')).write_text('\n'.join(self.svg),encoding='utf-8')
  self.im.resize((W,H),Image.Resampling.LANCZOS).save(OUT/(name+'.png'),optimize=True)

# A reference plate stays visible above production; dashed edges are the
# continuous comparison standard, solid edges are production/repair flow.
def workflow():
 f=Figure('参考图驱动的 AI 游戏制作流程','人主导参考与取舍；美术、策划、TA分工；独立素材、Godot接入、真实画面QA和包哈希形成回修闭环。')
 f.header('RAINY NIGHT RECORDS / REFERENCE-DRIVEN PRODUCTION','参考图是视觉契约，实机是验收依据','人主导取舍  ·  AI 分工产出  ·  确定性检查与实机证据闭环')
 # Reference and ownership.
 f.panel(70,262,410,122,C['brass'])
 f.text(115,282,'人确定目标与取舍',31,C['cream'],650)
 f.text(98,337,'玩法约束  /  选图  /  方向修正',25,C['muted'])
 f.line([(485,322),(585,322)],C['brass'],4,arrow=True)
 f.panel(600,245,720,158,fill=C['cream'])
 f.text(960,270,'参考图 · 持续校验基准',40,C['ink'],700,'middle')
 f.text(960,335,'布局 · 材质 · 设备结构 · 交互状态',27,C['ink'],500,'middle')
 f.panel(1450,262,400,122,C['mint'])
 f.text(1498,281,'验收后才同步 GitHub',30,C['mint'],650)
 f.text(1482,337,'包 SHA + 源码 + 验收记录',25,C['muted'])
 # Reference links to asset split, integration and QA.
 f.line([(960,404),(960,437),(1735,437)],C['brass'],3,True)
 f.line([(960,437),(735,437),(735,488)],C['brass'],3,True,True)
 f.line([(1195,437),(1195,488)],C['brass'],3,True,True)
 f.line([(1735,437),(1735,488)],C['brass'],3,True,True)
 f.text(975,412,'持续对照',22,C['brass'])
 # Pass route rises to the delivery plate on the outside edge.
 f.line([(1850,630),(1880,630),(1880,323),(1850,323)],C['mint'],4,False,True)
 f.pill(1755,409,96,'通过',C['mint'],C['bg'],23)
 xvals=[70,530,990,1450];wvals=[410,410,410,400]
 titles=['多角色评审','独立素材生成','Godot 模块接入','独立 AI QA']
 lines=[('美术 / 策划 / TA','先审构图、规则与动效'),('image_gen → 分层与拆件','原图 / prompt / manifest'),('UI / 材质 / shader','状态、音频与画面同步'),('1920 × 1080 实机画面','对照参考 · 复查交互状态')]
 for i,(x,w,title,body) in enumerate(zip(xvals,wvals,titles,lines),1):
  f.panel(x,500,w,300,C['mint'] if i==4 else C['brass'])
  f.text(x+48,523,title,32,C['cream'],650)
  f.text(x+w-27,530,f'0{i}',22,C['brass'],600,'end',True)
  f.text(x+28,588,body[0],26,C['text'])
  f.text(x+28,633,body[1],26,C['muted'])
  f.line([(x+28,682),(x+w-28,682)],C['border'],2)
  if i==1:
   for j,t in enumerate(['构图','玩法','TA']):
    f.pill(x+27+j*120,716,106,t,C['cream'],C['panel2'],23)
  elif i==2:
   for j,t in enumerate(['背景','图标','卡框']):
    f.rect(x+29+j*119,711,104,55,C['panel2'],C['brass'],9,1)
    f.text(x+81+j*119,727,t,23,C['cream'],500,'middle')
  elif i==3:
   f.text(x+29,719,'独立贴图  +  可复用组件',26,C['mint'])
  else:
   f.text(x+29,719,'视觉审阅  +  状态断言',26,C['mint'])
 for a,b in zip(xvals,xvals[1:]):f.line([(a+416,650),(b-10,650)],C['mint'],4,False,True)
 # Explicit repair loop to the appropriate production stage.
 f.line([(1650,805),(1650,870),(275,870),(275,805)],C['orange'],4,False,True)
 f.rect(625,845,670,47,C['bg'],None,12)
 f.text(960,852,'不一致 → 回到对应环节修复，再次实机验收',28,C['orange'],600,'middle')
 f.rect(70,933,1780,75,C['panel2'],None,15)
 for x,label in [(100,'原始素材可追溯'),(680,'产物与点击区域分离'),(1260,'验收绑定具体构建')]:
  f.circle(x+9,968,6,C['mint']);f.text(x+34,952,label,29,C['text'],600)
 f.text(70,1030,'本项目的实际协作流程；AI 视觉验收不代替真人听音与外部玩家测试。',23,C['muted'])
 f.save('reference-driven-ai-workflow')


def architecture():
 f=Figure('雨夜录音室代码架构','GDScript UI协调确定性规则、共享音符与音频采样时钟；决策状态与实际播放状态分离，数据驱动内容和主题。')
 f.header('RAINY NIGHT RECORDS / GODOT NATIVE ARCHITECTURE','一份音符数据，驱动声音、画面与规则','Godot 4.7.2 · GDScript  |  箭头表示数据流，调度由 studio.gd 协调')
 # Main state/data flow drawn first so labels/panels remain crisp.
 f.line([(480,345),(530,345)],C['brass'],4,False,True)
 f.line([(1090,345),(1170,345)],C['brass'],4,False,True)
 f.line([(810,465),(810,535)],C['brass'],4,False,True)
 f.text(832,482,'轨道快照',24,C['brass'])
 f.line([(275,465),(275,535)],C['line'],3,False,True)
 f.text(300,482,'切场景 / 存档',24,C['muted'])
 # Shared notes supply synthesis and spectrum; scoring is a consumer too.
 f.line([(1090,635),(1127,635),(1127,478),(1170,478)],C['mint'],4,False,True)
 f.line([(1090,715),(1170,715)],C['mint'],4,False,True)
 f.line([(1510,525),(1510,585)],C['mint'],4,False,True)
 f.text(1540,542,'实际播放状态',24,C['mint'])
 # Data dependency into the shared musical layer.
 f.line([(330,845),(330,830),(500,830),(500,700),(530,700)],C['line'],3,True,True)
 # UI/controller.
 f.panel(70,245,410,220,C['brass'])
 f.text(118,267,'界面与交互',34,C['cream'],650)
 f.text(98,325,'studio.gd · ArtUI',30,C['mint'],600,code=True)
 f.text(98,381,'选牌 / 接尾 / 撤回 / 录制',26,C['text'])
 f.text(98,420,'意图 → 规则校验',25,C['muted'])
 # Rule state.
 f.panel(530,245,560,220,C['brass'])
 f.text(578,267,'确定性游戏规则',34,C['cream'],650)
 f.text(558,325,'ArrangementRun',32,C['mint'],600,code=True)
 f.text(558,374,'SessionRules v1 / v2',28,C['text'],600,code=True)
 f.text(558,419,'牌池 · 预算 · 轨道 · 五段流程',26,C['muted'])
 # Audio subsystem and desired/applied boundary.
 f.panel(1170,245,680,280,C['mint'])
 f.text(1218,267,'音频调度与本地合成',34,C['cream'],650)
 f.text(1198,323,'StudioAudio · PCMRenderer',30,C['mint'],600,code=True)
 f.text(1198,369,'工作线程准备，小节边界提交；未就绪则顺延',27,C['text'])
 for j,(label,color) in enumerate([('desired',C['brass']),('pending',C['orange']),('applied',C['mint'])]):
  x=1198+j*214
  f.rect(x,414,176,47,C['panel2'],color,11,2)
  f.text(x+88,422,label,28,color,600,'middle',True)
  if j<2:f.line([(x+182,437),(x+207,437)],C['muted'],3,False,True)
 f.text(1198,482,'applied_tracks  /  applied_revision  /  current_time',25,C['muted'],500,code=True)
 # App and infrastructure.
 f.panel(70,535,410,235,C['line'])
 f.text(118,557,'流程与持久化',34,C['cream'],650)
 f.text(98,614,'App · GGT · GameSettings',28,C['mint'],600,code=True)
 f.text(98,662,'版本化 JSON / 续局 / 作品回放',25,C['text'])
 f.text(98,711,'UiFeedback → 操作音效',25,C['muted'])
 # Shared score source.
 f.panel(530,535,560,235,C['mint'],C['panel2'])
 f.text(578,557,'统一音符入口',34,C['cream'],650)
 f.text(558,610,'MusicScore.notes()',38,C['mint'],650,code=True)
 f.text(558,665,'SongCatalog · PhraseResolver',28,C['text'],600,code=True)
 f.text(558,710,'拍号 / 主尾裁切 / 跨段延音 / 计分读取',25,C['muted'])
 # Visual output.
 f.panel(1170,585,680,185,C['mint'])
 f.text(1218,607,'实机表现',34,C['cream'],650)
 f.text(1198,660,'TrackView / music_tracks.gdshader',29,C['mint'],600,code=True)
 f.text(1198,713,'实际声音：实线    待接入：虚线',29,C['text'])
 # Support layer, distinct from runtime arrows.
 f.text(70,801,'DATA / PRESENTATION / EVIDENCE',22,C['brass'],600,code=True)
 for x,w,title,code,sub in [
  (70,520,'数据驱动内容','SongCatalog + content/*.json','曲目 / 谱面 / 牌池 / 规则版本'),
  (630,600,'可替换主题与独立美术','AlbumEnvironment + AtlasTexture','场景分层 / 局部 shader / 动态时钟'),
  (1270,580,'验证与交付','tests/ + exported PCK capture','规则断言 / 真实输入 / 参考图对照')]:
  f.panel(x,845,w,150)
  f.text(x+25,862,title,29,C['cream'],650)
  f.text(x+25,907,code,27,C['mint'],600,code=True)
  f.text(x+25,951,sub,25,C['muted'])
 f.text(70,1028,'播放中的可听时刻驱动画面；暂停可静默提交，edit_applied 不等于已经听见。',25,C['muted'])
 f.save('game-architecture')

if __name__=='__main__':
 OUT.mkdir(parents=True,exist_ok=True)
 workflow();architecture()
 assets=[]
 for name in ['reference-driven-ai-workflow','game-architecture']:
  for ext in ['svg','png']:
   file=OUT/f'{name}.{ext}'
   assets.append({'file':file.name,'bytes':file.stat().st_size,'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),'canvas':[W,H]})
 record={'schema':'rainy-night/readme-diagrams/v1','renderer':'shared deterministic SVG primitives and Pillow PNG backend; no game runtime or image-generation source pixels modified','source':'docs/tools/build_readme_diagrams.py','source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'fonts':['Noto Sans SC (OFL)','Barlow Semi Condensed (OFL)'],'content_basis':['ui/studio.gd','ui/track_view.gd','ui/art_ui.gd','ui/album_environment.gd','core/arrangement_run.gd','core/session_rules.gd','core/session_rules_v2.gd','core/music_score.gd','core/phrase_resolver.gd','audio/studio_audio.gd','audio/pcm_renderer.gd','services/app.gd','framework/scene_router.gd','文档区/美术接入验收-20261204/final-acceptance.json'],'assets':assets}
 (OUT/'diagrams-manifest.json').write_text(json.dumps(record,ensure_ascii=False,indent=2),encoding='utf-8')
 print(json.dumps(assets,ensure_ascii=True))
