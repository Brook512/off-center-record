# -*- coding: utf-8 -*-
# Coastline • handheld sampler, v2. Coordinates in dial divisions, 100 divisions = 1 blender unit.
# Connection map (joint -> joint : minimum overlap, divisions). Manufacturing relief is deliberate.
# Lower chassis top 39 -> upper deck underside 34: 5 Z. Feet -> lower chassis base: 2 Z.
# All wells through deck -> chassis top -> well linings: 2 Z. Display rim -> glass: 2 Z.
# Display engraving -> glass, lanes -> engraving, cursor -> glass: >=.51 Z each.
# Keys/knob/transport/cassette/sticker/VU collars -> deck or well: >=1 Z. Caps -> collars: >=1 Z.
# Screws -> seats, grilles -> face, plug -> shoulder, cable -> plug core: >=1 in contact axis.
# Deck flanks -> protective rails: 8 X. Jack -> deck: 10 Y. Cable segments overlap at ferrules.
# Ink, silkscreen, digital glyphs and light accents -> substrate: >=.51 Z.
# Cart bottoms -> slot linings: 1 Z. Color shell -> cart foot: 3 Z. Label, pattern -> shell: 1 Z.
# Instrument feet -> shell: >=1 Z. Snare, congas -> hoops -> lugs, membranes: >=1 Z.
# Bass body -> neck -> head -> tuners: >=1 along neck. Pickups and strings -> body/neck: >=.51 Z.
# Piano keys -> frame, black keys -> keys, switches -> header: >=1 Z.
# Horn tubing -> bells, bypass loop, valves -> stems, stops: >=1 in contact axis.
# Tape -> wells, reel spindles -> tape wells, teeth -> hubs, cards -> deck/previous leaf: >=1 Z.
# Bottom backdrop and studio lighting are outside the export hierarchy.
import bpy, bmesh, sys, json, math, time, os, struct
from math import sin,cos,pi,tau,sqrt,atan2
from pathlib import Path
from mathutils import Vector as V, Euler
from mathutils.geometry import delaunay_2d_cdt
from collections import defaultdict
OUT = Path(__file__).resolve().parent
args = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
S=bpy.context.scene
groups={}
def col(name):
    if name not in groups:
        c=bpy.data.collections.new(name); S.collection.children.link(c); groups[name]=c
    return groups[name]
C=col('01 • Assembly')
def srgb(h):
    def lin(a): return a/12.92 if a<.04045 else ((a+.055)/1.055)**2.4
    return tuple(lin(i/255) for i in bytes.fromhex(h))+(1.,)
M={}
def mat(name,h,rough=.34,metal=0,emit=0,coat=.12):
    m=bpy.data.materials.new(name); M[name]=m; m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF').inputs
    p['Base Color'].default_value=m.diffuse_color=srgb(h); p['Roughness'].default_value=rough
    p['Metallic'].default_value=metal;p['Coat Weight'].default_value=coat
    if name.startswith(('LCD','Print','Rubber')):
        p['Specular IOR Level'].default_value=.16
        p['Coat Weight'].default_value=0
        p['Roughness'].default_value=.47
    if emit:
        p['Emission Color'].default_value=srgb(h);p['Emission Strength'].default_value=emit
    return name
iv=mat('Vanilla • warm ABS','F5D0A5',.33)
rim=mat('Bone • polished trim','FFEBCC',.24)
edge=mat('Toffee • molded seams','B17B4A',.44)
base=mat('Biscuit • lower shell','E8B57C')
dark=mat('Rubber • black coffee','312531',.5)
coal=mat('Satin graphite','182932',.38,.23)
ink=mat('Print • blue black','0D3436',.51)
face=mat('LCD • idle','093332',.28,.21,.09)
light=mat('LCD • grid','376364',.45,.14,.22)
vio=mat('LCD • highlighted','392645',.33,.15,.17)
white=mat('LCD • ivory','FFF4D9',.28,.06,1.85)
orange=mat('LCD • mango','FF6605',.48,.04,.73)
lemon=mat('LCD • custard','FFDE71',.3,.06,1.3)
green=mat('LCD • mint','14EF78',.36,.06,1.18)
lilac=mat('LCD • lilac','E976FF',.34,.05,1.15)
latch=mat('Sea-salt green','78BB86')
jade=mat('Sea glass','52C79A')
blush=mat('Persimmon • keycap','DF4425',.41)
wine=mat('Oxblood • surround','7B251C')
pearl=mat('Ceramic','FFF1DC',.28)
chrome=mat('Brushed silver','DFDFE3',.26,.81)
gold=mat('Warm brass','FFAF2F',.24,.8)
gilt=mat('Pale gold','FFDB68',.2,.65)
bronze=mat('Vintage brass','AA5720',.29,.62)
yellow=mat('Lemon','FFB912',.3)
tanger=mat('Tangerine','FF770A')
sun=mat('Saffron','FFAC15')
hot=mat('Spiced orange','D7490D')
grass=mat('Pistachio','9CCD65')
purple=mat('Crocus','C76BE7')
plum=mat('Blackberry','713578')
rose=mat('Coral','F86A48')
wood=mat('Maple','DA742F',.29)
turq=mat('Beach glass','37C4AE',.3)
skye=mat('Clearwater','55C6F4')
sea=mat('Turquoise bay','009CA9')
pine=mat('Palm frond','176755')
fawn=mat('Sand','FFD785')
tape=mat('Smoke acrylic','68616C',.2,.32)
milk=mat('Ivory lettering','FFF0CB',.34,.01,.08)
def W(p): return V(((p[0]-836)*.01,(480-p[1])*.01,p[2]*.01))
ORIG={None:V((0,0,0))}; bounds={};joints=[];parts=[]
def empty(n,pos,par=None):
    o=bpy.data.objects.new(n,None);C.objects.link(o);o.empty_display_size=.12
    o.parent=par; ORIG[o]=W(pos);o.location=ORIG[o]-ORIG[par];return o
root=empty('Sampler',(836,480,0));par=root
def verify_bounds(o):
    vs=[v.co+ORIG[o] for v in o.data.vertices]
    q=[(min(c),max(c)) for c in zip(*vs)]
    b=[(836+100*q[0][0],836+100*q[0][1]),(480-100*q[1][1],480-100*q[1][0]),(100*q[2][0],100*q[2][1])]
    bounds[o]=b
    if 'verbose' in args: print(o.name,[(round(lo,2),round(hi,2)) for lo,hi in b])
    return b
