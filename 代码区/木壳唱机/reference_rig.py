"""Assemble measured guides in the source camera and animate independent mechanisms."""
from pathlib import Path
import sys,math
from math import pi,sin,cos,radians
import bpy
from mathutils import Vector,Matrix
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
OUT=HERE.parents[1]/"资源区"/"模型"/"原图拆件"
bpy.ops.wm.open_mainfile(filepath=str(OUT/"原图对位基准.blend"))
from parts_common import box,disc,ring,root,line,label,press,pose,icon,cream,plate,chrome,black,green,wood,gold,ink,light,blue

s=bpy.context.scene
S=180;C=.77;H=math.sqrt(1-C*C)
def pt(x,y,z):return Vector(((x-836)/S,(470-y-z*S*H)/(S*C),z))
def panel(n,x0,y0,x1,y1,z,h,m,b=.035):
    return box(n,pt((x0+x1)/2,(y0+y1)/2,z-h/2),((x1-x0)/S,(y1-y0)/(S*C),h),m,b)
def keep_parent(child,parent):
    bpy.context.view_layer.update()
    world=child.matrix_world.copy()
    child.parent=parent
    child.matrix_parent_inverse=Matrix.Identity(4)
    child.matrix_basis=parent.matrix_world.inverted()@world
def copy_piece(source,name,target):
    holder=root(name,target)
    for part in source.children_recursive:
        if part.type not in ('MESH','CURVE','FONT') or part.name.startswith("Symbol."):continue
        inst=part.copy();s.collection.objects.link(inst)
        inst.parent=holder;inst.matrix_parent_inverse.identity()
        inst.matrix_basis=source.matrix_world.inverted()@part.matrix_world
    return holder
def pivot(key):return bpy.data.objects[key]
def glyph(i,parent,size,z):
    def polygon(pts):
        m=bpy.data.meshes.new("Symbol print")
        m.from_pydata([(size*x,size*y,z) for x,y in pts],[],[list(range(len(pts)))])
        o=bpy.data.objects.new("Symbol.print",m);s.collection.objects.link(o);o.parent=parent;o.data.materials.append(ink)
    if i==0:
        polygon([(0,.92),(.46,.15),(.52,-.13),(.46,-.42),(.23,-.62),(-.14,-.68),(-.45,-.49),(-.55,-.20),(-.49,.09)])
    elif i==1:
        polygon([(-.36,-.38),(-.36,.56),(.64,.69),(.64,-.22),(.47,-.24),(.47,.42),(-.19,.32),(-.19,-.37)])
        for x,y in [(-.49,-.41),(.32,-.27)]:
            ob=disc("Symbol.note",(size*x,size*y,z),size*.28,.004,ink,parent);ob.scale.y=.78
    elif i==2:
        polygon([(-.61,.31),(-.48,.54),(-.18,.66),(.18,.66),(.48,.52),(.60,.29),(.51,.02),(.09,-.73),(-.07,-.76),(-.53,.01)])
    elif i==3:
        polygon([(-.14,-.67),(.02,.09),(.11,.13),(-.02,-.67)])
        polygon([(.01,.1),(.12,.42),(.42,.62),(.75,.64),(.68,.34),(.48,.10),(.22,.02)])
        polygon([(.05,.04),(-.11,.33),(-.39,.53),(-.69,.54),(-.60,.23),(-.37,.025),(-.12,-.035)])
    else:icon(i,parent,size,z,ink)
def walnut_grain(mat):
    nodes=mat.node_tree.nodes;links=mat.node_tree.links
    emit=next(n for n in nodes if n.type=='EMISSION')
    src=emit.inputs[0].links[0].from_socket
    wave=nodes.new('ShaderNodeTexWave');wave.bands_direction='Y'
    wave.inputs['Scale'].default_value=18;wave.inputs['Distortion'].default_value=8
    wave.inputs['Detail Scale'].default_value=.75
    mapping=nodes.new('ShaderNodeVectorMath');mapping.operation='MULTIPLY'
    mapping.inputs[1].default_value=(.25,1,1)
    links.new(nodes.new('ShaderNodeTexCoord').outputs['Generated'],mapping.inputs[0])
    links.new(mapping.outputs[0],wave.inputs[0])
    mix=nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.24
    links.new(src,mix.inputs[1]);links.new(wave.outputs['Color'],mix.inputs[2]);links.new(mix.outputs[0],emit.inputs[0])
