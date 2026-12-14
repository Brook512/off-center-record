# -*- coding: utf-8 -*-
# Connection map (m, see join() checks on evaluated vertices for all bracketed assemblies).
# floor upper plane z=0 <-> wall, console feet and chair feet z=-.01 [overlap .01]
# lower wall z=1.29 <-> window sill underside z=1.265; rails <-> sill/upper trim [.01]
# foot top <-> desk apron bottom <-> desk top [embed .015]; felt back <-> top [rests]
# felt face <-> deck and pedal feet [rests]; feet top <-> lower tray [.008]
# tray top <-> ABS surround bottom <-> inner plate [.006]; bearing <-> platter [.006]
# platter mat <-> rotating LP and paper label [surface decals]; stylus tip touches vinyl
# bearing post top <-> pivot yoke <-> pickup tube <-> cartridge [.006]; tube <-> tail [.006]
# pedal base <-> painted shell <-> face [.006], face <-> pots/switch [.006]
# speaker base <-> baffle <-> driver rims [.008]; lamp base <-> stem <-> hood [.01]
# cabinet feet <-> case <-> dividers [embed .01]; sofa feet <-> cushions [embed .02]
# landscape waterline <-> islands <-> buildings [embed .015]; sail bottoms touch deck
# Vinyl labels, indicator ticks, tapes, upholstery piping and other thin relief lie flush.
import bpy,bmesh,sys,os,math,random
import numpy as np
from mathutils import Vector, Matrix
from math import pi, sin, cos, sqrt, atan2, radians as rad
from collections import defaultdict
from pathlib import Path
HERE=Path(__file__).resolve().parent
sys.stdout.reconfigure(encoding="utf-8",errors="replace")
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
random.seed(237)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
S.render.engine='CYCLES'
S.cycles.samples=4 if 'proof' in args else 18
S.cycles.use_denoising=True
S.cycles.max_bounces=5
S.cycles.diffuse_bounces=3
S.cycles.glossy_bounces=3
S.cycles.sample_clamp_indirect=3
S.cycles.use_adaptive_sampling=True
S.cycles.adaptive_threshold=.04
S.render.resolution_x=1920
S.render.resolution_y=1080
S.render.resolution_percentage=100
S.render.image_settings.file_format='PNG'
S.render.image_settings.color_mode='RGB'
S.render.use_file_extension=True
S.render.threads_mode='FIXED'
S.render.threads=9
S.view_settings.view_transform='AgX'
S.view_settings.look='AgX - Medium High Contrast'
S.view_settings.exposure=0
bpy.context.preferences.filepaths.save_version=0
S.world=bpy.data.worlds.new('Seaside cool fill')
S.world.use_nodes=True
S.world.node_tree.nodes['Background'].inputs[0].default_value=(.63,.8,1,1)
S.world.node_tree.nodes['Background'].inputs[1].default_value=.52
V=Vector
up=(0,0,1)
front=(0,-1,0)
side=(1,0,0)
tau=2*pi
def rgb(s):
    x=[int(s[i:i+2],16)/255 for i in range(0,6,2)]
    return tuple(k/12.92 if k<=.04045 else ((k+.055)/1.055)**2.4 for k in x)+(1.,)

# Tileable generated albedo maps are packed into both Blender and the GLBs.
uv_mats={}
def tex(kind,base):
    seed=np.random.default_rng(52)
    n=512
    x,y=np.meshgrid(np.arange(n,dtype=float)*tau/n,np.arange(n,dtype=float)*tau/n)
    noise=seed.normal(0,1,(n,n))
    if kind=='grain':
        w=y+.021*np.sin(x*2+2*np.sin(y*3))+.012*np.cos(x*3-y*8)+.009*np.sin(x)*np.sin(y*26)
        d=.97+.088*np.cos(w*9)+.045*np.cos(w*39+x)+.105*np.sin(w*78+.8*np.sin(4*x-y*5))+.049*noise
        d-=.133*np.maximum(0,np.sin(15*w+np.sin(x)))**11
    elif kind=='woven':
        d=.99+.078*noise+.061*np.sin(x*86)*np.cos(y*122)+.077*np.cos(y*99)
    else:
        d=.98+.084*noise+.036*np.cos(x*112+y*58)+.03*np.cos(y*163-x*64)
    im=bpy.data.images.new(base+'_'+kind,n,n,alpha=False)
    im.colorspace_settings.name='sRGB'
    pix=np.empty((n,n,4),np.float32)
    pix[:,:,:3]=np.clip(d[:,:,None]*np.array(rgb(base)[:3]),0,1)**(1/2.2)
    pix[:,:,3]=1.
    im.pixels.foreach_set(pix.ravel())
    im.update()
    im.pack()
    return im
def mat(name,s,r=.37,m=0,e=0,t=None,tile=.7):
    q=bpy.data.materials.new(name)
    q.use_nodes=True
    q.diffuse_color=rgb(s)
    p=q.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=rgb(s)
    p.inputs['Roughness'].default_value=r
    p.inputs['Metallic'].default_value=m
    if e:
        p.inputs['Emission Color'].default_value=rgb(s)
        p.inputs['Emission Strength'].default_value=e
    if t:
        tx=q.node_tree.nodes.new('ShaderNodeTexImage')
        tx.location=(-620,230)
        tx.image=tex(t,s)
        q.node_tree.links.new(tx.outputs['Color'],p.inputs['Base Color'])
        bump=q.node_tree.nodes.new('ShaderNodeBump')
        bump.location=(-260,-150)
        bump.inputs['Strength'].default_value=.15
        bump.inputs['Distance'].default_value=.0025
        q.node_tree.links.new(tx.outputs['Color'],bump.inputs['Height'])
        q.node_tree.links.new(bump.outputs[0],p.inputs['Normal'])
        uv_mats[q]=tile
    return q