def verify_overlap(a,b,ax=2,minimum=.499):
    ba,bb=bounds[a],bounds[b]
    d=[min(ba[j][1],bb[j][1])-max(ba[j][0],bb[j][0]) for j in range(3)]
    if min(d)<-.005 or d[ax]<minimum-.005: raise RuntimeError(f'Connection {a.name} vs {b.name}: {d} axis={ax}')
    joints.append((a.name,b.name,ax,d[ax]))
def top(o):return bounds[o][2][1]
def mid(o,k):return sum(bounds[o][k])*.5
def finalize(n,v,f,m,attach=None,ax=2,bevel=0,sharp=False):
    # Geometry baked directly at unit scale. Geometry centroid is the local mesh origin.
    verts=[W(q) for q in v];ctr=sum(verts,V())/len(verts)
    bm=bmesh.new();nodes=[bm.verts.new(p-ctr) for p in verts]
    for poly in f:bm.faces.new([nodes[i] for i in poly])
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    if bevel:
        bmesh.ops.bevel(bm,geom=list(bm.edges),offset=bevel*.01,segments=2,affect='EDGES',clamp_overlap=True)
        bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.normal_update()
    for poly in bm.faces:poly.smooth=True
    for e in bm.edges:
        if e.calc_face_angle(0.)>(.63 if sharp else 1.08):e.smooth=False
    me=bpy.data.meshes.new(n);bm.to_mesh(me);bm.free();me.update()
    o=bpy.data.objects.new(n,me);C.objects.link(o);ORIG[o]=ctr
    o.parent=par;o.location=ctr-ORIG[par];me.materials.append(M[m])
    parts.append(o);verify_bounds(o)
    if attach is not None:verify_overlap(o,attach,ax)
    return o
def xy(x,y,dx,dy,a=0):return x+dx*cos(a)-dy*sin(a),y+dx*sin(a)+dy*cos(a)
def rr(x,y,w,h,r,n=5,a=0):
    r=min(r,w*.4995,h*.4995)
    return [xy(x,y,sx*(w*.5-r)+r*cos(t),sy*(h*.5-r)+r*sin(t),a)
        for k,(sx,sy) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))) for j in range(n+1)
        for t in [(k+j/n)*pi*.5]]
def strip(f,i,j,n):
    f.extend([(i+t,i+(t+1)%n,j+(t+1)%n,j+t) for t in range(n)])
def block(n,x,y,w,h,l,u,r,m,attach=None,b=1.3,s=4,a=0,holes=None):
    assert u>l and r>0,(n,l,u,r)
    b=min(b,(u-l)*.47,r*.86,w*.4,h*.4)
    if b<.32:profile=[(0,l),(0,u)]
    else:
        q=3 if b>3 else (2 if b>1 else 1)
        profile=[(b*(1-sin(k*pi*.5/q)),l+b*(1-cos(k*pi*.5/q))) for k in range(q+1)]
        profile+=[(d,u+l-z) for d,z in reversed(profile)]
    v=[];f=[];caps=[[],[]]
    for idx,(cx,cy,ww,hh,rad,segs) in enumerate([(x,y,w,h,r,s)]+(holes or [])):
        num=4*(segs+1);off=len(v)
        for k,(d,z) in enumerate(profile):
            if idx:d=-d
            pts=rr(cx,cy,ww-2*d,hh-2*d,rad-d,segs,a)
            if not k:caps[0].append(list(range(len(v),len(v)+num)))
            if k==len(profile)-1:caps[1].append(list(range(len(v),len(v)+num)))
            v.extend((px,py,z) for px,py in pts)
            if k:strip(f,len(v)-2*num,len(v)-num,num)
    for polys in caps:
        if not holes:f.append(polys[0]);continue
        vid=sum(polys,[]);loc={a:i for i,a in enumerate(vid)}
        loops=[[loc[i] for i in poly] for poly in polys]
        out=delaunay_2d_cdt([V(v[i][:2]) for i in vid],[],loops,1,.0001)
        for tri,source in zip(out[2],out[5]):
            if len(source)==1 and source[0]==0:f.append([vid[out[3][i][0]] for i in tri])
    return finalize(n,v,f,m,attach)
def poly(n,p,l,u,m,attach=None,b=0):
    k=len(p);v=[(*q,z) for z in (l,u) for q in p];f=[range(k),range(k,2*k)]
    strip(f,0,k,k);return finalize(n,v,f,m,attach,bevel=b)
def loft(n,points,radii,m,attach=None,ax=2,s=12,closed=False):
    pts=list(map(V,points));v=[];f=[];e=None
    for k,P in enumerate(pts):
        A=pts[k-1] if k or closed else P
        B=pts[(k+1)%len(pts)] if k+1<len(pts) or closed else P
        D=(B-A).normalized()
        if e is None:e=V((0,0,1)) if abs(D.z)<.97 else V((1,0,0))
        e=(e-e.dot(D)*D).normalized();g=D.cross(e)
        v.extend(P+radii[k]*(e*cos(j*tau/s)+g*sin(j*tau/s)) for j in range(s))
        if k:strip(f,(k-1)*s,k*s,s)
    if closed:strip(f,(len(pts)-1)*s,0,s)
    else:f.extend((range(s),range(len(v)-s,len(v))))
    return finalize(n,v,f,m,attach,ax)
def rod(n,A,B,r,m,attach=None,ax=2,s=12,b=.28):
    A=V(A);B=V(B);t=(B-A).normalized();b=min(b,r*.48,(B-A).length*.41)
    if b<.2:return loft(n,[A,B],[r,r],m,attach,ax,s)
    return loft(n,[A,A+t*b,B-t*b,B],[r-b*.66,r,r,r-b*.66],m,attach,ax,s)
def cyl(n,x,y,r,l,u,m,attach=None,b=1.1,s=None):
    s=s or (48 if r>23 else (24 if r>6 else 14))
    b=min(r*.45,b,(u-l)*.47)
    if b<.44:return rod(n,(x,y,l),(x,y,u),r,m,attach,2,s,0)
    q=3 if b>2 else 2
    prof=[(r-b*(1-sin(i*pi*.5/q)),l+b*(1-cos(i*pi*.5/q))) for i in range(q+1)]
    prof+=[(rr,u+l-zz) for rr,zz in reversed(prof)]
    return loft(n,[(x,y,z) for _,z in prof],[r0 for r0,z in prof],m,attach,2,s)
def ring(n,x,y,z,r,d,m,attach=None,s=36):
    return loft(n,[(x+r*cos(i*tau/s),y+r*sin(i*tau/s),z) for i in range(s)],[d]*s,m,attach,2,8,True)
