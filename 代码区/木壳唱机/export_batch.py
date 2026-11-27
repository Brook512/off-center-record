"""Download this batch one asset at a time, recording the original Tripo GLB.
The asset page and output files are linked by a single outstanding export.
"""
import time,json,os,sys,shutil
from pathlib import Path
from studio_batch import BASE,RECEIPT,PARTS,open_workspace,ui,wait,walk
OUT=Path.home()/"Downloads"/"偏心唱片-原图多视图"
def run():
    OUT.mkdir(exist_ok=True)
    for key in PARTS:
        dest=OUT/(key+'.glb')
        if dest.exists():continue
        def job():
            jobs=json.loads(RECEIPT.read_text(encoding="utf8")) if RECEIPT.exists() else {}
            return jobs.get(key)
        spec=wait(job,1200)
        page=open_workspace(spec["studio"])
        print("Export page",key,page.NativeWindowHandle,flush=True)
        def export_buttons():
            return [b for b in walk(page,"ButtonControl") if b.Name=="导出" and b.IsEnabled]
        buttons=wait(export_buttons,750)
        buttons[0].GetInvokePattern().Invoke()
        wait(lambda:page.TextControl(Name="格式").Exists(.2),20)
        # Native GLB export. Capture only new completed GLBs from the time of this click.
        downloads=Path.home()/"Downloads"
        existing=set(downloads.glob("*.glb"))
        export_buttons()[-1].GetInvokePattern().Invoke()
        def complete():
            files=[p for p in downloads.glob('*.glb') if p not in existing and p.name.startswith('tripo_convert_')]
            if len(files)>1:raise RuntimeError("More than one export arrived during this download")
            if not files:return None
            p=files[0]
            with p.open('rb') as f:head=f.read(12)
            return p if head[:4]==b'glTF' and int.from_bytes(head[8:12],'little')==p.stat().st_size else None
        src=wait(complete,550)
        try:os.link(src,dest)
        except OSError:shutil.copy2(src,dest)
        print("Downloaded",key,dest.stat().st_size,flush=True)
if __name__=='__main__':run()
