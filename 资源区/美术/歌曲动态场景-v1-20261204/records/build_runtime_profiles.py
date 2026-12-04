from pathlib import Path
import json

ROOT=Path(__file__).resolve().parents[1]
REPO=ROOT.parents[2]
GODOT=REPO/'代码区/雨夜录音室Godot'
items=json.loads((ROOT/'records/environment-generation.json').read_text(encoding='utf-8'))
by={(x['slug'],x['kind']):x for x in items}
design=json.loads((ROOT/'motion-profiles.json').read_text(encoding='utf-8'))
themes={}
tints={'rain-night-walk':'ffffff','canon-in-d':'fff1d7','fur-elise':'f0d8e5','turkish-march':'fff3d5','sugar-plum':'c6b5eb','nocturne-op9-2':'cdb9d8','clair-de-lune':'c1d1e8','spring':'e9efce','the-swan':'eadfe2','blue-danube':'c9deeb','the-entertainer':'fff0d3'}

def motion(sid,id,box,kind='fabric',**kwargs):
    a=by[(sid,'motion')]
    return {'id':id,'texture':a['runtime_path'],'size':a['size'],'bbox':a['bbox'],'visible_box':box,'kind':kind,**kwargs}

for profile in design['profiles']:
    sid=profile['song_id'];a=by[(sid,'far')]
    themes[sid]={'title':profile['title'],'far':a['runtime_path'],'source_size':a['size'],'source_sha256':a['sha256'],'far_rect':[-126,0,2172,724],'desk_rect':[-126,580,2172,724],'desk_tint':tints[sid],'ambient_meaning':profile['selected_ambient']['meaning'],'reviewed_effect':profile['selected_ambient']['name'],'music_event_effect':None,'motion':[],'surface':{}}
themes['rain-night-walk']['surface']={'kind':2,'rain_density':0.14,'zones':[[340,75,220,84],[600,75,250,84],[1705,200,180,90],[1925,210,90,70]],'meaning':'窗外可见窗格细雨；排除窗框、灯和花叶'}
themes['clair-de-lune']['surface']={'kind':1,'amplitude_px':0.6,'period':16.0,'reflection_gain':0.0,'zones':[[1835,208,220,85],[1635,213,155,80]],'meaning':'高处湖窗右侧可见静湖细纹，月亮、山与窗不动'}
themes['nocturne-op9-2']['surface']={'kind':1,'amplitude_px':1.0,'period':11.0,'reflection_gain':0.018,'zones':[[1740,218,245,70]],'meaning':'右侧河水上的真实窗灯倒影，窗和灯不动'}
themes['blue-danube']['surface']={'kind':1,'amplitude_px':0.8,'period':20.0,'reflection_gain':0.01,'zones':[[1680,252,195,43],[1920,252,160,43]],'meaning':'岸线之下、横框之下的右侧可见河水细流纹'}
themes['canon-in-d']['motion']=[motion('canon-in-d','jasmine_left',[0,-10,335,185],'rotate',pivot_uv=[0,0],angle_degrees=0.55,period=9.5,phase=0.0),motion('canon-in-d','jasmine_right',[1585,-10,335,185],'rotate',flip_h=True,pivot_uv=[1,0],angle_degrees=0.48,period=11.0,phase=1.4)]
themes['spring']['motion']=[motion('spring','vine_left',[0,-3,370,154],'rotate',pivot_uv=[0.01,0.01],angle_degrees=0.8,period=7.0,phase=0.0),motion('spring','vine_right',[1550,-3,370,154],'rotate',flip_h=True,pivot_uv=[0.99,0.01],angle_degrees=0.65,period=8.1,phase=1.1)]
themes['fur-elise']['motion']=[motion('fur-elise','curtain',[0,-4,148,232],amplitude_px=2.6,fixed_until=0.12,lower_edge=0.9,period=13.0,phase=0.7)]
themes['turkish-march']['motion']=[motion('turkish-march','blind',[1600,112,290,159],amplitude_px=2.5,fixed_until=0.65,lower_edge=0.88,period=6.2,phase=0.0)]
themes['sugar-plum']['motion']=[motion('sugar-plum','star',[1735,75,90,200],'rotate',pivot_uv=[0.50,0.075],angle_degrees=0.9,period=10.5,phase=0.0)]
themes['the-swan']['motion']=[motion('the-swan','gauze_left',[-5,0,380,150],amplitude_px=2.0,fixed_until=0.06,lower_edge=0.75,period=14.0,phase=0.4),motion('the-swan','gauze_right',[1545,0,380,150],flip_h=True,amplitude_px=1.8,fixed_until=0.06,lower_edge=0.75,period=15.3,phase=1.3)]
themes['the-entertainer']['motion']=[motion('the-entertainer','awning',[-84,54,2089,121],amplitude_px=2.4,fixed_until=0.43,lower_edge=0.58,period=8.5,phase=0.0)]
data={'schema':'rainy-night/runtime-album-environments/v1','canvas':[1920,1080],'source_generation':'built-in image_gen; original bytes, no raster resizing or manual cutouts','layering':'native 2172x724 upper plate cropped by126px each side; independent native2172x724 desk overlays at y580 with opaque top near700; motion pieces downscaled only','source_native_composite':True,'qa_runtime_approved':False,'themes':themes}
(GODOT/'content/album_environments.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
(ROOT/'runtime-environments.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
print('Compiled',len(themes),'themes;',sum(len(t['motion']) for t in themes.values()),'transparent nodes; 4 surface material profiles')
