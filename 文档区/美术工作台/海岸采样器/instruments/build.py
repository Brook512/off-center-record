# Coastline / companion instruments. Rebuild with Blender 5.1.
# Connection map (0.01 scene units per division)
# Feet top 7 -> base lower face 4: 3 Z. Case seam -> base / lid: 2 Z.
# Lid -> trim -> panels -> instruments, buttons, jacks: >=1 Z.
# Rotary barrels -> washer -> dial marks, pad stack -> silicone cap: >=1 Z.
# Screen -> digital traces; labels -> surface: >=0.5 Z.
# Fader -> rail -> cap -> inlay: >=1 Z. White keys -> key bed -> black keys: >=1 Z.
# Side cheeks -> base: 10 X. All pivots sit at their device footprint center.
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
root=empty('Band',(836,480,0));par=root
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


cart_roots=[]
def box(n,dx,y,w,h,t,r,m,p,b=1.7):
    return block(n,X+dx,y,w,h,top(p)-1.5,top(p)+t,r,m,p,b,5)
def label(n,dx,y,w,h,p,m=ink):
    return text(n,X+dx,y,top(p),w,h,m,p)
def knob(dx,y,r,o,t,a,m):
    x=X+dx;z=top(o)
    for i in range(9):
        theta=-.7+i*.57
        line('Tick',(x-(r+4)*cos(theta),y-(r+4)*sin(theta)),(x-(r+8)*cos(theta),y-(r+8)*sin(theta)),z,.94,ink,o)
    q=cyl('Washer',x,y,r+2,z-2,z+3,coal,o)
    k=cyl('Rotary barrel',x,y,r,z+1,z+20,m,q,3)
    dial=cyl('Knob face',x,y,r-2,z+18,z+21.5,m,k,1)
    line('Pointer',(x+3*sin(a),y-3*cos(a)),(x+(r-3)*sin(a),y-(r-3)*cos(a)),z+21,1.75,pearl,dial)
    if t:label(t,dx,y+r+15,len(t)*6.5,8,o)
def lamp(dx,y,o,m,r=4):
    z=top(o)
    l=cyl('LED seat',X+dx,y,r+1.5,z-1,z+2,ink,o,.8)
    cyl('Indicator',X+dx,y,r,z+1,z+5,m,l,1.5)
def shell(i,n,w,h,c):
    global X,par,C
    X=836+(i-1)*485;C=col('02.%d • '%(i+1)+n);par=empty(n,(X,480,0),root);cart_roots.append(par)
    baseplate=block('Lower case',X,480,w,h,4,35,32,base,b=9,s=9)
    for d in (-1,1):
        for r in (-1,1):cyl('Rubber foot',X+d*(w/2-49),480+r*(h/2-37),19,0,7,dark,baseplate)
        block('Side guard',X+d*(w/2-7),480,25,h-76,14,63,11,c,baseplate,5)
    seam=block('Case seam',X,480,w-3,h-3,33,39,31,edge,baseplate,2,8)
    lid=block('Upper case',X,480,w-1,h-2,37,67,31,iv,seam,8,8)
    for d in (-1,1):
        for r in (-1,1):screw(X+d*(w/2-23),480+r*(h/2-23),lid,6)
    return lid
def jack(dx,y,o):
    d=cyl('Jack seat',X+dx,y,11,top(o)-1,top(o)+4,coal,o)
    ring('Jack trim',X+dx,y,top(d),8.5,2.1,chrome,d,22)
    cyl('Input',X+dx,y,6,top(d)-1,top(d)+1,dark,d)
# Percussion: sixteen independently modeled silicone pads plus tempo and swing.
o=shell(0,'Drums',427,354,tanger)
label('DRUM   /   16',-107,334,118,17,o)
for i in range(4):lamp(-17+i*15,334,o,[orange,lemon,green,jade][i])
for i in range(3):box('Speaker port',119,327+7*i,89-abs(1-i)*7,4,1,1.8,ink,o,.49)
panel=box('Amber insert',-45,490,284,268,4,20,tanger,o,2)
bed=box('Pad bed',-45,490,264,249,3,14,hot,panel,2)
for row in range(4):
    for j in range(4):
        idx=4*row+j+1;dx=-141+j*64;y=400+row*60
        button=box('Pad %02d'%idx,dx,y,57,53,14,8,[rim,iv,sun,tanger][row],bed,6)
        label('%02d'%idx,dx-14,y-12,13,8,button,bronze if row<2 else ink)
        box('Velocity LED',dx+13,y-12,12,5,1.4,2,lemon if idx in [1,3,4,8,9,13] else edge,button,.7)
