from pathlib import Path
import json, shutil, hashlib
from PIL import Image

ROOT=Path(__file__).resolve().parents[1]
REPO=ROOT.parents[2]
GODOT=REPO/'代码区/雨夜录音室Godot'
jobs=json.loads((ROOT/'records/generated-environment-jobs-v2.json').read_text(encoding='utf-8'))
items=[]
for job in jobs:
    src=Path(job['source'])
    dst=ROOT/'generated'/job['slug']/(job['kind']+'.png')
    runtime=GODOT/'assets/album-environments'/job['slug']/(job['kind']+'.png')
    dst.parent.mkdir(parents=True,exist_ok=True);runtime.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy2(src,dst);shutil.copy2(src,runtime)
    with Image.open(src) as image:
        alpha=image.convert('RGBA').getchannel('A');hist=alpha.histogram()
        bbox=alpha.point(lambda a:255 if a>=16 else 0).getbbox()
        record={**job,'size':list(image.size),'bbox':list(bbox),'alpha_zero_fraction':hist[0]/(image.width*image.height),'sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'resource_path':dst.relative_to(REPO).as_posix(),'runtime_path':'res://'+runtime.relative_to(GODOT).as_posix(),'pixels_edited':False}
    assert record['sha256']==hashlib.sha256(runtime.read_bytes()).hexdigest()
    if job['kind']=='far':assert record['size'][0]>=1920 and record['size'][1]>=724,record
    if job['kind']=='motion':assert record['alpha_zero_fraction']>.1,record
    items.append(record)
(ROOT/'records/environment-generation.json').write_text(json.dumps(items,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps([{'id':x['slug']+'/'+x['kind'],'size':x['size'],'bbox':x['bbox'],'alpha0':round(x['alpha_zero_fraction'],3)} for x in items],ensure_ascii=False,indent=2))
