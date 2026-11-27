"""Reconstruct visible silhouettes from the approved image, then photograph each part.
Coordinates below are measurements on 03-木壳家用机.png; Z is estimated from overlaps.
Run with Blender 5.1 --background --factory-startup --python reference_views.py.
"""
import sys,math
from pathlib import Path
import bpy
from mathutils import Vector
from math import cos,sin,pi,radians
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
bpy.ops.wm.read_factory_settings(use_empty=True)
from parts_common import *
OUT=HERE.parents[1]/"资源区"/"模型"/"原图拆件"
OUT.mkdir(parents=True,exist_ok=True)
scene=bpy.context.scene
S=180
C=.77
H=math.sqrt(1-C*C)
def px(x,y,z):
    return Vector(((x-836)/S, (470-y-z*S*H)/(S*C), z))
def cyl(n,a,b,r,mat,parent):
    a,b=Vector(a),Vector(b)
    ob=disc(n,(a+b)*.5,r,(b-a).length,mat,parent)
    ob.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
    return ob
def ringmesh(n,ro,ri,z,h,m,parent,segments=160):
    verts=[];faces=[]
    for zz,r in [(z,ro),(z,ri),(z+h,ro),(z+h,ri)]:
        verts.extend([(r*cos(i*2*pi/segments),r*sin(i*2*pi/segments),zz) for i in range(segments)])
    for a,b in [(1,0),(0,2),(2,3),(3,1)]:
        for i in range(segments):
            j=(i+1)%segments
            faces.append((a*segments+i,a*segments+j,b*segments+j,b*segments+i))
    me=bpy.data.meshes.new(n);me.from_pydata(verts,[],faces);me.update()
    ob=bpy.data.objects.new(n,me);scene.collection.objects.link(ob)
    return attach(ob,n,(0,0,0),m,parent)
def curved(n,pts,rad,mat,parent):
    cv=bpy.data.curves.new(n,'CURVE');cv.dimensions='3D';cv.resolution_u=10
    cv.bevel_depth=rad;cv.bevel_resolution=4;cv.use_fill_caps=True
    sp=cv.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
    for v,co in zip(sp.bezier_points,pts):
        v.co=co;v.handle_left_type=v.handle_right_type='AUTO'
    ob=bpy.data.objects.new(n,cv);scene.collection.objects.link(ob)
    return attach(ob,n,(0,0,0),mat,parent)
def face(n,xy,z,mat,parent):
    me=bpy.data.meshes.new(n);me.from_pydata([(x,y,z) for x,y in xy],[],[list(range(len(xy)))])
    ob=bpy.data.objects.new(n,me);scene.collection.objects.link(ob)
    return attach(ob,n,(0,0,0),mat,parent)
def bevel(o,width=.012):
    b=o.modifiers.new("Radius",'BEVEL');b.width=width;b.segments=3
def drills(ob,holes):
    bpy.context.view_layer.objects.active=ob
    for x,y,rad in holes:
        bpy.ops.mesh.primitive_cylinder_add(vertices=28,radius=rad,depth=1)
        tool=bpy.context.object;tool.parent=ob;tool.location=(x,y,0)
        bpy.context.view_layer.update()
        mod=ob.modifiers.new("Perforation",'BOOLEAN');mod.operation='DIFFERENCE';mod.object=tool
        bpy.context.view_layer.objects.active=ob;bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.data.objects.remove(tool,do_unlink=True)
    bevel(ob,.009)
parts={}
def mount(key,x,y,z):
    parts[key]=root(key,px(x,y,z))
    return parts[key]
def rel(r,x,y,z):return px(x,y,z)-r.location
arm=mount("arm",1392,151,.58)
points=[(1392,151,.58),(1360,194,.53),(1338,237,.49),(1327,300,.45),(1312,345,.41),(1284,386,.38),(1236,416,.36),(1163,453,.33)]
curved("Swept nickel S tube",[rel(arm,*p) for p in points],.057,chrome,arm)
for n,a,b,r,m in [
 ("Pivot spindle",(1366,193,.52),(1428,109,.63),.092,chrome),
 ("Pivot black collar",(1380,174,.56),(1389,162,.57),.11,black),
 ("Counterweight shaft",(1412,125,.62),(1453,67,.67),.085,chrome),
 ("Counterweight rubber neck",(1435,87,.66),(1446,70,.69),.16,black),
 ("Cylindrical counterweight",(1445,70,.69),(1478,32,.76),.239,chrome),
 ("Weight rim",(1474,37,.75),(1481,28,.77),.226,black),
 ("Headshell socket",(1196,438,.35),(1141,465,.32),.092,chrome),
 ("Lock ring",(1168,451,.34),(1157,456,.33),.107,chrome),
 ("Socket seam",(1174,449,.34),(1170,451,.34),.096,black)]:
    cyl(n,rel(arm,*a),rel(arm,*b),r,m,arm)