def tube(n,coords,r,m,attach=None,ax=2,s=10,q=5):
    p=list(map(V,coords));samples=[]
    for i in range(len(p)-1):
        a,b,c,d=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,len(p)-1)]
        for j in range(q):
            t=j/q;samples.append(.5*(2*b+t*(-a+c+t*(2*a-5*b+4*c-d+t*(-a+3*b-3*c+d)))))
    samples.append(p[-1])
    return loft(n,samples,[r]*len(samples),m,attach,ax,s)
def line(n,p1,p2,z,r,m,attach,ax=2):
    return rod(n,(*p1,z),(*p2,z),r,m,attach,ax,10,.24)
def screw(x,y,o,r=10):
    z=top(o)
    a=cyl('Countersink',x,y,r+1,z-1,z+1,bronze,o)
    h=cyl('Phillips • silver',x,y,r,z,z+6,chrome,a,2)
    for i in [0,1]:block('Cross recess',x,y,r*1.35,r*.32,z+5,z+6.35,1,dark,h,.27,2,a=.38+i*pi/2)
    return h
fontpath=next((p for p in ['C:/Windows/Fonts/Dengb.ttf','C:/Windows/Fonts/msyhbd.ttc','/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'] if os.path.isfile(p)),None)
if not fontpath:raise RuntimeError('Set fontpath to a CJK font before rebuilding the mesh lettering.')
font=bpy.data.fonts.load(fontpath)
def text(n,x,y,z,w,h,m,attach):
    cu=bpy.data.curves.new('Typeset','FONT');cu.font=font;cu.body=n;cu.size=1.;cu.resolution_u=3;cu.extrude=.022;cu.fill_mode='BOTH'
    tmp=bpy.data.objects.new('Typeset',cu);C.objects.link(tmp)
    me=tmp.to_mesh();vv=[v.co.copy() for v in me.vertices]
    lo=list(map(min,zip(*vv)));hi=list(map(max,zip(*vv)))
    coords=[(x+w*((q.x-lo[0])/(hi[0]-lo[0])-.5),y-h*((q.y-lo[1])/(hi[1]-lo[1])-.5),z+1.12*(q.z-lo[2])/(hi[2]-lo[2])-.65) for q in vv]
    f=[list(face.vertices) for face in me.polygons];tmp.to_mesh_clear()
    bpy.data.objects.remove(tmp,do_unlink=True);bpy.data.curves.remove(cu)
    return finalize('Print • '+n,coords,f,m,attach,sharp=True)

# 01 Chassis with true recessed compartments.
C=col('02 • Chassis')
main=block('Lower chassis',836,483,1610,862,4,39,76,base,b=12,s=12)
for x in (143,1529):
    for y in (129,842):cyl('Rubber foot',x,y,39,0,6,dark,main,2)
seam=block('Parting line',836,479,1605,857,36,42,72,edge,main,b=2,s=10)
xs=[404,621,839,1057,1274]
holes=[(171,748,205,254,33,8),(1512,724,211,197,31,8)]+[(x,743,211,293,31,8) for x in xs]
tray=block('Lower deck • cartridge bay',836,486,1606,842,39,65,70,iv,seam,2.65,12,holes=holes)
display=(851,328,984,401,36,10)
holes=[display,(216,345,258,416,28,7),(1477,232,219,94,17,6)]
deck=block('Upper deck • beveled screen opening',834,331,1584,553,60,101,63,iv,tray,5.6,12,holes=holes)
# Deep well floors and inset ridges
for x in (95,1575):
    screw(x,94,deck,11);screw(x,572,deck,11)
for x in (27,1641):
    guard=block('Side guard',x,356,48,356,29,104,21,tanger,main,9,7)
    block('Rubber side grip',x,356,49,241,32,106,17,latch,guard,8,5)
for i in [-1,0,1]:
    vent=block('Speaker grille',243,96+i*16,147-abs(i)*13,10,98,102,4.8,edge,deck,.8,5)
    block('Speaker slot',243,96+i*16,143-abs(i)*13,7,100,102.3,3,dark,vent,.36,5)
C=col('03 • Screen')
bez=block('Display gasket',851,328,984,401,63,98,36,coal,tray,5,10)
glass=block('LCD • removable',851,328,966,383,94,99,31,face,bez,2.1,12)
boundsL=block('Track frame',853,347,953,307,98,99.38,11,light,glass,.2,6)
grid=block('Track background',853,347,950,304,98.65,99.7,10,face,boundsL,.2,6)
highlight=block('Active track • outline',853,460,953,84,99.1,100.2,16,lilac,grid,.25,6)
lane=block('Active track • background',853,460,948,79,99.5,100.55,14,vio,highlight,.2,6)
badge=block('Song section',444,168,113,32,98,100,16,coal,glass,.73,6)
text('伴奏 2/3',444,168,100,84,19,milk,badge)
for y in (270,336,410):
    block('Track divider',852,y,950,1.38,99.,100.1,.6,light,grid,.1,1)
for i in range(16):
    x=510+i*51.2
    bar=i%4==0
    a=block('Beat %02d'%(i+1),x,347,1.6 if bar else 1,306,99,100.79,.48,milk if bar else light,grid,.1,1)
    if bar:text(str(i+1),x+27,177,99,11 if i<12 else 22,16,white,glass)

    w=43 if i!=4 else 93
    if i!=5:block('Melody %02d'%i,x+25+(w-43)/2,[249,237,228,219,237,237,248,253,236,230,240,253,232,222,214,223][i],w,8,99,102,3.6,white,grid,1,3)
    if i in [0,2,3,4,6,7,9,11,12,14,15]:
        note=block('Beat • amber',x+25,303,41,35,99,102,6,lemon,grid,1,3)
        block('Beat core',x+25,303,38,32,101.4,103,5.3,orange,note,.7,3)
    if i in (0,2,3,4,8,12,15):
        w=93 if i in (0,4,12) else 43
        block('Bass • green',x+25+(w-43)/2,355 if i==2 else 378,w,20,99,102,5,green,grid,1,4)
    block('Arpeggio • violet',x+25,[476,462,445,462][i%4],41,18,99.8,102,5,lilac,lane,.86,3)
par=empty('Playhead',(704,347,99),root)
cursor=block('Time line',704,345,4.8,311,98.25,104,2,white,glass,.8,4)
block('Time latch',704,190,19,5.8,103,105,2,white,cursor,.7,4)
par=root
poly('Track pointer',[(836,506),(854,524),(818,524)],98,102,lilac,glass,.9)
for x in [424,457]:
    cyl('Melody glyph',x,242,8.3,99,101,milk,grid)
    line('Stem',(x+6,242),(x+6,214),100,2,milk,grid)