walnut_grain(wood)
def groove_highlight(mat):
    nd=mat.node_tree.nodes;ln=mat.node_tree.links
    def vm(op,src,b=None):
        n=nd.new('ShaderNodeVectorMath');n.operation=op;ln.new(src,n.inputs[0])
        if b is not None:n.inputs[1].default_value=b
        return n.outputs[1 if op=='DOT_PRODUCT' else 0]
    centered=vm('SUBTRACT',nd.new('ShaderNodeTexCoord').outputs['Generated'],(.5,.5,.5))
    radial=vm('NORMALIZE',vm('MULTIPLY',centered,(1,1,0)))
    dot=vm('DOT_PRODUCT',radial,(-.735,.678,0))
    a=nd.new('ShaderNodeMath');a.operation='ABSOLUTE';ln.new(dot,a.inputs[0])
    r=nd.new('ShaderNodeValToRGB');r.color_ramp.interpolation='CONSTANT'
    r.color_ramp.elements.remove(r.color_ramp.elements[1])
    for i,(u,value) in enumerate([(0,.004),(.84,.009),(.919,.021),(.96,.042),(.985,.068)]):
        e=r.color_ramp.elements.new(u) if i else r.color_ramp.elements[0]
        e.color=(value,value*.96,value*.93,1)
    ln.new(a.outputs[0],r.inputs[0])
    emit=next(n for n in nd if n.type=='EMISSION')
    add=nd.new('ShaderNodeMixRGB');add.blend_type='ADD';add.inputs[0].default_value=1
    ln.new(emit.inputs[0].links[0].from_socket,add.inputs[1]);ln.new(r.outputs[0],add.inputs[2]);ln.new(add.outputs[0],emit.inputs[0])
groove_highlight(bpy.data.materials["05 • Pressed vinyl"])
panel("Walnut plinth",7,14,1660,925,-.04,.26,wood,.13)
panel("Deck gasket",322,10,1656,776,-.006,.047,black,.09)
panel("Metal deck",327,11,1650,763,.022,.055,plate,.084)
panel("Quiet ground",-1700,-1000,3200,2300,-.37,.04,black)
rec=pivot("record");ctr=rec.location.copy()
disc("Platter rubber",(*ctr.xy,.065),2.45,.090,black)
disc("Nickel platter",(*ctr.xy,.108),2.415,.055,chrome)
disc("Strobe field",(*ctr.xy,.14),2.394,.022,black)
motor=root("Spindle / motor",(ctr.x,ctr.y,.15))
keep_parent(rec,motor)
for i in range(160):
    for row in [0,1]:
        a=2*pi*(i+row*.5)/160;r=2.318+row*.036
        b=box("Strobe", (r*cos(a),r*sin(a),.008),(.018,.018,.007),cream,.003,motor)
disc("Centre pin",(*ctr.xy,.212),.045,.13,chrome)
pts=[(498,185),(852,54),(1175,183),(513,516),(851,646),(1208,551)]
for i,(x,y) in enumerate(pts):
    base=pt(x,y,.225)
    disc("Fixed lamp surround",base,.216,.068,black)
    disc("Fixed lamp trim",base+Vector((0,0,.038)),.196,.042,chrome)
    part=root("Lamp."+str(i),base+Vector((0,0,.066)))
    disc("Idle lens",(0,0,0),.169,.018,cream,part)
    glyph(i,part,.139,.019)
    active=root("Chase lamp."+str(i),(0,0,.024),part)
    disc("Amber lens",(0,0,.005),.17,.012,gold,active)
    glyph(i,active,.139,.017)
    for f in range(1,97):
        tick=sum(f>=v for v in (14,17,20,23,26,29,32,35,38,41,45,49,54,60,67,75,82))
        on=f>=14 and (0,1,2,5,4,3)[tick%6]==i
        val=1 if on else .0001
        if f==1 or abs(active.scale.x-val)>.1:
            active.scale=(val,)*3;active.keyframe_insert(data_path='scale',frame=f)
cap=pivot("cap")
for i,x in enumerate([424,584,736,889,1040,1199]):
    at=pt(x,842,.075)
    holder=cap if not i else copy_piece(cap,"Input."+str(i),at)
    if i==0:cap.location=at
    disc("Button gasket",at-Vector((0,0,.032)),.363,.105,black)
    if i==3:
        for ch in holder.children:
            if ch.type=='MESH':
                ch.data=ch.data.copy();ch.data.materials.clear();ch.data.materials.append(gold)
    glyph(i,holder,.21,.182)
    press(holder,5 if i==3 else 100+6*i)