head=mount("head",1141,465,.32)
end=rel(head,1020,537,.30);end.z=0
axis=end.normalized()
head.rotation_euler.z=math.atan2(-axis.x,axis.y)
L=end.length
shell=box("Slotted top",(0,L*.52,0),(.187,L,.073),black,0,head)
drills(shell,[(0,-L*.29,.049),(0,-L*.11,.038),(0,L*.04,.055),(0,L*.31,.024)])
for x in [-.045,.045]:
    box("Nickel screw",(x,L*.90,.043),(.032,.059,.018),chrome,.008,head)
box("Cartridge body",(0,L*.74,-.067),(.15,L*.42,.077),cream,.018,head)
box("Amber stylus holder",(0,L*.89,-.113),(.131,.115,.038),gold,.01,head)
curved("Stylus",[(0,L*.90,-.117),(0,L*.975,-.162),(0,L,-.176)],.009,chrome,head)
curved("Curved finger lift",[(-.065,L*.53,-.01),(-.15,L*.54,-.006),(-.25,L*.63,.006),(-.32,L*.72,.017)],.024,chrome,head)
bearing=mount("bearing",1380,199,.1)
for n,r,z,h,m in [("Foot",.906,.015,.075,black),("Nickel bezel",.865,.078,.064,chrome),("Bearing housing",.687,.14,.09,black),("Bearing cover",.62,.195,.05,chrome),("Central bearing",.32,.252,.12,black)]:
    disc(n,(0,0,z),r,h,m,bearing)
gimbal=root("Gimbal",(-.01,.06,.30),bearing);gimbal.rotation_euler.z=radians(-33)
for x in (-.251,.251):
    box("Fork upright",(x,0,.14),(.09,.14,.38),chrome,.027,gimbal)
box("Fork bridge",(0,0,.329),(.58,.145,.092),chrome,.024,gimbal)
cyl("Axle",(-.32,0,.18),(.32,0,.18),.070,black,gimbal)
dial=disc("Antiskate dial",(.62,-.03,.31),.171,.15,chrome,bearing)
for i in range(14):
    a=i*2*pi/14
    cylinder=disc("Dial knurl",(.62+.17*cos(a),-.03+.17*sin(a),.32),.009,.083,black,bearing)
# Cue lever gets its own pivot, independent of the stationary bearing.
cue=root("Cue lever pivot",px(1435,235,.29))
cyl("Cue lever",(0,0,0),rel(cue,1468,329,.28),.021,chrome,cue)
cyl("Lift lever grip",rel(cue,1461,307,.28),rel(cue,1473,339,.28),.041,black,cue)
record=mount("record",844,347,.15)
ringmesh("LP",2.147,.037,0,.023,vinyl,record,240)
for i in range(21):
    r=.83+i*.064
    ring("Pressed groove",0,0,.024,r,.0028,groove,record)
ringmesh("Olive label",.79,.037,.024,.004,green,record)
ring("Label keyline",0,0,.030,.733,.008,light,record)
for a,b in [((-.008,.14),(-.045,.26)),((-.03,.20),(.13,.34))]:
    line("Leaf stem",[(*a,.033),(*b,.033)],.011,light,record)
for x,y,angle,length in [(-.042,.25,2.65,.22),(.055,.28,.6,.25),(.03,.205,-.12,.20)]:
    d=Vector((cos(angle),sin(angle)));n=Vector((-d.y,d.x))
    pts=[Vector((x,y))+d*length*t+n*width*length for t,width in [(0,0),(.32,.17),(.69,.18),(1,0),(.72,-.15),(.35,-.13)]]
    face("Sprout",pts,.033,light,record)
for i,width in enumerate([.44,.27,.36]):
    box("Sleeve print",(0,-.29-i*.042,.033),(width,.012,.004),light,0,record)
cap=mount("cap",424,844,.07)
def lathe(n,profile,m,parent,sides=96):
    verts=[];faces=[]
    for rad,z in profile:
        verts.extend([(rad*cos(2*pi*i/sides),rad*sin(2*pi*i/sides),z) for i in range(sides)])
    faces.append(tuple(reversed(range(sides))))
    for k in range(len(profile)-1):
        for i in range(sides):
            j=(i+1)%sides;faces.append((k*sides+i,k*sides+j,(k+1)*sides+j,(k+1)*sides+i))
    faces.append(tuple(range((len(profile)-1)*sides,len(profile)*sides)))
    me=bpy.data.meshes.new(n);me.from_pydata(verts,[],faces);me.update()
    ob=bpy.data.objects.new(n,me);scene.collection.objects.link(ob)
    return attach(ob,n,(0,0,0),m,parent)