line('Beam',(428,216),(465,210),100,3,milk,grid)
snare=block('Snare icon',443,307,52,27,99.,102,8,tanger,grid)
for y in (297,317):line('Snare hoops',(417,y),(469,y),102,1.5,milk,snare)
for u in [-19,-6,6,19]:
    line('Snare bolts',(443+u,298),(443+u,316),102,1.2,pearl,snare)
block('Batter head',443,295,51,7,101,102.3,3,milk,snare,.5,4)
for d in (-1,1):line('Sticks',(443-d*26,279),(443+d*17,296),100,2.4,sun,grid)
bass=cyl('Bass icon',422,386,16,99,102.2,jade,grid)
cyl('Bass lobe',435,377,12,99,102.6,jade,grid)
line('Fretboard',(420,388),(484,351),100,4.4,green,grid)
fret=line('Fret stripe',(429,382),(482,352),103,2.7,ink,bass)
cyl('Pickup plate',427,383,9,101,104,pearl,bass)
line('Bridge',(415,385),(421,395),102,2,ink,bass)
line('Spindle',(472,357),(486,349),103,4.5,jade,fret)
keyicon=block('Keyboard icon',443,461,86,47,99.9,103,6,purple,lane)
for i in range(10):
    block('Ivory',411+i*7.1,461,6.4,31,102,104,1,pearl,keyicon,.25,2)
    if i%7 not in (2,6) and i!=9:block('Ebony',414+i*7.1,454,4.2,19,102,105,1,coal,keyicon,.25,2)
print('Screen ready',len(parts),len(joints), flush=True)


# 04 Keys, transport, jacks and VU
C=col('04 • Controls')
for i,x in enumerate((482,673,859,1046,1233),1):
    s=block('Key surround',x,92,150,50,98,106,15,hot if i==3 else ink,deck,3,5)
    par=empty(f'Key_{i}',(x,92,103),root)
    cap=block('Preset',x,92,146,47,102,119,14,sun if i==3 else latch,s,6,7)
    text(str(i),x,92,119,13 if i==1 else 18,25,pearl if i==3 else ink,cap)
    a=cyl('Preset lamp bezel',x+46,92,8.3,117,120,bronze if i==3 else ink,cap)
    cyl('Preset lamp',x+46,92,6.2,119,123,green if i<3 else lemon if i==3 else jade,a,2)
    par=root
plugs={}
for x,m in [(471,tanger),(579,sun),(770,purple),(1354,purple),(1453,sun)]:
    small=x in (770,1453);r=15 if small else 22
    jack=rod('Port sleeve',(x,66,67),(x,38,67),r+2,chrome,deck,1,24,2)
    plug=rod('Jack plug',(x,45,67),(x,4,67),r,m,jack,1,24,3)
    for j in range(3):
        rod('Strain relief',(x,8-j*6,67),(x,1-j*6,67),r-2-j*1.5,m if j!=1 else dark,plug if not j else strain,1,20,1.1)
        strain=parts[-1]
    plugs[x]=strain
# Two closed patch leads and a short free stereo jack.
for a,b,m in [(471,579,tanger),(1354,1453,sun)]:
    lox,hix=bounds[plugs[a]][0],bounds[plugs[b]][0]
    x0,x1=sum(lox)/2,sum(hix)/2
    cable=tube('Patch cable',[(x0,-8,67),(x0+5,-30,69),(x0+24,-50,67),((x0+x1)/2,-56,64),(x1-20,-49,63),(x1-3,-27,64),(x1,-8,67)],8,m,plugs[a],1,14)
    verify_overlap(cable,plugs[b],1)
cable=tube('Patch cable • stereo',[(770,-8,67),(777,-32,65),(796,-45,61),(825,-49,56),(889,-47,39),(924,-46,22),(969,-44,18)],7,purple,plugs[770],1,14)
p=rod('Plug grip',(960,-44,18),(1002,-44,18),15,purple,cable,0,24,2)
tip=rod('TRS',(998,-44,18),(1058,-44,18),7.4,gold,p,0,16,1.1)
for i in (1026,1044): rod('TRS • band',(i,-44,18),(i+4,-44,18),7.66,coal,tip,0,18,.3)
rod('TRS • ferrule',(1053,-44,18),(1065,-44,18),8.4,gold,tip,0,18,2)

for a in [i*pi/6 for i in range(12)]:
    line('Encoder tick',(1522+42*cos(a),130+42*sin(a)),(1522+49*cos(a),130+49*sin(a)),101,1.6,ink,deck)
k=cyl('Encoder • washer',1522,130,39,98,107,ink,deck,2)
par=empty('Knob',(1522,130,105),root)
kn=cyl('Encoder • grip',1522,130,36,104,142,latch,k,5)
for i in range(28):
    t=i*tau/28;cyl('Encoder • flute',1522+35*cos(t),130+35*sin(t),1.98,109,135,latch,kn,.8,8)
block('Pointer inlay',1522,111,4.6,25,140,143.6,2.2,milk,kn,.8,4)
par=root
a=cyl('TRS • seat',1437,136,22,98,105,ink,deck)
a=cyl('TRS • lip',1437,136,20,103,111,bronze,a,3)
a=cyl('TRS • bore',1437,136,14,109,112,coal,a)
ring('TRS • nickel ring',1437,136,111,15,2,chrome,a,26)
tube('Headphones',[(1374,145,101),(1375,126,101),(1386,121,101),(1397,126,101),(1398,145,101)],2,ink,deck)
for x in (1374,1398):block('Ear cup',x,143,8,14,100,102,3,ink,deck)
vu=block('Meter trim',1477,232,219,94,63,96,17,edge,tray,3,7)
panel=block('Backlit meter',1477,233,210,85,95,98,15,fawn,vu,1,7)
def polar(a,r,z=98):return (1477+sin(a)*r,349-cos(a)*r,z)
for i in range(-8,9):
    a=i*.079
    rod('VU scale',polar(a,130),polar(a,142 if i%2==0 else 136),1.2,wine if i>=4 else ink,panel)
for i in (-8,-4,0,4,8):cyl('VU dot',*polar(i*.079,145)[:2],2,97,99,wine if i>=4 else ink,panel)
for start,end,m,r in [(-8,4,ink,1.3),(4,8,blush,3.4)]:
    tube('VU arc',[polar(i*.079,129) for i in range(start,end+1)],r,m,panel,q=2)