display=box('BPM bezel',145,380,78,43,5,9,coal,o,2)
label('112',145,380,49,22,display,orange)
knob(145,439,23,o,'TEMPO',.31,coal)
knob(145,522,22,o,'SWING',-.57,tanger)
a=box('Transport',145,599,71,39,9,11,blush,o,4)
poly('Trigger',[(X+140,589),(X+155,599),(X+140,609)],top(a)-1,top(a)+1.2,milk,a,.75)
# Bass synthesizer: waveform scope, filter, envelope faders and step row.
o=shell(1,'Bass',436,341,jade)
label('BASS   /   01',-112,346,124,17,o)
for i in range(4):jack(45+i*39,346,o)
plate=box('Mint panel',0,445,388,147,4,19,jade,o,2)
scope=box('Oscilloscope',-95,432,164,91,4,12,ink,plate,2)
for d in range(5):box('Grid',-151+28*d,432,1.6,78,.61,.7,light,scope,.12)
for d in range(3):box('Grid',-95,411+21*d,149,1.4,.72,.65,light,scope,.12)
tube('Signal',[(X-166+i*3.55,432+22*sin(i*.436)+7*sin(i*.872),top(scope)+.65) for i in range(41)],2.1,green,scope,s=8,q=2)
for j in range(4):
    d=23+j*47
    slider=box('Fader rail',d,433,8,85,2.1,3.7,ink,plate)
    y=[411,449,420,434][j]
    cap=box('Fader',d,y,32,18,14,4,coal,slider)
    box('Alignment stripe',d,y,27,3,.9,1.45,milk,cap,.42)
    label('ADSR'[j],d,495,9,12,plate)
for i in range(3):
    d=-146+i*51
    a=box('Waveform',d,494,43,19,5,5,rim if i else ink,plate)
    label(('SIN','SAW','SQR')[i],d,494,25,8,a,ink if i else green)
for j in range(3):knob(-153+65*j,568,21,o,('TUNE','CUTOFF','RES')[j],[-.6,.39,1.2][j],jade if j==1 else coal)
steps=box('Steps',99,579,171,78,3,11,ink,o)
for i in range(8):
    d=30+i*20
    lamp(d,553,steps,green if i in (0,3,4,7) else light,3.4)
    box('Step button',d,588,16,39,11,4,jade if i in (0,3,4,7) else rim,steps,3.2)
# Piano: two octaves, raised accidentals, stereo slots and patch selector.
o=shell(2,'Keys',456,312,purple)
topdeck=box('Violet console',0,391,384,96,6,18,purple,o,3)
for d in [-1,1]:
    for i in range(6):box('Stereo grille',d*151,368+i*9,56-abs(i-2.5)*6,5,1,2.4,plum,topdeck,.6)
display=box('Patch display',-12,381,109,45,4,7,coal,topdeck)
label('EP  07',-12,381,77,21,display,lilac)
label('ELECTRIC  PIANO',-12,420,104,9,topdeck)
for d in (-93,87):knob(d,389,17,topdeck,'',d*.006,plum)
bed=box('Keybed',0,529,412,159,6,10,plum,o,2.9)
for i in range(15):
    d=(i-7)*26.6
    key=box('Key • %02d'%i,d,530,25.45,144,15,4,pearl,bed,3)
    if i<14 and i%7 not in [2,6]:
        box('Sharp',d+13.3,500,16.5,86,15,3.9,coal,key,3)
par=root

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
camdat.type='ORTHO';camdat.ortho_scale=16.25;cam.rotation_euler=Euler((.43,.026,-.018),'XYZ')
cam.location=V((0,0,.45))+cam.rotation_euler.to_matrix()@V((0,0,24));S.camera=cam
S.render.engine='CYCLES';S.cycles.samples=14;S.cycles.max_bounces=4;S.cycles.use_denoising=True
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
    select([root]);bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'band.blend'),compress=True)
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
    export('band',root)
    for i,o in enumerate(cart_roots,1):
        pos=o.location.copy();o.parent=None;o.location=(0,0,0)
        export(o.name.lower(),o)
        o.parent=root;o.location=pos
if 'skip-render' not in args:

    if 'draft' in args:S.cycles.samples=4
    S.render.filepath=str(OUT/('draft.png' if 'draft' in args else 'preview.png'))
    bpy.ops.render.render(write_still=True)
print('Done.',flush=True)







