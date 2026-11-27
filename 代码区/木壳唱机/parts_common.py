import bpy
from math import pi,sin,cos
from mathutils import Matrix
scene=bpy.context.scene
def color(hexcode):
    rgb = [int(hexcode[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in rgb)+(1,)

def enamel(name, shades, bend=.3):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = color(shades[-2])
    mat.use_nodes = True
    n, link = mat.node_tree.nodes, mat.node_tree.links.new
    n.clear()
    def vector(op, a, b=None):
        node = n.new("ShaderNodeVectorMath")
        node.operation = op
        link(a, node.inputs[0])
        if b is not None: node.inputs[1].default_value = b
        return node.outputs[1 if op == "DOT_PRODUCT" else 0]
    local = n.new("ShaderNodeTexCoord").outputs["Generated"]
    sphere = vector("NORMALIZE", vector("SUBTRACT", local, (.5,.5,.5)))
    world = n.new("ShaderNodeVectorTransform")
    world.vector_type, world.convert_from, world.convert_to = 'NORMAL','OBJECT','WORLD'
    link(sphere, world.inputs[0])
    mix=n.new("ShaderNodeMixRGB")
    mix.inputs[0].default_value=bend
    link(n.new("ShaderNodeNewGeometry").outputs["Normal"],mix.inputs[1])
    link(world.outputs[0],mix.inputs[2])
    lit=vector("DOT_PRODUCT",vector("NORMALIZE",mix.outputs[0]),(-.42,.36,.83))
    ramp=n.new("ShaderNodeValToRGB")
    ramp.label="Four hard light bands"
    ramp.color_ramp.interpolation='CONSTANT'
    ramp.color_ramp.elements.remove(ramp.color_ramp.elements[1])
    for i,(p,c) in enumerate(zip((0,.22,.56,.82),shades)):
        e=ramp.color_ramp.elements.new(p) if i else ramp.color_ramp.elements[0]
        e.color=color(c)
    link(lit,ramp.inputs[0])
    em=n.new("ShaderNodeEmission")
    link(ramp.outputs[0],em.inputs[0])
    link(em.outputs[0],n.new("ShaderNodeOutputMaterial").inputs["Surface"])
    return mat

cream=enamel("01 • Porcelain",["756455","ab947a","dfcbae","f6e7cb"],.38)
plate=enamel("02 • Champagne",["63584c","9f917f","cdbfac","eadcc8"],.12)
chrome=enamel("03 • Nickel",["393d40","6e7674","b8b9ab","f7edd5"],.66)
black=enamel("04 • Rubber",["171918","202321","303330","41443d"],.3)
vinyl=enamel("05 • Pressed vinyl",["131518","1b1d20","24262a","38393c"],.19)
green=enamel("06 • Olive",["343c2e","505c3c","758057","99a171"],.33)
wood=enamel("07 • Walnut",["513024","70432d","926043","b78053"],.15)
gold=enamel("08 • Signal amber",["ac571c","d58521","ffc049","ffe28c"],.28)
ink=enamel("09 • Screen print",["202824"]*4,0)
light=enamel("10 • Cream print",["f3e5c0"]*4,0)
groove=enamel("11 • Groove",["39383a"]*4,0)
blue=enamel("12 • Pilot lamp",["86c5bc"]*4,0)

def attach(o,name,p,m=None,parent=None):
    o.name=name
    o.parent=parent
    o.location=p
    if m: o.data.materials.append(m)
    return o

def root(name,p,parent=None):
    o=bpy.data.objects.new(name,None)
    scene.collection.objects.link(o)
    o.empty_display_type='PLAIN_AXES'
    o.empty_display_size=.15
    return attach(o,name,p,parent=parent)

def box(name,p,size,m,bevel=.035,parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o=bpy.context.object
    o.data.transform(Matrix.Diagonal((*size,1)))
    if bevel:
        mod=o.modifiers.new("Machined edges",'BEVEL')
        mod.width=bevel
        mod.segments=3
    return attach(o,name,p,m,parent)

def disc(name,p,r,d,m,parent=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=d)
    o=bpy.context.object
    return attach(o,name,p,m,parent)

def line(name,pts,r,m,parent=None,closed=False):
    cv=bpy.data.curves.new(name,'CURVE')
    cv.dimensions='3D'
    cv.resolution_u=1
    cv.bevel_depth=r
    cv.bevel_resolution=3
    spline=cv.splines.new('POLY')
    spline.points.add(len(pts)-1)
    for v,co in zip(spline.points,pts): v.co=(*co,1)
    spline.use_cyclic_u=closed
    o=bpy.data.objects.new(name,cv)
    scene.collection.objects.link(o)
    return attach(o,name,(0,0,0),m,parent)

def ring(name,x,y,z,r,width,m,parent=None):
    pts=[(x+r*cos(i*pi/72),y+r*sin(i*pi/72),z) for i in range(144)]
    return line(name,pts,width,m,parent,True)

def label(t,p,size,m=ink,parent=None):
    cv=bpy.data.curves.new(t,'FONT')
    cv.body=t
    cv.size=size
    cv.align_x=cv.align_y='CENTER'
    o=bpy.data.objects.new(t,cv)
    scene.collection.objects.link(o)
    return attach(o,t,p,m,parent)

def pose(obj,prop,axis,keys):
    for frame,val in keys:
        getattr(obj,prop)[axis]=val
        obj.keyframe_insert(data_path=prop,index=axis,frame=frame)

def press(o,f):
    z=o.location.z
    pose(o,'location',2,[(1,z),(f,z),(f+2,z-.075),(f+6,z)])

def icon(i,parent,sz,z,m):
    # These six small line illustrations remain replaceable as the player's set changes.
    drawings=[
        [[(0,.86),(-.48,.08),(-.44,-.38),(-.21,-.61),(.21,-.61),(.44,-.38),(.48,.08),(0,.86)]],
        [[(-.55,-.42),(-.28,-.54),(-.13,-.3),(-.13,.54),(.55,.7),(.55,-.18),(.32,-.37),(.12,-.3)]],
        [[(-.64,.32),(-.35,.62),(.36,.62),(.64,.32),(0,-.73),(-.64,.32)]],
        [[(-.18,-.65),(.02,.03),(.26,.4),(.7,.54),(.5,.12),(.02,.03),(-.22,.3),(-.66,.36),(-.45,.02),(.02,.03)]],
        [[(-.2,.73),(.16,.38),(-.16,.03),(.22,-.27),(-.15,-.65)]],
        [[(-.74,-.35),(-.38,.44),(0,-.35),(.38,.44),(.74,-.35)]]]
    for chain in drawings[i]:
        line("Symbol.%d"%i,[(x*sz,y*sz,z) for x,y in chain],sz*.115,m,parent)