text('VU',1477,253,98,31,16,ink,panel)
par=empty('VU_Needle',(1492,274,98),root)
rod('VU pointer',(1492,274,99),(1524,213,99),2.2,dark,panel)
par=root
for i,x in enumerate((1418,1540)):
    a=block('Transport seat',x,324,95,65,99,106,16,ink if i==0 else edge,deck,2,6)
    par=empty(['Play','Loop'][i],(x,324,104),root)
    k=block('Transport button',x,324,90,59,103,122,14,grass if i==0 else rim,a,6,6)
    if i==0:
        for d in (-1,1):block('Pause bars',x+d*8,324,8,25,120.5,123,2,ink,k)
    else:
        for d in (-1,1):
            def uv(dx,dy):return (x+d*dx,324+d*dy)
            tube('Cycle arrow',[(*uv(dx,dy),122) for dx,dy in [(-17,0),(-14,-9),(-6,-12),(13,-12)]],2.5,ink,k)
            poly('Cycle arrowhead',[uv(10,-19),uv(21,-12),uv(10,-5)],121,124,ink,k,.85)
    par=root
cup=cyl('Record • seat',1480,462,98,98,119,base,deck,7,64)
ring('Record • rim',1480,462,117,88,7,rim,cup,64)
a=cyl('Record • gasket',1480,462,84,113,122,wine,cup,3,64)
par=empty('Record',(1480,462,119),root)
cap=cyl('Record • cap',1480,462,78,116,149,blush,a,10,64)
text('录制',1480,462,149,89,40,milk,cap)
par=root
# 05 Hand-illustrated embossed postcard
C=col('05 • Coastline')
paper=block('Destination slip',216,345,253,412,64,100,24,pearl,tray,2,7)
for x in [108,324]:
    for y in [158,532]:screw(x,y,paper,7)
text('海岸公路',216,191,100,162,35,ink,paper)
text('让副歌更轻快',216,498,100,195,29,ink,paper)
line('Fine rule',(107,465),(325,465),100,.83,ink,paper)
for i,x in enumerate((177,216,255)):
    def star(r):return [(x+sin(i*pi/5)*(r if i%2==0 else .51*r),440-cos(i*pi/5)*(r if i%2==0 else .51*r)) for i in range(10)]
    q=poly('Star • edge',star(16.5),99,101,bronze if i<2 else tape,paper,.4)
    poly('Star • fill',star(14.1),100,102,sun if i<2 else chrome,q,.4)
pic=block('Diorama • sky',216,318,222,195,99,101,9,skye,paper,.74,5)
cyl('Sun',245,271,31,100,102,fawn,pic)
for x,y,w in [(267,253,48),(163,280,58),(227,296,65)]:
    block('Cloud',x,y,w,9,100,102.15,4.2,pearl,pic,.3,4)
    cyl('Cloud tuft',x+6,y-4,9,100,102.3,pearl,pic)
for x,y in [(195,247),(210,258)]:
    tube('Seabird',[(x-8,y-4,101),(x,y,101),(x+9,y-5,101)],1.25,ink,pic,q=3)
bay=block('Bay',216,350,220,75,100,102.5,2,sea,pic,.38,2)
poly('Far hills',[(224,319),(259,285),(271,294),(310,254),(326,276),(326,336)],100,103,jade,pic)
poly('Cliffs',[(247,329),(289,305),(309,275),(326,282),(326,353)],100,103.35,pine,pic)
for x,y,w in [(162,331,37),(230,319,22),(126,352,31),(200,343,53)]:line('Whitecaps',(x-w/2,y),(x+w/2,y),102.4,1.2,pearl,bay)
poly('Road shoulder',[(106,376),(326,324),(326,408),(318,414),(112,414),(106,407)],100,103.7,fawn,pic)
road=poly('Blacktop',[(110,393),(326,335),(326,361),(218,414),(116,414),(110,410)],100,104,tape,pic)
for x in (138,190,242,294):line('Lane stripe',(x-11,456-x*.355),(x+11,449-x*.355),104,1.6,milk,road)
tube('Palm trunk',[(110,345,103),(128,296,103),(157,251,103)],5,bronze,pic)
for dx,dy in [(-50,5),(-38,34),(-5,44),(38,33),(52,-6),(19,-24),(-29,-22)]:
    p=[(157,251),(157+dx*.4+dy*.19,249+dy*.4-dx*.19),(157+dx,251+dy),(157+dx*.4-dy*.18,249+dy*.4+dx*.18)]
    poly('Palm frond',p,100,105.4+dx*.003,pine if dx<20 else jade,pic)
van=block('Camper',224,365,102,56,100,106,13,pearl,pic,1.6,7)
block('Camper • body',224,378,102,31,104,107,7,tanger,van)
for x,w in [(188,21),(215,25),(251,34)]:block('Camper • glass',x,353,w,18,105,107,4,ink,van)
for x in (194,254):
    wh=cyl('Camper tire',x,391,10.5,105,108,dark,van)
    cyl('Camper hub',x,391,4.5,107,109,chrome,wh)
cyl('Headlamp',181,377,4.4,105,108,milk,van)
board=block('Longboard',229,333,75,10,103,108,4,sun,van,1,4,-.13)
print('Controls ready',len(parts),flush=True)



# 06 Cassette and deck of cards.
C=col('06 • Tape / cards')
bed=block('Card well',171,748,205,254,37,60,33,ink,main,3,6)
par=empty('Cards',(171,748,58),root)
for i in range(7):
    z=58+i*5
    bed=block('Card %02d'%i,170,748,176,219,z,z+6,18,rim if i%2==0 else iv,bed,1.8,4,(3-i)*.015)
a=block('Card face',170,748,160,201,93,95,12,pearl,bed,.72,6)
for i in range(8):
    for j in range(10):
        if (i+j)%2==0 and not (i in (0,7) and j in (0,9)):
            block('Checker',100+i*20,658+j*20,20,20,94.4,95.4,.45,jade,a,.1,1)
badge=block('Jukebox motif',170,748,113,113,94,99,11,jade,a,2,4)
for x,y in [(145,770),(187,761)]:
    block('Music note',x,y,30,22,98,104,10,milk,badge,2,5,-.46)
    line('Music stem',(x+11,y+1),(x+11,y-53),101,3.9,milk,badge)