start=pivot("start")
box("Start gasket",start.location-Vector((0,0,.025)),(1.67,.69,.12),black,.075)
label("▶  START",(0,0,.197),.169,light,start)
press(start,12)
for i,(x0,x1,text) in enumerate([(358,499,"START"),(518,598,"33"),(598,674,"45")]):
    x=(x0+x1)*.5;y=709 if i==0 else 725
    btn=root("Deck switch "+text,pt(x,y,.062))
    dims=((x1-x0)/S,(68 if not i else 33)/(S*C))
    box("Deck switch socket",(0,0,-.024),(*dims,.071),black,.024,btn)
    box("Deck switch cap",(0,0,.015),(dims[0]-.03,dims[1]-.032,.063),cream,.019,btn)
    label(text,(0,0,.05),.088,ink,btn);press(btn,12 if not i else 104+i*8)
fader=pivot("fader");fader.location.z-=.06
panel("Pitch plate",1484,400,1581,699,.05,.032,cream,.035)
panel("Fader slot",1512,413,1556,679,.057,.018,black,.026)
for j in range(9):
    panel("Pitch marking",1465,425+29*j,1480,427+29*j,.041,.006,ink,.002)
for x,y,r in [(433,79,.30),(1421,627,.124),(1051,717,.085)]:
    disc("Stationary trim",pt(x,y,.07),r,.068,chrome)
for j in range(6):
    a=radians(-48+16*j)
    disc("Knob pilot",pt(407+69*cos(a),609+44*sin(a),.07),.018,.012,blue)
panel("Pitch pilot",1498,358,1558,379,.045,.03,black,.018)
panel("Pitch pilot light",1525,362,1554,374,.065,.012,blue,.009)
# Parent the removable headshell and cue joints to the shared mechanical axes.
arm=pivot("arm");head=pivot("head")
yaw=root("Arm yaw",arm.location)
lift=root("Arm elevation",(0,0,0),yaw)
bpy.context.view_layer.update()
keep_parent(arm,lift);keep_parent(head,lift)
pose(yaw,"rotation_euler",2,[(1,.59),(14,.59),(30,0),(82,0),(88,0),(98,.59)])
pose(lift,"rotation_euler",0,[(1,0),(9,0),(14,-.10),(26,-.10),(32,0),(82,0),(88,-.10),(98,-.10),(100,0)])
pose(pivot("Cue lever pivot"),"rotation_euler",0,[(1,0),(14,-.26),(30,0),(82,0),(88,-.26),(100,0)])
pose(motor,"rotation_euler",2,[(1,0),(14,0),(25,-.8),(52,-4.72),(70,-6.0),(82,-2*pi),(100,-2*pi)])
pose(fader,"location",1,[(1,fader.location.y),(108,fader.location.y),(122,fader.location.y+.32)])
pose(pivot("knob"),"rotation_euler",2,[(1,0),(108,0),(123,.7)])
# Reference UI is a separate flat overlay for art alignment only.
from pathlib import Path
hud_image=OUT/"原图局部"/"状态栏.png"
def overlay():
    from mathutils import Matrix
    bpy.ops.mesh.primitive_plane_add(size=1)
    o=bpy.context.object;o.name="Reference HUD • flat overlay"
    center=pt(166.5,436.5,.40)
    o.location=center+Vector((0,-H,C))*3;o.scale=(323/S,801/S,1)
    o.rotation_euler.x=math.acos(C)
    mat=bpy.data.materials.new("HUD artwork");mat.use_nodes=True
    nodes=mat.node_tree.nodes;links=mat.node_tree.links
    tex=nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(str(hud_image));tex.image.pack()
    em=nodes.new('ShaderNodeEmission');links.new(tex.outputs[0],em.inputs[0]);links.new(em.outputs[0],nodes.get('Material Output').inputs[0])
    o.data.materials.append(mat)
if hud_image.exists():overlay()
bpy.ops.object.camera_add()
cam=bpy.context.object;cam.location=(0,-H*14,C*14);cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=1672/S;s.camera=cam
s.render.engine='CYCLES';s.cycles.samples=5;s.view_settings.view_transform='Standard'
s.render.resolution_x=1672;s.render.resolution_y=941;s.render.resolution_percentage=82
s.render.fps=24;s.frame_end=140;s.frame_set(82)
for frame,text in [(5,"Stake"),(12,"Run"),(32,"Drop stylus"),(82,"Resolve"),(100,"Return"),(108,"Controls")]:
    s.timeline_markers.new(text,frame=frame)
s.render.filepath='//原图对位装配.png'
for a in bpy.context.screen.areas:
    if a.type=='VIEW_3D':
        a.spaces.active.region_3d.view_perspective='CAMERA'
        a.spaces.active.shading.color_type='MATERIAL'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"原图对位装配.blend"),compress=True)
s.render.filepath=str(OUT/"原图对位装配.png");bpy.ops.render.render(write_still=True)
