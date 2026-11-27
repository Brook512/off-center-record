from PIL import Image,ImageDraw,ImageFont
from reference_parts import PARTS, OUT
from pathlib import Path
def make(review=False):
    rows=len(PARTS)
    columns=['原图局部','前','左侧','右侧','后'] if not review else ['原图局部','建模输入','Tripo 减面后']
    im=Image.new('RGB',(220+205*len(columns),64+rows*130),'#f2ede2')
    d=ImageDraw.Draw(im)
    f=ImageFont.truetype('C:/Windows/Fonts/msyh.ttc',17)
    for j,title in enumerate(columns):d.text((222+205*j,18),title,font=f,fill='#2b3731')
    for i,(key,title,_) in enumerate(PARTS):
        y=60+i*130
        d.line((18,y-2,im.width-18,y-2),fill='#c6beaf')
        d.text((18,y+41),title,font=f,fill='#292f28')
        files=[OUT/'原图局部'/(key+'.png')]
        if review:files += [OUT/'多视图'/key/(key+'_front.png'),OUT/'低模预览'/(key+'.png')]
        else:files += [OUT/'多视图'/key/(key+'_'+k+'.png') for k in ['front','left','right','back']]
        for j,p in enumerate(files):
            obj=Image.open(p).convert('RGBA')
            box=obj.getchannel('A').getbbox()
            if box:obj=obj.crop(box)
            obj.thumbnail((185,110))
            im.paste(obj,(200+205*j+(200-obj.width)//2,y+(120-obj.height)//2),obj)
    im.save(OUT/('减面对照.jpg' if review else '原图与四向视图.jpg'),quality=92)
if __name__=='__main__':make()