line('Music beam',(153,718),(202,707),101,5,milk,badge)
par=root
a=block('Cassette well',1512,724,211,197,37,58,31,edge,main,3,6)
par=empty('Tape',(1512,729,57),root)
k=block('Cassette shell',1512,729,196,151,55,86,18,tape,a,7,7)
kk=block('Cassette shell • lip',1512,729,184,139,84,87,12,chrome,k)
plate=block('Cassette shell • lid',1512,729,180,135,86,88,11,tape,kk)
for x in [1439,1585]:
    for y in [674,785]:screw(x,y,plate,6.5)
label=block('Tape • label',1512,725,158,78,87,90,7,iv,plate,.8,5)
for i,m in enumerate((hot,blush,tanger)):
    block('Racing stripe',1512,712+i*13,158,12.8,89,90.6,.8,m,label,.1,1)
text('A     COAST  /   60',1512,696,90,100,9,ink,label)
window=block('Tape window',1512,725,107,29,89,92,9,coal,label,.6,5)
block('Tape leader',1512,725,22,27,91,92.4,2,tape,window)
for i,x in enumerate([1474,1550]):
    hub=cyl('Reel seat',x,725,17,91,93,pearl,window)
    par=empty(('Tape_L','Tape_R')[i],(x,725,92),bpy.data.objects['Tape'])
    hub=cyl('Bobbins',x,725,14,92,94,dark,hub)
    for j in range(6):
        a=tau*j/6;block('Spindle teeth',x+11*cos(a),725+11*sin(a),5,4,93,96,.9,chrome,hub,.5,2,a)
par=bpy.data.objects['Tape']
panel=poly('Head access',[(1455,803),(1465,774),(1559,774),(1569,803)],85,90,coal,k,.9)
for dx in (-40,-21,21,40):
    h=cyl('Guide collar',1512+dx,790,6,89,91,chrome,panel)
    cyl('Guide hole',1512+dx,790,4,90,92,dark,h)
par=root
# 07 Instrument cartridges. Common header, notch and rhythm window.
cart_roots=[];cart_surfs=[]
for i,x in enumerate(xs):
    C=col('07 • Cartridge sockets')
    socket=block('Dock %d'%(i+1),x,743,211,293,37,53,31,coal,main,4,7)
    for d in [-30,-10,10,30]:
        block('Leaf spring',x+d,855,10,31,51,59,3,gold,socket,2,4)
    C=col('08.%d • '%(i+1)+['Snare','Bass','Keys','Trumpet','Congas'][i])
    par=empty(f'Cart_{i+1}',(x,743,52),root);cart_roots.append(par)
    color=[tanger,grass,purple,sun,rose][i]
    foot=block('Cartridge • foot',x,743,195,277,51,75,30,[hot,pine,plum,bronze,wine][i],socket,5,7)
    # Closed shell with thumb cutout formed by a real concave profile.
    path=rr(x,741,201,280,30,7)
    path[8:8]=[(x+35*cos(i*pi/16),881-20*sin(i*pi/16)) for i in range(17)]
    shell=poly('Cartridge • shell',path,70,105,color,foot,6.9);cart_surfs.append(shell)
    lab=block('Printed legend',x,633,161,47,103,107,22,[fawn,rim,rim,fawn,iv][i],shell,1.65,6)
    text(['碎拍','放克','分解','齐奏','切分'][i],x,633,107,63,29,ink,lab)
    pattern=block('Pattern',x,820,165,57,103,107,11,face,shell,1.6,5)
    for j in range(3):line('Subdivision',(x-40+j*40,796),(x-40+j*40,844),107,.83,light,pattern)
    for j in range(4):
        if (j==1 and i in (0,1,4)):continue
        w=[27,29,33,25,27][i];h=[24,16,15,7,21][i];y=[820,811 if j==2 else 827,[834,820,806,820][j],820,820][i]
        dx=x-60+j*40
        if i==1 and j==0:w+=41;dx+=20
        for yy in ([y-11,y,y+11] if i==3 else [y]):
            block('Rhythm',dx,yy,w,h,106,111,3.3,[orange,green,lilac,lemon,blush][i],pattern,1.6,3)
    if i<2:
        a=cyl('Active • trim',x+70,616,20,102,112,gilt,shell,2)
        a=cyl('Active',x+70,616,16.5,110,115,pine,a,2)
        for (X,Y),(xx,yy) in [((-9,-2),(-1,6)),((-2,6),(10,-7))]:
            line('Tick',(x+70+X,616+Y),(x+70+xx,616+yy),115,2.8,milk,a)
    par=root
print('Cartridges ready', len(parts),flush=True)

# Instrument reliefs, modeled in local right-handed work planes.
def start_instrument(i):
    global par,C,shell,x
    par=cart_roots[i];C=par.users_collection[0];shell=cart_surfs[i];x=xs[i]
start_instrument(0)
def drum(x0,y0,z0,r,length,conga=False):
    p=V((x0,y0,z0));N=V((0,-.79,.613)).normalized();Y=V((0,N.z,-N.y));X=V((1,0,0))
    def P(u,v,h):return p+u*X+v*Y+h*N
    curve=[(0,.68),(7,.76),(length*.53,1),(length*.76,1.04),(length,.94)] if conga else [(0,1),(length,1)]
    body=loft('Conga • maple staves' if conga else 'Snare • lacquer', [P(0,0,h) for h,rr in curve],[rr*r for h,rr in curve],wood if conga else hot,shell,s=32)
    head=rod('Drum skin',P(0,0,length-2),P(0,0,length+2),r*curve[-1][1],iv if conga else pearl,body,2,36,.8)
    for h,rr in (curve[0],curve[-1]):
        k=rod('Hoop • chrome',P(0,0,h-2),P(0,0,h+3),rr*r+2.4,chrome,body,2,36,1.25)
        rod('Hoop • brass',P(0,0,h),P(0,0,h+1.7),rr*r+3,gold,k,2,36,.4)
    # Membrane inset clears the top hoop.
    cap=rod('Membrane',P(0,0,length),P(0,0,length+3.5),r*curve[-1][1]-1.5,iv if conga else pearl,head,2,36,1.1)
    for j in range(8 if conga else 10):
        a=tau*j/(8 if conga else 10)
        if conga:
            tube('Stave seam',[P(rr*r*cos(a),rr*r*sin(a),h) for h,rr in curve],.81,bronze,body,q=3,s=6)
        rad=r+(1 if conga else 2);px=rad*cos(a);py=rad*sin(a)
        lug=rod('Tie rod',P(px,py,length-19 if conga else 0),P(px,py,length+2),1.4,chrome,k,2,9)
        rod('Tension box',P(px,py,length-21 if conga else length*.32),P(px,py,length-9 if conga else length*.67),3.25,chrome,lug,2,10,.8)
    if not conga:
        for d in (-1,1):
            stick=rod('Drumstick',P(-d*54,-31,length+12+d*5),P(d*39,23,length+5),3.5,sun,cap,2,12,1)
            rod('Wooden tip',P(d*37,22,length+5),P(d*43,26,length+5),4,wood,stick,2,12,1)