oak=mat('Honey oak','cb8046',.45,t='grain',tile=1.43)
wood=mat('Sapele veneer','96452a',.4,t='grain',tile=1.05)
pine=mat('Ash trim','efbe79',.42,t='grain',tile=1.1)
linen=mat('Oat canvas','ffdca8',.89,t='woven',tile=.35)
velvet=mat('Lagoon twill','147276',.81,t='woven',tile=.35)
suede=mat('Papaya suede','e55a32',.78,t='woven',tile=.42)
leather=mat('Vegetable tanned / spruce','115759',.56,t='hide',tile=.35)
hide=mat('Leather / toffee','ab502b',.57,t='hide',tile=.45)
paper=mat('Vanilla card','ffdfac',.75)
ivory=mat('Butter ABS','ffe0ac',.29)
cream=mat('Sea salt enamel','fff0cf',.25)
ink=mat('Ink','103036',.43)
rubber=mat('Soft rubber','122125',.59)
black=mat('Ebonite','141721',.32)
alloy=mat('Brushed alloy','d7dedb',.22,.84)
brass=mat('Anodized champagne','eda854',.26,.68)
copper=mat('Burnished brass','a64d23',.35,.55)
jade=mat('Spruce enamel','076661',.28)
mint=mat('Spearmint','6ae0ad',.29)
lilac=mat('Lavender','b073e5',.32)
gold=mat('Marigold','ffae16',.29)
sunset=mat('Vermilion enamel','ef4627',.27)
tangerine=mat('Citrus','ff6714',.27)
glow=mat('Filament','ffcb64',.25,0,3.6)
on=mat('Diode','8bff9b',.23,0,3.5)
red=mat('Diode / ruby','ff431d',.23,0,3.2)
wall=mat('Mineral paint','207477',.77)
line=mat('Dark stain','522d28',.42)
disc=mat('Vinyl','111326',.187,.385)
groove=mat('Vinyl sheen','303047',.34,.28)
glass=mat('Teal crystal','54bcc3',.15,.15)
glass.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=.73
book_mats=[sunset,ink,paper,mint,gold,tangerine,ivory,wall,lilac]
bounds={}
joins=[]
def world(o):
    t=o.matrix_basis.copy()
    while o.parent:
        o=o.parent
        t=o.matrix_basis@t
    return t
def verify_bounds(o):
    if o in bounds:return bounds[o]
    t=world(o)
    vs=[t@v.co for v in o.data.vertices]
    b=[(min(v[i] for v in vs),max(v[i] for v in vs)) for i in range(3)]
    print('Bounds',o.name,' '.join(f'{a:.4f}..{c:.4f}' for a,c in b))
    bounds[o]=b
    return b
def verify_overlap(a,b,axis=2,limit=.005):
    ba,bb=verify_bounds(a)[axis],verify_bounds(b)[axis]
    v=min(ba[1],bb[1])-max(ba[0],bb[0])
    print('Joint',a.name,b.name,axis,round(v,5))
    assert v>=limit-.00005,(a.name,b.name,axis,v)
    joins.append((a.name,b.name,axis,v))
def hi(o,k=2):return verify_bounds(o)[k][1]
def lo(o,k=2):return verify_bounds(o)[k][0]
def empty(name,pos=(0,0,0),p=None):
    o=bpy.data.objects.new(name,None)
    S.collection.objects.link(o)
    o.parent=p
    o.location=pos
    o.empty_display_size=.055
    return o
def basis(axis):
    z=V(axis).normalized()
    x=(V((0,0,1)).cross(z) if abs(z.z)<.99 else V((1,0,0))).normalized()
    y=z.cross(x).normalized()
    x=y.cross(z).normalized()
    return x,y,z
def finish(n,v,f,c,p,smooth=None):
    # Vertices are authored in parent coordinates. Bake all orientation into vertices.
    # Every new mesh uses its own geometry centre, unit scale, identity rotation.
    v=list(map(V,v))
    mid=sum(v,V())/len(v)
    mesh=bpy.data.meshes.new(n)
    bm=bmesh.new()
    verts=[bm.verts.new(t-mid) for t in v]
    for i,face in enumerate(f):
        q=bm.faces.new([verts[j] for j in face])
        q.smooth=(smooth is True or (isinstance(smooth,set) and i in smooth))
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(c)
    mesh.update()
    if c in uv_mats:
        uv=mesh.uv_layers.new(name='Grain')
        scale=uv_mats[c]
        for face in mesh.polygons:
            k=max(range(3),key=lambda j:abs(face.normal[j]))
            for j in face.loop_indices:
                a=v[mesh.loops[j].vertex_index]
                uv.data[j].uv=(a[1 if k==0 else 0]/scale,a[1 if k==2 else 2]/scale)
    o=bpy.data.objects.new(n,mesh)
    S.collection.objects.link(o)
    o.parent=p
    o.location=mid
    verify_bounds(o)
    return o
def loft(n,rows,c,p,loop=False,smooth=True):
    sections=len(rows)
    l=len(rows[0])
    f=[]
    for i in range(sections if loop else sections-1):
        a=i*l;b=((i+1)%sections)*l
        for j in range(l):
            k=(j+1)%l
            f.append((a+j,a+k,b+k,b+j))
    soft=set(range(len(f))) if smooth else set()
    if not loop:
        f+=[tuple(reversed(range(l))),tuple(range((sections-1)*l,sections*l))]
    return finish(n,[r for row in rows for r in row],f,c,p,soft)
def contour(w,d,r,k=5):
    r=min(r,w*.498,d*.498)
    a,b=w*.5-r,d*.5-r
    return [(i*a+r*cos((t+j/k)*pi/2),h*b+r*sin((t+j/k)*pi/2)) for t,(i,h) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for j in range(k+1)]
def box(n,p,c,at,sz,r=.035,b=None,axis=up,k=5,rot=0):
    w,d,h=sz
    r=min(w*.49,d*.49,r)
    b=min(r*.92,h*.49,b if b!=None else r*.6)
    x,y,z=basis(axis)
    x,y=x*cos(rot)+y*sin(rot),y*cos(rot)-x*sin(rot)
    rows=[]
    for side_i in (-1,1):
        for j in (range(3,-1,-1) if side_i<0 else range(4)):
            a=j*pi/6
            inset=b*(1-cos(a))
            zz=side_i*(h/2-b+b*sin(a))
            rows.append([V(at)+z*zz+x*u+y*v for u,v in contour(w-2*inset,d-2*inset,r-inset,k)])
    return loft(n,rows,c,p)
def plate(n,p,c,x,y,z,w,d,t,r=.035,b=.009,rot=0):
    return box(n,p,c,(x,y,z),(w,d,t),r,b,rot=rot)
def panel(n,p,c,x,y,z,w,h,t,r=.035,b=.009):
    return box(n,p,c,(x,y,z),(w,h,t),r,b,axis=front)
def lathe(n,p,c,at,prof,axis=up,k=40,loop=False):
    x,y,z=basis(axis)
    ring=[cos(i*tau/k)*x+sin(i*tau/k)*y for i in range(k)]
    return loft(n,[[V(at)+h*z+r*v for v in ring] for r,h in prof],c,p,loop)
def cyl(n,p,c,at,r,h,b=.003,axis=up,k=36):
    b=min(h*.46,r*.43,b)
    prof=[(r-b,-h*.5),(r-b*.27,-h*.5+b*.26),(r,-h*.5+b),(r,h*.5-b),(r-b*.27,h*.5-b*.26),(r-b,h*.5)]
    return lathe(n,p,c,at,prof,axis,k)
