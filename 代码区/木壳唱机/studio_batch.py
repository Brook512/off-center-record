"""Submit calibrated views via an existing signed-in Chrome on Windows.
Requires uiautomation. Only files for the current part are passed to the picker.
Each accepted model URL is persisted before moving to the next part.
"""
import argparse
import ctypes
import json
import os
import subprocess
import time
from pathlib import Path
from urllib.parse import urlsplit
import uiautomation as ui

BASE = Path(__file__).resolve().parents[2]/"资源区"/"模型"/"原图拆件"
RECEIPT = BASE/"多视图任务.json"
STUDIO = "https://studio.tripo3d.ai/zh/workspace/generate"
PARTS = ("arm","head","bearing","record","cap","start","fader","knob")
SLOTS = (("front","前"),("left","左侧"),("right","右侧"),("back","后"))

def wait(test, seconds):
    until=time.monotonic()+seconds
    while time.monotonic()<until:
        value=test()
        if value: return value
        time.sleep(.25)
    raise TimeoutError("Studio interface timed out")

def windows():
    handles=[]
    user=ctypes.windll.user32
    @ctypes.WINFUNCTYPE(ctypes.c_bool,ctypes.c_void_p,ctypes.c_void_p)
    def collect(hwnd,_):
        title=ctypes.create_unicode_buffer(512)
        user.GetWindowTextW(hwnd,title,len(title))
        if "Tripo" in title.value and "Chrome" in title.value:
            handles.append(hwnd)
        return True
    user.EnumWindows(collect,0)
    return [ui.ControlFromHandle(h) for h in handles]

def open_workspace(url):
    prior={w.NativeWindowHandle for w in windows()}
    chrome=Path(os.environ["ProgramFiles"])/"Google/Chrome/Application/chrome.exe"
    subprocess.Popen([str(chrome),"--new-window",url],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    return wait(lambda:next((w for w in windows() if w.NativeWindowHandle not in prior),None),30)

def walk(w, kind):
    return (c for c,d in ui.WalkControl(w,maxDepth=26) if c.ControlTypeName==kind)

def multiview(w):
    def switch():
        for c in walk(w,"ButtonControl"):
            if c.Name: continue
            siblings=c.GetParentControl().GetChildren()
            if len([s for s in siblings if s.ControlTypeName=="ButtonControl"])==4 and all(not s.Name for s in siblings if s.ControlTypeName=="ButtonControl"):
                buttons=[s for s in siblings if s.ControlTypeName=="ButtonControl"]
                buttons[1].GetInvokePattern().Invoke()
                return True
    wait(switch,25)
    wait(lambda:w.TextControl(Name="左侧").Exists(.15),12)

def choose(w, part, direction, caption):
    p=(BASE/"多视图"/part/(part+"_"+direction+".png")).resolve(strict=True)
    area=w.TextControl(Name=caption).GetParentControl().GetParentControl()
    dialog=lambda:next((c for c in w.GetChildren() if c.ClassName=="#32770"),None)
    dlg=dialog()
    if not dlg:
        area.ButtonControl(searchDepth=1).GetInvokePattern().Invoke()
        dlg=wait(dialog,12)
    error=next((c for c in dlg.GetChildren() if c.ClassName=="#32770"),None)
    if error:
        error.ButtonControl(Name="确定").GetInvokePattern().Invoke()
    edit=dlg.EditControl(AutomationId="1148")
    edit.GetValuePattern().SetValue(str(p))
    if edit.GetValuePattern().Value!=str(p):
        raise ValueError("Picker filename changed")
    ctypes.windll.user32.SendMessageW(dlg.NativeWindowHandle,0x111,1,0)
    wait(lambda:not w.TextControl(Name=caption).Exists(.12),22)

def address(w):
    for c in walk(w,"EditControl"):
        if c.ControlTypeName=="EditControl" and ("地址" in c.Name or "Address" in c.Name):
            v=c.GetValuePattern().Value
            if "studio.tripo3d.ai" in v:
                return v if v.startswith("https://") else "https://"+v
    return ""

def run():
    parser=argparse.ArgumentParser()
    parser.add_argument("--resume-window",type=int)
    parser.add_argument("--first-uploaded",type=int,default=0)
    args=parser.parse_args()
    jobs=json.loads(RECEIPT.read_text(encoding="utf8")) if RECEIPT.exists() else {}
    for part in PARTS:
        if part in jobs:continue
        if args.resume_window:
            w=ui.ControlFromHandle(args.resume_window)
            offset=args.first_uploaded
            args.resume_window=None
        else:
            w=open_workspace(STUDIO)
            multiview(w)
            offset=0
        print(part,"window",w.NativeWindowHandle,flush=True)
        for direction,caption in SLOTS[offset:]:
            choose(w,part,direction,caption)
            print(part,direction,"attached",flush=True)
        button=next(c for c in walk(w,"ButtonControl") if c.Name.startswith("生成 ") and any(x.isdigit() for x in c.Name))
        print("submit",part,button.Name,flush=True)
        wait(lambda:button.IsEnabled,40)
        button.GetInvokePattern().Invoke()
        def accepted():
            url=address(w)
            path=urlsplit(url).path
            return url if "/generate/" in path and len(path.split('/')[-1])>=36 else None
        url=wait(accepted,45)
        jobs[part]={"studio":url,"views":[k for k,_ in SLOTS]}
        receipt_temp=RECEIPT.with_suffix(".tmp")
        receipt_temp.write_text(json.dumps(jobs,indent=2,ensure_ascii=False),encoding="utf8")
        receipt_temp.replace(RECEIPT)
        print("accepted",part,url.split('/')[-1],flush=True)

if __name__=="__main__":run()