drum(x,747,151,61,52)
start_instrument(1)
a=-.588
def B(u,v):return xy(x,719,u,v,a)
outline=[(-87,0),(-84,-15),(-75,-24),(-61,-27),(-45,-24),(-34,-19),(-22,-22),(-10,-28),(6,-29),(18,-24),(17,-18),(4,-14),(-2,-9),(2,7),(11,11),(20,12),(19,18),(7,22),(-8,21),(-18,17),(-31,21),(-46,29),(-62,30),(-76,24),(-84,14)]
body=poly('Bass • sculpted body',[B(u,v) for u,v in outline],103,123,jade,shell,3.1)
guard=poly('Bass • pickguard',[B(u,v) for u,v in [(-58,-10),(-42,-16),(-27,-14),(-4,-23),(-13,-14),(-7,4),(-33,14),(-48,13),(-60,8)]],121,125,pearl,body,1)
neck=block('Bass • maple',*B(31,0),95,13,109,125,3,iv,body,2,3,a)
finger=block('Bass • rosewood',*B(31,0),95,11,123,126,2,dark,neck,.7,2,a)
for i in range(14):line('Bass • fret',B(-11+i*5.8,-5.5),B(-11+i*5.8,5.5),126,.68,chrome,finger)
head=poly('Bass • headstock',[B(u,v) for u,v in [(67,-6),(82,-10),(99,-9),(103,-4),(99,4),(85,7),(68,6)]],114,126,jade,neck,1.6)
for u in (78,85,92,99):
    peg=rod('Bass • peg',(*B(u,-5),120),(*B(u,-14),120),1.5,chrome,head)
    cyl('Bass • machine head',*B(u,-14),2.7,117,124,chrome,peg)
    cyl('Bass • ferrule',*B(u,-4),1.9,125,129,chrome,head)
bridge=block('Bass • bridge',*B(-66,0),10,21,122,129,1.8,coal,body,.9,3,a)
for u in (-47,-28):block('Bass • pickup',*B(u,0),6,20,122,128,1.5,dark,body,.77,3,a)
for u in (-63,-52,-41):cyl('Bass • pot',*B(u,19),3.8,122,128,coal,body)
for i in [-3,-1,1,3]:rod('Bass • string',(*B(-69,i*1.82),128.5),(*B(81,i*1.27),126.45),.54,chrome,bridge,2,7,.05)
start_instrument(2)
a=-.129
def piano(n,u,v,w,h,l,z,r,m,o,b=1.25):
    return block(n,*xy(x,721,u,v,a),w,h,l,z,r,m,o,b,4,a)
case=piano('Synth • lower case',0,0,178,92,103,120,9,plum,shell,4)
case=piano('Synth • enclosure',0,0,178,92,116,128,8,purple,case,4)
bed=piano('Synth • keybed',0,13,160,60,125,130,4,coal,case)
for i in range(12):
    whitekey=piano(f'Synth • ivory {i+1:02d}',-71.5+13*i,13,12.35,55,128,136,1.4,pearl,bed)
    if i%7 not in [2,6] and i!=11:
        piano('Synth • accidental',-65+13*i,3,8.4,35,134,143,1.6,dark,whitekey)
for i in range(6):piano('Synth • vents',-68+i*7,-29,3.5,16,127,129,1.5,plum,case,.53)
for i in range(3):
    for j in range(2):piano('Synth • pad',46+i*13,-35+j*11,10,8,126,133,1.5,plum if i<2 else lilac,case)
start_instrument(3)
a=-.204
def H(u,v,z=127):return (*xy(x,721,u,v,a),z)
p=tube('Trumpet • leadpipe',[H(-80,-8),H(30,-8),H(46,-1),H(45,16),H(32,23),H(-39,23),H(-55,17),H(-56,4),H(-47,-2),H(-10,-2)],4.3,gold,None)
for u in (-21,0):
    support=rod('Horn • stand',H(u,0,103),H(u,0,128),6,bronze,shell)
    verify_overlap(p,support)
q=rod('Trumpet • mouthpiece',H(-85,-8),H(-74,-8),6.8,gilt,p,2,16,1.4)
rod('Rim',H(-89,-8),H(-84,-8),10,gold,q,2,18,1.2)
tube('Trumpet • bypass',[H(-14,0,132),H(-15,12,133),H(-31,13,133),H(-36,18,134),H(-35,29,134),H(-22,31,134),H(3,30,134)],3.4,gilt,p)
for j in range(3):
    u=-25+j*13
    v=rod('Trumpet • valve',H(u,31,132),H(u,-19,132),5,gold,p,2,14,1.2)
    vb=rod('Trumpet • valve stem',H(u,-17,132),H(u,-29,132),2.3,chrome,v)
    rod('Trumpet • finger button',H(u,-28,132),H(u,-34,132),5.9,gilt,vb)
    rod('Trumpet • valve cap',H(u,28,132),H(u,34,132),5.7,gilt,v)
# Flared bell with a rolled lip and recessed inner cup.
def bell_pos(u):return V(H(u,-11,132+max(0,u-16)*.44))
profile=[(-13,4),(16,4.1),(35,5),(48,8),(60,14),(67,24),(70,30),(72,31)]
bell=loft('Trumpet • flare',[bell_pos(u) for u,r in profile[:-1]],[r for u,r in profile[:-1]],gold,p,2,32)
D=(bell_pos(72)-bell_pos(70)).normalized()
R=V((-sin(a),cos(a),0))
T=D.cross(R)
def revolved(n,seq,m,att):
    v=[];f=[]
    for k,(u,r) in enumerate(seq):
        v.extend(bell_pos(u)+r*(R*cos(j*tau/32)+T*sin(j*tau/32)) for j in range(32))
        strip(f,k*32,((k+1)%len(seq))*32,32)
    return finalize(n,v,f,m,att)
lip=revolved('Trumpet • rolled edge',[(67,22.5),(69,28),(72,31),(74,30),(74.5,28),(72,26),(69,20)],gilt,bell)
revolved('Trumpet • inner reflection',[(70.5,24),(72.8,27),(74,26),(72.8,19),(70.5,13)],gold,lip)
rod('Trumpet • cup',bell_pos(69),bell_pos(70.7),15,bronze,bell,2,32)