def ring(n,p,c,at,r,b,axis=up,k=48,seg=8):
    return lathe(n,p,c,at,[(r+b*cos(i*tau/seg),b*sin(i*tau/seg)) for i in range(seg)],axis,k,True)
def rod(n,p,c,a,b,r,r2=None,k=16):
    axis=V(b)-V(a)
    return lathe(n,p,c,a,[(r,0),(r if r2==None else r2,axis.length)],axis,k)
def ball(n,p,c,at,r,axis=up,k=20):
    x,y,z=basis(axis)
    rx,ry,rz=(r,r,r) if type(r) in (float,int) else r
    rows=[]
    for i in range(13):
        b=(i/12-.5)*(pi-.004)
        rows.append([V(at)+z*rz*sin(b)+cos(b)*(cos(j*tau/k)*x*rx+sin(j*tau/k)*y*ry) for j in range(k)])
    return loft(n,rows,c,p)
def wire(n,p,c,pts,r,k=8,loop=False):
    pts=list(map(V,pts))
    rows=[]
    prev=None
    for i,a in enumerate(pts):
        z=pts[(i+1)%len(pts) if loop else min(i+1,len(pts)-1)]-pts[i-1 if i>0 or loop else 0]
        z.normalize()
        x=basis(z)[0] if prev==None else (prev-z*prev.dot(z)).normalized()
        y=z.cross(x)
        prev=x
        rows.append([a+r*(cos(j*tau/k)*x+sin(j*tau/k)*y) for j in range(k)])
    return loft(n,rows,c,p,loop)
def cable(n,p,c,pts,r):
    pts=list(map(V,pts))
    out=[]
    for a,b,d,e in zip([pts[0]]+pts,pts,pts[1:],pts[2:]+[pts[-1]]):
        for i in range(8):
            t=i/8
            out.append(.5*(2*b+(-a+d)*t+(2*a-5*b+4*d-e)*t*t+(-a+3*b-3*d+e)*t*t*t))
    return wire(n,p,c,out+[pts[-1]],r)
def label(n,p,c,at,s,h,axis=up):
    curve=bpy.data.curves.new('type','FONT')
    curve.body=s
    curve.size=h
    curve.align_x='CENTER'
    curve.align_y='CENTER'
    curve.extrude=.0006
    curve.resolution_u=3
    curve.space_character=1.11
    t=bpy.data.objects.new('type',curve)
    S.collection.objects.link(t)
    mesh=bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(t,do_unlink=True)
    bpy.data.curves.remove(curve)
    x,y,z=basis(axis)
    pts=[V(at)+x*v.co.x+y*v.co.y+z*v.co.z for v in mesh.vertices]
    f=[tuple(v.vertices) for v in mesh.polygons]
    bpy.data.meshes.remove(mesh)
    return finish(n,pts,f,c,p)
def trim(n,p,c,x,y,z,w,d,r,g):
    return wire(n,p,c,[(x+a,y+b,z) for a,b in contour(w,d,r,12)],g,loop=True)
def screw(p,at,r=.015):
    cyl('Countersunk',p,brass,at,r,.009)
    for a in (0,pi/2):
        plate('Phillips',p,line,*[at[0],at[1],at[2]+.004],r*1.23,r*.21,.003,.001,.0004,rot=a+.46)
def dial(n,p,x,y,z,r,h,c,a=0):
    g=empty(n,(x,y,z),p)
    cyl('Collar',g,brass,(0,0,.003),r*1.16,.018,.004)
    cyl('Knurled',g,c,(0,0,h*.5+.006),r,h,.007,k=32)
    for j in range(16):
        b=tau*j/16
        rod('Grip',g,c,(r*cos(b),r*sin(b),.014),(r*cos(b),r*sin(b),h-.003),r*.055,k=6)
    plate('Dial mark',g,cream,0,r*.58,h+.006,r*.14,r*.66,.003,.003,.001)
    g.rotation_euler.z=a
    return g