lathe("Ivory cap",[(.307,0),(.335,.023),(.335,.126),(.326,.151),(.30,.166)],cream,cap)
start=mount("start",1462,839,.07)
box("Olive rocker",(0,0,.096),(1.49,.566,.185),green,.074,start)
fader=mount("fader",1537,532,.18)
box("Metal fader",(0,0,.048),(.310,.212,.098),chrome,.023,fader)
for y in (-.081,.065):box("Folded thumb lip",(0,y,.102),(.313,.047,.076),chrome,.016,fader)
knob=mount("knob",406,604,.10)
lathe("Knurled rim",[(.216,0),(.253,.023),(.253,.15),(.239,.182),(.225,.19)],chrome,knob)
for i in range(44):
    a=2*pi*i/44
    cyl("Grip flute",(.253*cos(a),.253*sin(a),.032),(.253*cos(a),.253*sin(a),.139),.004,black,knob)
for i in range(8):
    a=i*pi/4
    pts=[(0,0)]+[(.224*cos(a+j*pi/96),.224*sin(a+j*pi/96)) for j in range(25)]
    face("Radial brushed facet",pts,.192,[plate,chrome,cream,chrome][i%4],knob)
# Store the calibrated source in neutral positions. Render with its shader for design QA.
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"原图对位基准.blend"),compress=True)
# Use neutral studio lighting for reconstruction inputs.
for mat in list(bpy.data.materials):
    if not mat.use_nodes:continue
    mat.node_tree.nodes.clear()
    p=mat.node_tree.nodes.new("ShaderNodeBsdfPrincipled")
    p.inputs["Base Color"].default_value=mat.diffuse_color
    p.inputs["Metallic"].default_value=.47 if "Nickel" in mat.name else .03
    p.inputs["Roughness"].default_value=.34
    mat.node_tree.links.new(p.outputs[0],mat.node_tree.nodes.new("ShaderNodeOutputMaterial").inputs[0])
scene.world=bpy.data.worlds.new("Softbox");scene.world.color=(.25,)*3
def lamp(energy,size):
    bpy.ops.object.light_add(type='AREA');o=bpy.context.object;o.data.energy=energy;o.data.size=size;return o
lamps=[lamp(480,5),lamp(330,5),lamp(250,3)]
bpy.ops.object.camera_add();cam=bpy.context.object;cam.data.type='ORTHO';scene.camera=cam
scene.render.engine='CYCLES';scene.cycles.samples=6;scene.cycles.use_denoising=True
scene.render.resolution_x=scene.render.resolution_y=768;scene.render.resolution_percentage=100
scene.render.film_transparent=True;scene.view_settings.view_transform='AgX'
for ob in scene.objects:
    if ob.type in {'MESH','CURVE','FONT'}:ob.hide_render=True
for key,parent in parts.items():
    visible=[o for o in parent.children_recursive if o.type in {'MESH','CURVE','FONT'}]
    for o in visible:o.hide_render=False
    bpy.context.view_layer.update();dep=bpy.context.evaluated_depsgraph_get();points=[]
    for ob in visible:
        ev=ob.evaluated_get(dep);me=ev.to_mesh()
        points.extend(ev.matrix_world@v.co for v in me.vertices);ev.to_mesh_clear()
    low=Vector([min(v[k] for v in points) for k in range(3)])
    high=Vector([max(v[k] for v in points) for k in range(3)])
    center=(low+high)*.5;cam.data.ortho_scale=max(high-low)*1.22
    for o,ofs in zip(lamps,[(-3,-4,6),(4,2,4),(-3,3,3)]):
        o.location=center+Vector(ofs);o.rotation_euler=(center-o.location).to_track_quat('-Z','Y').to_euler()
    path=OUT/'多视图'/key;path.mkdir(exist_ok=True,parents=True)
    for name,angle in [('front',0),('left',-90),('right',90),('back',180)]:
        a=radians(angle)
        cam.location=center+Vector((sin(a),-cos(a),1.1))*7
        cam.rotation_euler=(center-cam.location).to_track_quat('-Z','Y').to_euler()
        scene.render.filepath=str(path/(key+'_'+name+'.png'));bpy.ops.render.render(write_still=True)
    for o in visible:o.hide_render=True
