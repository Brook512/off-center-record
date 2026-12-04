from pathlib import Path
import json, shutil, hashlib
from PIL import Image
root=Path(__file__).resolve().parent.parent
jobs=json.loads((root/'records/root-final-jobs.json').read_text(encoding='utf-8'))['jobs']
out=[]
for job in jobs:
    src=Path(job['source']); dst=root/job['target']; dst.parent.mkdir(parents=True,exist_ok=True)
    if dst.exists():
        assert hashlib.sha256(dst.read_bytes()).digest()==hashlib.sha256(src.read_bytes()).digest(), 'Refusing different overwrite'
    else: shutil.copy2(src,dst)
    with Image.open(dst) as im:
        a=im.convert('RGBA').getchannel('A'); hist=a.histogram(); area=im.width*im.height
        box=a.point(lambda x:255 if x>=16 else 0).getbbox()
        item={**job,'width':im.width,'height':im.height,'mode':im.mode,'alpha_zero_fraction':hist[0]/area,'alpha_lt16_fraction':sum(hist[:16])/area,'visible_bbox_alpha16':box,'corners_alpha':[a.getpixel(p) for p in [(0,0),(im.width-1,0),(0,im.height-1),(im.width-1,im.height-1)]],'sha256':hashlib.sha256(dst.read_bytes()).hexdigest(),'pixel_editing':'none; original generated PNG copied byte-exact','status':'generated_pending_engine_assembly'}
        out.append(item)
(root/'records/scenes-generation.json').write_text(json.dumps({'tool':'built-in image_gen','assets':out},ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps([{k:x[k] for k in ['id','width','height','alpha_zero_fraction','corners_alpha']} for x in out],ensure_ascii=False))