def deck():
    root=empty('Turntable')
    h=empty('Chassis',p=root)
    tray=plate('Lower pan',h,wood,0,0,.069,1.59,1.17,.082,.122,.021)
    for x in (-.66,.66):
        for y in (-.445,.445):
            foot=cyl('Foot',h,rubber,(x,y,.022),.073,.044,.008)
            verify_overlap(tray,foot)
    body=plate('Outer enamel',h,sunset,0,0,.138,1.66,1.22,.101,.124,.024)
    verify_overlap(body,tray)
    trim('Gold seam',h,brass,0,0,.119,1.662,1.221,.124,.006)
    top=plate('Cream crown',h,ivory,0,0,.186,1.628,1.19,.065,.118,.019)
    verify_overlap(body,top)
    z=hi(top)
    for x in (-.738,.738):
        for y in (-.523,.523):screw(h,(x,y,z))
    panel('Nameplate',h,brass,0,-.61,.148,.49,.046,.01,.015)
    label('Letterpress',h,ink,(0,-.616,.147),'B A Y    /    S T E R E O    •    3 3',.027,front)
    x,y=-.185,.029
    bearing=cyl('Main bearing',h,rubber,(x,y,.227),.541,.031,.006,k=96)
    verify_overlap(top,bearing)
    g=empty('Platter',(x,y,0),root)
    platter=cyl('Rim',g,alloy,(0,0,.246),.529,.032,.005,k=128)
    verify_overlap(platter,bearing)
    cyl('Slipmat',g,black,(0,0,.266),.521,.016,.003,k=128)
    for i in range(64):
        a=tau*i/64
        plate('Strobe',g,rubber,.522*cos(a),.522*sin(a),.261,.007,.019,.003,.002,.0008,a)
    v=empty('Vinyl',p=g)
    cyl('Twelve inch',v,disc,(0,0,.278),.507,.012,.003,k=144)
    for j in range(19):
        r=.20+j*.0159
        ring('Groove',v,groove,(0,0,.2836),r,.0018 if j%5==0 else .00094,k=128,seg=5)
    cyl('B side',v,sunset,(0,0,.284),.182,.003,.001,k=96)
    ring('Label border',v,ivory,(0,0,.2855),.167,.003,k=72)
    cyl('Golden sun',v,gold,(0,.032,.286),.073,.002,.0004,k=48)
    for i in range(3):
        plate('Swell',v,cream,0,.013-i*.021,.287,.249-i*.016,.011,.003,.005,.0006)
    label('B side type',v,ivory,(0,-.088,.286),'HARBOR',.043)
    label('Press code',v,paper,(0,-.125,.286),'# 024',.017)
    cyl('Spindle',h,alloy,(x,y,.302),.021,.04,.008)
    base=empty('ArmBase',(.545,.291,0),root)
    socket=cyl('Housing',base,ink,(0,0,.229),.136,.035,.007)
    verify_overlap(top,socket)
    cyl('Azimuth',base,brass,(0,0,.261),.117,.042,.006)
    post=cyl('Pivot',base,alloy,(0,0,.299),.085,.055,.007)
    swing=empty('ArmSwing',(.545,.291,.349),root)
    yoke=cyl('Yoke',swing,jade,(0,0,-.014),.099,.056,.008)
    verify_overlap(post,yoke)
    arm=empty('ArmLift',p=swing)
    rod('Tail',arm,alloy,(0,-.018,0),(0,.215,0),.026)
    rod('Counterweight',arm,black,(0,.112,0),(0,.209,0),.065)
    for j in range(4):ring('Tail trim',arm,brass if j==0 else alloy,(0,.132+j*.02,0),.065,.003,axis=front)
    tube=cable('S arm',arm,alloy,[(0,0,0),(-.048,-.205,0),(-.104,-.326,0),(-.238,-.407,0),(-.289,-.427,0)],.024)
    verify_overlap(tube,yoke)
    cyl('Fulcrum',arm,jade,(0,0,.017),.077,.059,.009)
    cyl('Pivot top',arm,brass,(0,0,.048),.044,.012,.004)
    plate('Slot',arm,line,0,0,.054,.058,.009,.003,.004,.001,.43)
    cart=empty('Cartridge',(-.305,-.437,0),arm)
    head=plate('Headshell',cart,ink,0,0,-.001,.167,.097,.051,.027,.01,.4)
    verify_overlap(tube,head)
    needle=plate('Stylus holder',cart,sunset,-.012,-.006,-.028,.109,.075,.029,.013,.006,.4)
    verify_overlap(head,needle)
    stylus=empty('Stylus',(-.019,-.010,-.037),cart)
    point=rod('Diamond stylus',stylus,alloy,(0,0,0),(-.021,-.008,-.028),.007,.001)
    verify_overlap(needle,point)
    for i in (-1,0,1):
        plate('Grip rib',cart,brass,i*.02,i*.008,.025,.006,.055,.004,.002,.0007,.4)
    rod('Cue finger',cart,alloy,(-.01,-.035,0),(.01,-.119,.019),.009)
    u=empty('DeckControls',p=root)
    plate('Controls inlay',u,jade,.567,-.191,z,.345,.641,.022,.066,.008)
    label('Speed',u,cream,(.568,.068,.23),'S P E E D',.035)
    dial('Pitch',u,.567,-.087,.225,.091,.078,ink,-.3)
    for i in range(13):
        a=-2.34+4.68*i/12
        plate('Ticks',u,paper,.567-.125*sin(a),-.087+.125*cos(a),.230,.006,.018,.003,.002,.001,a)
    for i in range(2):
        x=.492+i*.149
        g=empty(['RPM33','RPM45'][i],(x,-.278,.233),u)
        plate('Speed key',g,[mint,ivory][i],0,0,.012,.129,.084,.04,.022,.012)
        label('RPM',g,ink,(0,0,.033),['33','45'][i],.052)
    st=empty('StartStop',(.567,-.412,.238),u)
    plate('Play key',st,tangerine,0,0,.01,.268,.101,.049,.028,.014)
    label('Legend',st,cream,(0,0,.035),'PLAY',.054)
    cyl('Pilot',u,on,(.383,.5,z),.016,.02)
    return root

def pedals():
    root=empty('Pedals')
    for i,(name,c,legend) in enumerate(zip(['Delay','Reverb','Compressor','Drive'],[mint,lilac,gold,sunset],['DELAY','REVERB','COMP','DRIVE'])):
        p=empty(name,((i-1.5)*.404,0,0),root)
        base=plate('Boot',p,rubber,0,0,.022,.34,.543,.044,.049,.01)
        body=plate('Powder coat',p,c,0,0,.075,.357,.557,.092,.053,.019)
        verify_overlap(base,body)
        face=plate('Inset',p,c,0,0,.121,.313,.516,.018,.037,.008)
        verify_overlap(body,face)
        t=hi(face)
        trim('Piping',p,ivory,0,0,t,.302,.502,.042,.0025)
        for s in (-1,1):
            rod('Jack',p,alloy,(s*.165,.097,.071),(s*.188,.097,.071),.032,k=8)
            rod('Bore',p,rubber,(s*.186,.097,.071),(s*.19,.097,.071),.019)
            screw(p,(s*.117,-.216,t),.01)
        plate('Legend strip',p,ink,0,-.035,t,.273,.062,.01,.016,.004)
        label('Effect type',p,ivory,(0,-.035,t+.006),legend,.048)
        for j in range([2,3,2,1][i]):
            x=[[-.068,.068],[-.091,0,.091],[-.074,.074],[0]][i][j]
            d=dial(name+'Knob'+str(j+1),p,x,.164,t-.004,[.045,.034,.044,.061][i],.053,ink if i!=1 else ivory,[.63,-1.2,.24,1.22][i]-.96*j)
            verify_overlap(face,d.children[0],limit=.001)
        if i==0:
            for j in range(3):
                ring('Echo',p,jade,((j-1)*.069,.046,t),.038-j*.006,.005)
        elif i==1:
            for j in range(3):
                wire('Wave',p,cream,[(-.106+.212*k/28,.021+j*.027+.011*sin(k*.44),t) for k in range(29)],.005)
        elif i==2:
            plate('Meter',p,ink,0,.042,t,.242,.086,.011,.02,.004)
            for j in range(8):
                plate('VU',p,[mint,mint,mint,mint,gold,gold,sunset,sunset][j],(j-3.5)*.026,.042,t+.006,.017,.046,.004,.004,.001)
        else:
            for s in (-1,1):
                wire('Bolt',p,ivory,[(s*x,y,t+.002) for x,y in [(.122,.162),(.087,.088),(.123,.101),(.075,.024)]],.009)
            for j in range(5):
                plate('Grille',p,line,(j-2)*.026,.035,t,.016,.049,.005,.007,.001)
        collar=cyl('Hex nut',p,brass,(0,-.186,t+.006),.064,.027,.004,k=6)
        verify_overlap(collar,face)
        g=empty(name+'Switch',(0,-.186,t+.012),p)
        shaft=cyl('Switch shaft',g,alloy,(0,0,.015),.034,.045,.005)
        verify_overlap(collar,shaft)
        cap=cyl('Stomp',g,alloy,(0,0,.043),.052,.023,.007)
        ring('Lip',g,cream,(0,0,.054),.038,.0025)
        verify_overlap(shaft,cap)
        cyl('Lens',p,ink,(-.104,-.14,t),.021,.017)
        ball('Status',p,[on,glow,on,red][i],(-.104,-.14,t+.008),.014)
    return root

