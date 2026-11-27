"""Pixel coordinates on the approved 1672 × 941 illustration."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/"资源区"/"美术"/"实机画面提案"/"03-木壳家用机.png"
OUT=ROOT/"资源区"/"模型"/"原图拆件"
PARTS=[
 ("arm","S 形唱臂与后配重",(1118,9,1516,481)),
 ("head","开孔唱头、唱针与提手",(1008,442,1184,575)),
 ("bearing","万向轴座与配重支架",(1202,54,1551,320)),
 ("record","黑胶与绿纸标",(451,47,1248,661)),
 ("cap","圆形符号键帽",(354,786,497,922)),
 ("start","长 START 键帽",(1310,789,1624,919)),
 ("fader","银色推子帽",(1506,497,1575,566)),
 ("knob","滚花旋钮",(354,557,453,660))]
def main():
    OUT.mkdir(parents=True,exist_ok=True)
    image=Image.open(SOURCE).convert("RGB")
    font=ImageFont.truetype("C:/Windows/Fonts/msyh.ttc",21)
    sheet=Image.new("RGB",(1200,528),"#f4eddf")
    d=ImageDraw.Draw(sheet)
    for i,(key,title,rect) in enumerate(PARTS):
        crop=image.crop(rect)
        folder=OUT/"原图局部"
        folder.mkdir(exist_ok=True)
        crop.save(folder/(key+".png"))
        crop.thumbnail((274,192))
        x=(i%4)*300;y=(i//4)*264
        sheet.paste(crop,(x+(300-crop.width)//2,y+12+(192-crop.height)//2))
        d.text((x+12,y+208),f"{i+1:02}  {title}",font=font,fill="#292e25")
    sheet.save(OUT/"原图拆件索引.jpg",quality=94)
if __name__=="__main__":main()
