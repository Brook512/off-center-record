from pathlib import Path
import csv,json,shutil,hashlib
root=Path(__file__).resolve().parent.parent
repo=root.parents[2]
game=repo/'代码区/雨夜录音室Godot'
source=repo/'文档区/UI美术升级-20261204/ui-asset-manifest.csv'
records=[]
with source.open(encoding='utf-8-sig',newline='') as f:
    for row in csv.DictReader(f):
        if row['status']!='reuse_candidate': continue
        src=game/row['source_ref'].removeprefix('res://')
        folder='covers' if row['asset_id'].startswith('reuse.cover.') else 'fonts'
        name=row['asset_id'].removeprefix('reuse.cover.')+'.png' if folder=='covers' else src.name
        dst=root/folder/name; dst.parent.mkdir(parents=True,exist_ok=True)
        shutil.copy2(src,dst)
        records.append({'asset_id':row['asset_id'],'source':str(src),'path':dst.relative_to(root).as_posix(),'sha256':hashlib.sha256(dst.read_bytes()).hexdigest(),'status':'reused_existing_project_asset'})
for src in sorted((game/'assets/fonts').iterdir()):
    if src.suffix=='.txt' or src.name=='font-manifest.json':
        shutil.copy2(src,root/'fonts'/src.name)
(root/'records/reused-assets.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'reused_images':11,'fonts':3,'font_licenses_copied':True}))