def audit_all():
    meshes=[o for o in S.objects if o.type=='MESH']
    for o in meshes:
        assert not any(o.rotation_euler) and tuple(o.scale)==(1,1,1),o.name
    print('Audit passed:',len(meshes),'meshes.',len(joins),'joint checks.')
def batch(root):
    # Merge only static meshes sharing one pivot. Preserve all material slots and UV sets.
    buckets=defaultdict(list)
    for o in root.children_recursive:
        if o.type=='MESH':
            buckets[o.parent].append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for g,group in buckets.items():
        if len(group)<2:continue
        for o in group:o.select_set(True)
        t=group[0]
        bpy.context.view_layer.objects.active=t
        bpy.ops.object.join()
        t.name=g.name+'_Geometry'
        t.select_set(False)
def export(root,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in [root]+list(root.children_recursive):
        o.select_set(True)
    bpy.context.view_layer.objects.active=root
    bpy.ops.export_scene.gltf(filepath=str(HERE/(name+'.glb')),export_format='GLB',use_selection=True,export_lights=False,export_cameras=False,export_yup=True,export_extras=True,export_animations=False,export_materials='EXPORT')
    bpy.ops.object.select_all(action='DESELECT')

def monitor(p,x,y,z):
    g=empty('Monitor_L' if x<0 else 'Monitor_R',(x,y,z),p)
    foot=plate('Speaker feet',g,rubber,0,0,.034,.525,.376,.068,.052,.012)
    cab=plate('Walnut cabinet',g,wood,0,0,.5,.588,.419,.89,.065,.05)
    verify_overlap(foot,cab)
    frontplate=panel('Baffle',g,ivory,0,-.205,.5,.558,.844,.055,.074,.012)
    verify_overlap(cab,frontplate,1)
    for z,r in [(.381,.234),(.773,.111)]:
        mount=cyl('Mount',g,ink,(0,-.238,z),r,.046,.008,front,56)
        verify_overlap(frontplate,mount,1)
        ring('Gasket',g,brass,(0,-.258,z),r*.94,.009,front,64)
        lathe('Cone',g,rubber,(0,-.26,z),[(r*.88,-.007),(r*.862,.01),(r*.76,.016),(r*.35,-.019)],front,k=56)
        ring('Suspension',g,black,(0,-.266,z),r*.74,r*.079,front,56)
        ball('Dome',g,brass if r<.15 else black,(0,-.25,z),(r*.37,r*.37,r*.26),front,k=36)
    cyl('Power LED',g,on,(.188,-.234,.824),.014,.012,.003,front)
    panel('Bass port',g,ink,0,-.234,.127,.254,.036,.012,.017)
    g.rotation_euler.z=.148 if x<0 else -.148
def radio(p,pos):
    g=empty('Receiver',pos,p)
    plate('Amp base',g,rubber,0,0,.024,1.225,.39,.048,.04,.008)
    plate('Amp top',g,oak,0,0,.247,1.3,.406,.417,.067,.035)
    panel('Front panel',g,ivory,0,-.208,.242,1.25,.367,.034,.043)
    for x in (-.234,.234):
        panel('Escutcheon',g,brass,x,-.226,.291,.412,.199,.024,.038)
        panel('Meter well',g,ink,x,-.242,.291,.385,.173,.013,.026)
        panel('Meter glass',g,glow,x,-.249,.291,.367,.157,.01,.025)
        for j in range(17):
            a=(j-8)*.098
            r=.191
            d=.02 if j%4==0 else .011
            rod('Scale',g,sunset if j>12 else line,(x+r*sin(a),-.256,.149+r*cos(a)),(x+(r+d)*sin(a),-.256,.149+(r+d)*cos(a)),.003,k=6)
        rod('Gauge',g,line,(x,-.259,.22),(x+(.068 if x<0 else -.043),-.259,.343),.005)
        label('Meter type',g,line,(x,-.258,.262),'VU',.037,front)
    for x in (-.518,.518):
        cyl('Dial rim',g,brass,(x,-.234,.234),.079,.039,.007,front)
        cyl('Dial',g,ink,(x,-.265,.234),.064,.055,.007,front)
        panel('Marker',g,ivory,x,-.294,.27,.007,.037,.002)
    for j in range(7):
        panel('Input select',g,[jade,mint,ivory,ivory,ivory,tangerine,sunset][j],(j-3)*.112,-.24,.134,.092,.067,.052,.014)
    for i in range(21):
        plate('Vent',g,line,(i-10)*.042,0,.456,.019,.226,.003,.009,.001)
def lamp(p,pos):
    g=empty('DeskLight',pos,p)
    base=cyl('Lamp foot',g,jade,(0,0,.041),.178,.082,.021,k=56)
    ring('Brass foot',g,brass,(0,0,.048),.177,.005)
    cyl('Power switch',g,gold,(.08,-.064,.087),.022,.025,.005)
    stem=cable('Gooseneck',g,brass,[(0,0,.058),(-.061,0,.186),(-.121,.071,.813),(-.048,.05,1.025),(.157,-.039,1.076),(.253,-.093,.907)],.026)
    verify_overlap(stem,base)
    shade=lathe('Spun metal hood',g,tangerine,(.256,-.093,.918),[(.03,.042),(.08,.035),(.092,-.042),(.151,-.082),(.226,-.153),(.28,-.242),(.29,-.274),(.29,-.296),(.276,-.299),(.263,-.249),(.17,-.13),(.075,-.083),(.03,-.072)],k=64,loop=True)
    verify_overlap(shade,stem)
    ring('Shade lip',g,brass,(.256,-.093,.618),.283,.013,k=64)
    cyl('Diffuser',g,glow,(.256,-.093,.629),.274,.016,.005,k=56)
    ball('Frosted bulb',g,glow,(.256,-.093,.633),.085)
def plant(p,pos,s=1):
    g=empty('Sea fig',pos,p)
    lathe('Ceramic',g,paper,(0,0,0),[(.128*s,0),(.148*s,.024*s),(.176*s,.216*s),(.181*s,.266*s),(.165*s,.27*s)],k=36)
    ring('Glazed rim',g,mint,(0,0,.232*s),.175*s,.013*s)
    cyl('Soil',g,line,(0,0,.27*s),.164*s,.006*s)
    for j in range(17):
        a=j*2.4
        v=V((cos(a),sin(a),0))
        left=V((-sin(a),cos(a),0))
        h=random.uniform(.21,.66)
        reach=.485-h*.47
        q=(v*reach*.39+V((0,0,.26+h*.63)))*s
        rod('Leaf stem',g,jade,(0,0,.24*s),q,.007*s,k=7)
        rows=[]
        for l in range(10):
            t=l/9
            center=q+v*t*reach*.91*s+V((0,0,(.58*h*t-.19*t*t)*s))
            w=.083*(sin(pi*t)**.6+.001)*s
            rows.append([center+left*w*a+V((0,0,w*.36*(1-abs(a)))) for a in (-1,-.5,0,.5,1)])
        f=[]
        for i in range(len(rows)-1):
            for j1 in range(4):
                k=i*5+j1
                f.append((k,k+5,k+6,k+1))
        finish('Foliage',[t for r in rows for t in r],f,[mint,jade,leaf,leaf2][j%4],g,True)
        wire('Midrib',g,leaf2,[row[2] for row in rows],.003*s,k=5)
leaf=mat('Pothos','3fa951',.54)
leaf2=mat('Sea grape','98cd51',.56)
def workstation(studio):
    desk=empty('Desk',p=studio)
    top=plate('Hardwood counter',desk,oak,0,-.043,.912,4.33,2.042,.146,.179,.042)
    trim('Table inlay',desk,pine,0,-.043,.914,4.333,2.048,.18,.009)
    apron=plate('Apron',desk,wood,0,-.043,.79,4.081,1.846,.158,.145,.026)
    verify_overlap(apron,top)
    for x in (-1.77,1.77):
        for y in (-.75,.63):
            leg=rod('Leg',desk,wood,(x*1.07,y*1.07,-.01),(x,y,lo(apron)+.033),.071,.108)
            verify_overlap(leg,apron)
            verify_overlap(leg,floor)
            rod('Shoe',desk,brass,(x*1.07,y*1.07,-.007),(x*1.065,y*1.065,.106),.073,.079)
    for x in (-1.286,0,1.286):
        panel('Drawer',desk,oak,x,-.971,.782,1.252,.126,.04,.031)
        panel('Handle',desk,brass,x,-1.006,.782,.282,.033,.05,.013)
    z=hi(top)
    mat=plate('Writing mat',desk,leather,0,-.216,z+.012,3.871,1.559,.028,.127,.009)
    verify_overlap(mat,top,limit=.001)
    trim('Leather welt',desk,hide,0,-.216,z+.026,3.852,1.548,.124,.005)
    trim('Thread',desk,pine,0,-.216,z+.026,3.776,1.472,.11,.0019)
    t=hi(mat)
    turn.parent=studio
    turn.location=(-.754,-.254,t)
    turn.rotation_euler.z=-.038
    fx.parent=studio
    fx.location=(.956,-.564,t)
    aux=empty('Accessories',p=studio)
    for x in (-1.464,1.583):monitor(aux,x,.686,t)
    radio(aux,(.761,.132,t))
    lamp(aux,(-1.979,-.028,z))
    plant(aux,(-1.454,.667,t+.945),.78)
    for i,c in enumerate([mint,lilac,gold,sunset]):
        x=.956+(i-1.5)*.404
        cable('Patch',aux,c,[(x,-.297,t+.079),(x,-.242,t+.079),(x-.033,-.196,t+.033),(x-.158,-.138,t+.022),(min(x-.192,1.24),.086,t+.065)],.012)
        rod('Ferrule',aux,alloy,(x,-.229,t+.079),(x,-.31,t+.079),.023)
    cable('RCA',aux,tangerine,[(-1.543,-.71,t+.102),(-1.744,-.714,t+.108),(-1.862,-.382,t+.027),(-1.735,.321,t+.035),(-1.656,.558,t+.09)],.017)
    for i,c in enumerate([paper,sunset,ink]):
        plate('Sleeve',aux,c,-.608,.662,t+.018+i*.025,.702,.581,.025,.015,.004,.045*i)
    cyl('Spare LP',aux,disc,(-.603,.678,t+.095),.279,.009,.002,k=72)
    cyl('Mint die cut',aux,mint,(-.603,.678,t+.102),.086,.005,k=48)
    m=empty('Coffee',(1.708,.018,t),aux)
    cyl('Coaster',m,hide,(0,0,.009),.167,.021,.008)
    lathe('Cup',m,ivory,(0,0,.017),[(.085,0),(.106,.012),(.117,.046),(.122,.227),(.117,.233),(.106,.227),(.104,.083),(.089,.022)],k=48,loop=True)
    cyl('Coffee',m,line,(0,0,.223),.105,.006)
    ring('Lip',m,sunset,(0,0,.248),.116,.006)
    ring('Ear',m,ivory,(.121,0,.145),.067,.018,front)
    cyl('Sun motif',m,sunset,(0,-.117,.14),.043,.007,.003,front)
    for i in range(3):panel('Waves',m,jade,0,-.122,.085-.012*i,.094,.007,.006,.003)
    return desk

def room(studio):
    p=empty('Room',p=studio)
    global floor
    floor=plate('Floor',p,wood,0,-.84,-.083,8.1,5.92,.166,.047)
    for i in range(18):
        plate('Floorboards',p,oak if i%3 else wood,0,1.652-.311*i,.001,8.035,.307,.016,.004,.003)
    lower=panel('Wainscot',p,wall,0,1.76,.643,8.08,1.316,.24,.02)
    verify_overlap(lower,floor)
    for d in (-1,1):
        panel('Plaster pier',p,wall,d*3.057,1.76,2.592,1.98,2.656,.24,.025)
        box('Side wall',p,wall,(d*3.958,-.699,2.01),(.18,5.11,4.065),.04)
    panel('Lintel',p,wall,0,1.767,3.717,4.26,.582,.258,.022)
    for i in range(33):
        panel('Tongue and groove',p,jade,(i-16)*.246,1.625,.654,.242,1.284,.066,.012,.004)
    sill=panel('Window seat',p,pine,0,1.536,hi(lower)+.031,4.595,.128,.583,.04,.022)
    verify_overlap(sill,lower)
    panel('Chair rail',p,wood,0,1.543,1.21,8.035,.124,.126,.027)
    crown=panel('Header',p,oak,0,1.584,3.412,4.356,.162,.258,.064)
    for x in (-2.079,-1.083,1.083,2.079):
        b=hi(sill)-.025
        t=lo(crown)+.025
        rail=panel('Frame',p,oak if abs(x)>2 else pine,x,1.681,(b+t)/2,.155 if abs(x)>2 else .062,t-b,.271,.018)
        verify_overlap(rail,sill)
        verify_overlap(rail,crown)
        panel('Golden edge',p,pine,x,1.538,(b+t)/2,.049,t-b,.026,.012)
    panel('Transom',p,pine,0,1.677,2.793,4.192,.058,.195,.013)
    for d in (-1,1):
        for i in range(7):
            x=d*(2.012+i*.056)
            z=1.413+.047*cos(i*1.85)
            panel('Drapes',p,suede if i%4!=1 else linen,x,1.414+(i%2)*.103,(3.56+z)*.5,.091,3.56-z,.154,.044,.025)
    plate('Woven rug',p,linen,0,-.429,.021,6.18,3.944,.033,.373,.012)
    for i,c in enumerate([jade,sunset,jade]):
        trim('Rug hems',p,c,0,-.429,.038,5.93-.118*i,3.69-.118*i,.335,.017)
    return p
def covers(p,x,y,z,r,c):
    panel('Sleeve',p,ivory,x,y,z,r*2.33,r*2.33,.051,.032)
    panel('Print',p,c,x,y-.031,z,r*2.106,r*2.106,.017,.016)
    cyl('Sun',p,gold,(x,y-.039,z+r*.148),r*.546,.007,.003,front)
    for j in range(4):
        panel('Horizon',p,cream if j%2 else ink,x,y-.045,z-r*(.054+j*.173),r*(1.69-.09*j),r*.084,.007,.012)
def furnish(studio):
    p=empty('Furniture',p=studio)
    g=empty('Vinyl library',(-2.909,.878,0),p)
    cabinet=plate('Record case',g,wood,0,0,.649,1.206,.633,1.153,.061,.024)
    for x in (-.464,.464):
        foot=rod('Cabinet shoe',g,brass,(x,-.242,-.01),(x,-.242,.112),.046)
        verify_overlap(cabinet,foot)
        verify_overlap(floor,foot)
    for z in (.366,.917):
        panel('Shadow',g,line,0,-.314,z,1.11,.496,.021,.02)
        for j in range(26):
            x=(j-12.5)*.041
            h=random.uniform(.385,.472)
            y=-.357-random.uniform(0,.04)
            panel('LP sleeve',g,random.choice(book_mats),x,y,z-.238+h*.5,.039,h,.139,.007)
            if j%3:
                panel('Index',g,ivory,x,y-.07,z-.169,.021,.071,.004,.002)
        panel('Shelf',g,oak,0,-.334,z+.284,1.215,.064,.302,.022)
    plant(g,(-.151,-.07,1.246),1.35)
    covers(g,.296,-.194,1.555,.267,jade)
    g.rotation_euler.z=.163
    for i,(x,z,r) in enumerate([(-2.94,2.482,.355),(-3.539,2.144,.154),(2.973,2.488,.327),(3.559,2.244,.174)]):
        cyl('Gold record',p,disc,(x,1.599,z),r,.055,.009,front,64)
        ring('LP band',p,groove,(x,1.571,z),r*.812,.005,front,64)
        cyl('Label',p,[sunset,mint,gold,lilac][i],(x,1.566,z),r*.382,.011,.004,front)
        cyl('Pin',p,ivory,(x,1.557,z),r*.056,.015,.003,front)
    # Tailored armchair
    g=empty('Lounge',(2.856,.286,0),p)
    bottom=plate('Sofa base',g,wood,0,0,.297,1.25,1.11,.231,.158,.046)
    for x in (-.494,.494):
        for y in (-.362,.359):
            leg=rod('Sofa leg',g,wood,(x*1.11,y*1.14,-.012),(x,y,.251),.064,.077)
            verify_overlap(leg,bottom)
            verify_overlap(leg,floor)
    seat=plate('Seat cushion',g,suede,0,-.097,.521,1.126,.933,.302,.144,.127)
    verify_overlap(seat,bottom)
    trim('Seat cord',g,gold,0,-.097,.53,1.128,.936,.144,.006)
    back=panel('Tucked back',g,suede,0,.392,.883,1.266,1.151,.359,.224,.149)
    verify_overlap(back,seat,1)
    for x in (-.347,0,.347):cyl('Tuft',g,hide,(x,.206,1.166),.036,.022,.009,front)
    for d in (-1,1):
        plate('Arm cushion',g,suede,d*.573,-.061,.616,.239,1.035,.613,.118,.108)
    cushion=empty('Striped pillow',(.128,-.03,.929),g)
    panel('Pillow',cushion,linen,0,0,0,.619,.603,.262,.137,.121)
    for i in (-1,0,1):
        panel('Stripes',cushion,jade,0,-.131,.073*i,.418,.053,.009,.02)
    cushion.rotation_euler=(rad(-14),rad(-12),rad(11))
    g.rotation_euler.z=-.466
    plant(p,(3.638,1.317,.012),2.15)
    plant(p,(-3.453,-.644,.014),1.725)
    # Translucent bottles catch the light on the windowsill.
    for i,(x,r,h) in enumerate([(-1.781,.105,.388),(-1.516,.078,.278),(1.814,.084,.329)]):
        lathe('Sea glass',p,glass,(x,1.386,1.394),[(r*.76,0),(r,.028),(r,h*.59),(r*.36,h*.759),(r*.36,h),(r*.44,h+.016),(r*.23,h+.016),(r*.21,h*.724),(r*.84,h*.556),(r*.85,.044)],loop=True)
        cyl('Cork',p,oak,(x,1.386,1.411+h),r*.26,.042)
def bay(studio):
    g=empty('Bay',p=studio)
    sky=mat('High sky','56c5ff',.85,0,.76)
    sea=mat('Sea','16b6cb',.42,.12,.29)
    snow=mat('Cloud','fff5d5',.84,0,.77)
    far=mat('Haze','6ab7ca',.75,0,.38)
    foam=mat('Surf','88f8e6',.71,0,.51)
    warm=mat('Evening sun','ffbe45',.78,0,1.65)
    rock=mat('Limestone','efa965',.72)
    roof=mat('Tile roofs','e7592d',.62)
    panel('Sky',g,sky,0,4.238,2.114,9.244,4.675,.142,.062)
    water=plate('Ocean',g,sea,0,3,1.178,8.911,2.968,.08,.051,.018)
    z=hi(water)
    cyl('Sun',g,warm,(.459,4.064,1.663),.347,.031,.01,front,72)
    for x,z0,s in [(-1.473,1.842,.95),(1.694,1.903,.725),(-.365,1.693,.541)]:
        for j in range(5):
            ball('Cloud',g,snow,(x+(j-2)*s*.206,3.976-.031*j,z0+s*(.102 if j==2 else .012)),(.221*s,.138*s,(.186 if j==2 else .117)*s),k=22)
    for i in range(11):
        x=(i-5)*.636
        h=.102 if abs(x)<.83 else random.uniform(.239,.478)
        ball('Distant bluffs',g,far,(x,3.852,1.113),(.742,.176,h))
    for i in range(98):
        x=random.uniform(-3.27,3.25)
        y=random.uniform(1.945,3.712)
        c=glow if abs(x-.432)<.295 and y>2.982 else foam
        plate('Whitecap',g,c,x,y,z+.004,random.uniform(.055,.313),.015,.009,.006,.002)
    for d in (-1,1):
        for j in range(7):
            x=d*((1.276 if d>0 else .882)+j*.288)
            y=3.243-.057*j
            island=ball('Cliffs',g,rock,(x,y,z-.056),(.437,.444,.208+j*.037),k=16)
            verify_overlap(island,water)
            ball('Green cape',g,leaf2,(x,y,z+.036),(.441,.47,.155+j*.037),k=16)
            for i in range(3):
                ball('Scrub',g,leaf if i%2 else leaf2,(x+i*.082,y-.254,z+.163+j*.032),(.156,.153,.126),k=12)
            if d==1:
                for i in range(2):
                    xx=x-.084+.167*i
                    zz=z+.128+j*.03
                    hh=random.uniform(.14,.409)
                    house=panel('Harbor house',g,random.choice([ivory,paper,cream,tangerine]),xx,y-.161,zz+hh/2,.176,hh,.158,.01)
                    plate('Roof',g,roof,xx,y-.161,zz+hh,.199,.194,.04,.012,.006)
                    for a in (-1,1):panel('Window',g,jade,xx+a*.037,y-.246,zz+hh-.065,.032,.044,.011,.005)
    x,y=-.912,3.08
    lathe('Lighthouse',g,cream,(x,y,z),[(.172,.012),(.166,.145),(.094,.707)],k=18)
    for i in range(2):
        h=.296+i*.224
        r=.153-i*.026
        rod('Signal stripe',g,sunset,(x,y,z+h),(x,y,z+h+.097),r,r-.013,k=18)
    cyl('Lantern gallery',g,ink,(x,y,z+.707),.147,.045,.008)
    cyl('Lantern',g,glow,(x,y,z+.782),.088,.133,.003,k=12)
    rod('Beacon roof',g,sunset,(x,y,z+.856),(x,y,z+.963),.136,.022,k=18)
    cyl('Beacon',g,brass,(x,y,z+.971),.011,.097)
    for i in range(6):
        a=i*tau/6
        cyl('Frame',g,ink,(x+.085*cos(a),y+.085*sin(a),z+.782),.006,.136,k=8)
    panel('Lantern door',g,jade,x,y-.164,z+.246,.047,.084,.012,.02)
    for j in range(3):
        x1,y1,z1=[(-.139,3.961,1.842),(-.29,3.938,1.989),(-.497,3.982,1.853)][j]
        for d in (-1,1):
            cable('Gull',g,jade,[(x1,y1,z1),(x1+.051*d,y1,z1+.043),(x1+.113*d,y1,z1+.041)],.008)
    for x,y,s in [(-.308,2.631,1),(.848,3.11,.59)]:
        ball('Hull',g,sunset,(x,y,z+.021),(.159*s,.053*s,.039*s))
        rod('Mast',g,ink,(x,y,z+.012),(x,y,z+.343*s),.005)
        for d in (-1,1):
            finish('Sail',[(x+d*.009,y,z+.071*s),(x+d*.138*s,y,z+.071*s),(x+d*.009,y,z+(.33 if d<0 else .265)*s)],[(0,2,1) if d<0 else (0,1,2)],snow if d<0 else gold,g)
    return g

def look(o,at):
    o.rotation_euler=(V(at)-o.location).to_track_quat('-Z','Y').to_euler()
def light(n,pos,at,col,watts,size,kind='AREA'):
    a=bpy.data.lights.new(n,kind)
    o=bpy.data.objects.new(n,a)
    S.collection.objects.link(o)
    o.location=pos
    a.color=rgb(col)[:3]
    a.energy=watts
    if kind=='AREA':a.shape='DISK';a.size=size
    if kind=='POINT':a.shadow_soft_size=size
    if kind=='SUN':a.angle=size
    look(o,at)
    return o
def camera(n,pos,at,fov):
    c=bpy.data.cameras.new(n)
    o=bpy.data.objects.new(n,c)
    S.collection.objects.link(o)
    o.location=pos
    c.lens=36/(2*math.tan(rad(fov/2)))
    c.clip_start=.02
    c.clip_end=100
    look(o,at)
    return o
def render(name):
    S.render.filepath=str(HERE/(name+'.png'))
    bpy.ops.render.render(write_still=True)
turn=deck()
fx=pedals()
studio=empty('Studio')
room(studio)
bay(studio)
furnish(studio)
workstation(studio)
light('Window key',(-1.663,1.209,3.11),(.35,-.45,.852),'ffdeb0',146,2.143)
light('Softbox',(1.1,-2.62,4.06),(0,0,.938),'fff4e5',158,3.25)
light('Warm bounce',(-3.416,-1.95,2.483),(-.45,.16,1.582),'ffe1c0',66,2.54)
light('Rim',(2.967,.315,3.194),(1,-.518,1.259),'d5faff',87,1.761)
light('Lamp',(-1.762,-.123,1.522),(-1.52,0,.946),'ffb349',11,.103,'POINT')
light('Sunlight',(-3,2.32,4.2),(.4,-.2,.696),'ffdd9c',4.7,.065,'SUN')
main=camera('Main',(.33,-5.55,4.35),(0,0,1.42),50)
S.camera=main
close=camera('Hero close',(-.237,-2.964,4.745),(.018,-.254,1.226),51)
audit_all()
bpy.context.view_layer.update()
if 'proof' in args:
    render('proof')
else:
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE/'studio.blend'))
    batch(studio)
    export(studio,'studio')
    for o,n in [(turn,'turntable'),(fx,'pedals')]:
        pos=o.location.copy()
        rot=o.rotation_euler.copy()
        o.parent=None
        o.location=(0,0,0)
        o.rotation_euler=(0,0,0)
        bpy.context.view_layer.update()
        export(o,n)
        o.parent=studio
        o.location=pos
        o.rotation_euler=rot
    bpy.context.view_layer.update()
    if 'export' not in args:
        render('preview')
        S.camera=close
        S.cycles.samples=14
        render('detail')
