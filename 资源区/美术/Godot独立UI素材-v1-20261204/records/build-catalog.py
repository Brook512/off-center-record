from pathlib import Path
import json,csv,hashlib,shutil
from collections import Counter
from PIL import Image
root=Path(__file__).resolve().parent.parent
repo=root.parents[2]
categories=['scenes','decor','devices','components','cards','icons','covers']
labels={'scenes':'场景分层','decor':'装饰与结构','devices':'设备','components':'面板与控件','cards':'卡牌','icons':'图标','covers':'已有唱片封面'}
special_notes={
 'devices/tonearm.png':'静态装配参照；动画改用tonearm-moving与tonearm-pivot。',
 'scenes/far-city-left.png':'1254方形城市分片；用于1920×1080画布左半，按高度缩小并裁剪显示，禁止整张放大铺满。',
 'scenes/far-city-right.png':'城市分片右半；接缝应藏在店面或窗柱后，不是无缝平铺纹理。',
 'scenes/interior-backplate.png':'方形室内分片；可并排或在门窗后裁切使用，不是1920宽整屏背景。',
 'scenes/window-wall.png':'窗格alpha镂空；雨层放在窗后/窗内遮罩，外部alpha不能直接全部当雨区。',
 'scenes/desk-foreground.png':'独立2172宽桌面；可在1920画布缩小显示，不烘焙动态光照。',
 'decor/hydrangea-corner.png':'修订为无雾植物枝；在画布边缘使用，可见边界接近图片边缘。',
 'decor/hanging-medallion.png':'链条上端在画布边缘继续连接；需要布局固定点，不是完整独立悬浮链条。',
 'components/monitor-frame.png':'中央透明开口，显示器玻璃与音符由独立shader层生成。',
 'devices/recorder-body.png':'卷轴和录制/停止键分件；UV初始位置见devices-generation.json，需引擎内校准。',
}
items=[]
for category in categories:
 for p in sorted((root/category).glob('*.png')):
  rel=p.relative_to(root).as_posix()
  with Image.open(p) as im:
   alpha=im.convert('RGBA').getchannel('A'); hist=alpha.histogram(); area=im.width*im.height
   bbox=alpha.point(lambda x:255 if x>=16 else 0).getbbox()
   corners=[alpha.getpixel(pt) for pt in [(0,0),(im.width-1,0),(0,im.height-1),(im.width-1,im.height-1)]]
   expected_alpha=category!='covers' and p.stem not in ['far-city-left','far-city-right','interior-backplate']
   transparent_ok=not expected_alpha or (im.mode=='RGBA' and hist[0]/area>0.01 and max(corners)<=2)
   notes=special_notes.get(rel,'')
   if expected_alpha and any(corners): notes+=' 四角有最多%d/255的低alpha残留，需实际底色合成复核。'%max(corners)
   item={'id':category+'.'+p.stem,'path':rel,'category':category,'label':labels[category]+' · '+p.stem,'width':im.width,'height':im.height,'mode':im.mode,'alpha_zero_fraction':round(hist[0]/area,6),'alpha_lt16_fraction':round(sum(hist[:16])/area,6),'visible_bbox_alpha16':bbox,'corners_alpha':corners,'transparency_expected':expected_alpha,'transparency_check':transparent_ok,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'bytes':p.stat().st_size,'status':'reused_existing_project_asset' if category=='covers' else 'generated_pending_engine_assembly','notes':notes,'pixels_edited':False}
   if rel=='devices/tonearm.png': item['status']='static_reference'
   items.append(item)
counts=dict(Counter(x['category'] for x in items))
summary={'total_png':len(items),'new_generated_png':sum(x['category']!='covers' for x in items),'reused_covers':counts.get('covers',0),'reused_fonts':len(list((root/'fonts').glob('*.woff2'))),'true_alpha_sprites':sum(x['transparency_expected'] and x['transparency_check'] for x in items),'opaque_scene_plates':3,'category_counts':counts,'failed_transparency_checks':[x['path'] for x in items if not x['transparency_check']],'runtime_integrated':False,'native_fullscreen_background_claim':False,'logical_canvas':[1920,1080],'pixel_postprocessing':'none; original generated files copied byte-exact'}
manifest={'schema_version':1,'date':'2026-12-04','tool':'built-in image_gen','summary':summary,'assets':items,'generation_records':['records/scenes-generation.json','records/devices-generation.json','records/components-generation.json','records/icons-generation.json','records/reused-assets.json'],'notice':'本包为独立基础素材。运行时文字/数字/音符、雨光、悬浮按压等状态不烘焙为整屏图片，仍需Godot装配与校准。'}
(root/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
(root/'asset-index.js').write_text('window.ASSET_INDEX = '+json.dumps(manifest,ensure_ascii=False)+';\n',encoding='utf-8')
with (root/'素材清单.csv').open('w',encoding='utf-8-sig',newline='') as f:
 writer=csv.DictWriter(f,fieldnames=['id','path','category','width','height','alpha_zero_fraction','transparency_check','status','sha256','notes']);writer.writeheader();writer.writerows({k:x[k] for k in writer.fieldnames} for x in items)
for name in ['ui-state-matrix.csv','ui-asset-manifest.csv']:
 shutil.copy2(repo/'文档区/UI美术升级-20261204'/name,root/'docs'/name)
print(json.dumps(summary,ensure_ascii=False,indent=2))