start_instrument(4)
drum(x-35,761,120,32,90,True)
drum(x+35,750,119,31,92,True)
par=root
print('Instruments ready',len(parts),flush=True)


def audit_all():
    problems=[];tris=0
    bpy.context.view_layer.update()
    for o in parts:
        if max(abs(i) for i in o.rotation_euler)>.00001 or max(abs(i-1) for i in o.scale)>.00001:problems.append(o.name+' transform')
        if (ORIG[o]-o.matrix_world.translation).length>.0001: problems.append(o.name+' origin')
        if min(b-a for a,b in bounds[o])<.015:problems.append(o.name+' bounds')
        bm=bmesh.new();bm.from_mesh(o.data)
        if not o.name.startswith('Print •') and any(not edge.is_manifold for edge in bm.edges):problems.append(o.name+' edge')
        if not all(math.isfinite(q) for v in bm.verts for q in v.co):problems.append(o.name+' nonfinite')
        bm.free(); tris+=len(o.data.loop_triangles)
    print('Audit',len(parts),'parts,',len(joints),'joints,',tris,'triangles',problems, flush=True)
    assert not problems
audit_all()
if 'test' in args:sys.exit(0)
# Studio setup; no lights or backdrop exported.
C=col('09 • Preview studio');par=None
bg=mat('Tabletop • deep teal','0C4848',.87,0,0,0)
floor=block('Tabletop',836,480,4300,4100,-15,0,90,bg,b=2,s=3)
floor.hide_select=True
nodes=M[bg].node_tree.nodes;links=M[bg].node_tree.links
tex=nodes.new('ShaderNodeTexNoise');bump=nodes.new('ShaderNodeBump')
tex.inputs['Scale'].default_value=2150;tex.inputs['Detail'].default_value=1.6
bump.inputs['Strength'].default_value=.42;bump.inputs['Distance'].default_value=.019
links.new(tex.outputs['Fac'],bump.inputs['Height']);links.new(bump.outputs['Normal'],nodes.get('Principled BSDF').inputs['Normal'])
world=bpy.data.worlds.new('Sea air');world.use_nodes=True;S.world=world
world.node_tree.nodes.get('Background').inputs[0].default_value=(.76,.85,1.,1.)
world.node_tree.nodes.get('Background').inputs[1].default_value=.29
def area(name,xyz,w,size,color,target=(0,0,0)):
    data=bpy.data.lights.new(name,'AREA');data.energy=w;data.shape='DISK';data.size=size;data.color=color
    ob=bpy.data.objects.new(name,data);C.objects.link(ob);ob.location=xyz;ob.rotation_euler=(V(target)-V(xyz)).to_track_quat('-Z','Y').to_euler()
area('Sunlit window',(-11,2,11),2060,5,(1.,.86,.69))
area('Bounce',(6,-6,9),860,8,(.77,.91,1.))
area('Edge',(7,10,5),1120,4,(1.,.74,.49))
camdat=bpy.data.cameras.new('Overhead • 1080p');cam=bpy.data.objects.new('Overhead • 1080p',camdat);C.objects.link(cam)
camdat.type='ORTHO';camdat.ortho_scale=19.35;cam.rotation_euler=Euler((.325,.088,-.024),'XYZ')
cam.location=V((0,.25,.78))+cam.rotation_euler.to_matrix()@V((0,0,24));S.camera=cam
S.render.engine='CYCLES';S.cycles.samples=32;S.cycles.max_bounces=4;S.cycles.use_denoising=True
S.render.resolution_x=1920;S.render.resolution_y=1080;S.render.resolution_percentage=100
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGB'
S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=-.07
S.render.filepath='//preview.png'
g=bpy.data.node_groups.new('Preview • LED halation','CompositorNodeTree')
S.compositing_node_group=g
g.interface.new_socket(name='Image',in_out='OUTPUT',socket_type='NodeSocketColor')
render=g.nodes.new('CompositorNodeRLayers')
out=g.nodes.new('NodeGroupOutput')
glow=g.nodes.new('CompositorNodeGlare')
glow.inputs['Type'].default_value='Fog Glow'
for key,value in [('Threshold',1.43),('Size',.29),('Strength',.42),('Saturation',1.21)]:
    glow.inputs[key].default_value=value
g.links.new(render.outputs['Image'],glow.inputs['Image']);g.links.new(glow.outputs['Image'],out.inputs[0])
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_perspective='CAMERA'
            area.spaces.active.overlay.show_overlays=False
            area.spaces.active.shading.color_type='MATERIAL'
            area.spaces.active.shading.show_cavity=True
            area.spaces.active.shading.cavity_type='WORLD'
def select(obs):
    bpy.ops.object.select_all(action='DESELECT')
    for ob in obs:ob.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
bpy.data.fonts.remove(font,do_unlink=True)
if 'draft' not in args:
    select([root]);bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'sampler.blend'),compress=True)
# Batch static mesh components per control only in memory. Original .blend stays split.
def export(name,o):
    select([o]+list(o.children_recursive))
    bpy.ops.export_scene.gltf(filepath=str(OUT/(name+'.glb')),use_selection=True,export_format='GLB',
        export_yup=True,export_animations=False,export_texcoords=False,export_cameras=False,export_lights=False,
        export_normals=True,export_tangents=False,export_materials='EXPORT',export_unused_images=False)
    data=(OUT/(name+'.glb')).read_bytes()
    n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n])
    assert all('uri' not in buf for buf in doc.get('buffers',[]))
    print('Export',name,len(data),'bytes',len(doc['nodes']),'nodes',sum(len(me['primitives']) for me in doc['meshes']),'primitives',flush=True)
if 'skip-export' not in args:
    batches=defaultdict(list)
    for ob in parts:
        if ob.parent is not None:batches[ob.parent].append(ob)
    for key,batch in batches.items():
        if len(batch)>1:
            select(batch);bpy.ops.object.join()
        batch[0].name=key.name+'_Surface'
    export('sampler',root)
    for i,o in enumerate(cart_roots,1):
        pos=o.location.copy();o.parent=None;o.location=(0,0,0)
        export('cart_'+str(i),o)
        o.parent=root;o.location=pos
if 'skip-render' not in args:
    cart_roots[2].location+=V((0,.26,.62));cart_roots[2].rotation_euler=Euler((-.025,.065,.089))
    if 'draft' in args:S.cycles.samples=4
    S.render.filepath=str(OUT/('draft.png' if 'draft' in args else 'preview.png'))
    bpy.ops.render.render(write_still=True)
print('Done.',flush=True)






