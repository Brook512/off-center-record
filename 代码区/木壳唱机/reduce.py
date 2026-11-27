"""Fit a Studio mesh to the measured guide, reduce with Blender and render the deliverable."""
import bpy,sys,json,math
from pathlib import Path
import numpy as np
from mathutils import Vector,Matrix,kdtree
from math import pi
HERE=Path(__file__).resolve().parent
OUT=HERE.parents[1]/"资源区"/"模型"/"原图拆件"
key,tmp=sys.argv[sys.argv.index('--')+1:]
budgets={'arm':6000,'head':5600,'bearing':7200,'record':4400,'cap':960,'start':960,'fader':1000,'knob':2400}
bpy.ops.wm.open_mainfile(filepath=str(OUT/'原图对位基准.blend'))
s=bpy.context.scene;template=bpy.data.objects[key]
dep=bpy.context.evaluated_depsgraph_get()
rng=np.random.default_rng(14)
def template_points():
    allp=[];alltris=[]
    for ob in template.children_recursive:
        if ob.type not in {'MESH','CURVE','FONT'}:continue
        ev=ob.evaluated_get(dep);me=ev.to_mesh();me.calc_loop_triangles()
        v=np.array([list(template.matrix_world.inverted()@ev.matrix_world@p.co) for p in me.vertices])
        t=np.array([list(tr.vertices) for tr in me.loop_triangles],dtype='i4')
        if len(t):
            alltris.append(t+sum(len(x) for x in allp));allp.append(v)
        ev.to_mesh_clear()
    return np.concatenate(allp),np.concatenate(alltris)
def sample(v,t,n):
    tri=v[t]
    weights=np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)
    tri=tri[rng.choice(len(t),n,p=weights/weights.sum())]
    uv=rng.random((n,2));uv[uv.sum(1)>1]=1-uv[uv.sum(1)>1]
    return tri[:,0]+uv[:,0,None]*(tri[:,1]-tri[:,0])+uv[:,1,None]*(tri[:,2]-tri[:,0])
ref,rt=template_points()
src=np.load(tmp);v=src['v'];t=src['t'];rgb=src['c']
source=sample(v,t,1100);target=sample(ref,rt,1800)
def tree(points):
    kd=kdtree.KDTree(len(points))
    for i,p in enumerate(points):kd.insert(p,i)
    kd.balance();return kd
kd=tree(target)
def rot(angle,axis):return np.array(Matrix.Rotation(angle,3,axis))
# Compare six candidate up vectors and 24 azimuths. Fit scale and centre once per pose.
def bounds(x):return np.quantile(x,[.007,.993],axis=0)
rl,rh=bounds(target)
rd=max(rh-rl)
def assess(R):
    w=source@R.T
    low,high=bounds(w);sc=rd/max(high-low);off=(rh+rl-(high+low)*sc)*.5
    d=np.array([kd.find(p)[2] for p in (w[::2]*sc+off)])
    return np.mean(np.minimum(d,.18*rd)**2),sc,off
best=None
for orient in [np.eye(3),rot(pi,'X'),rot(pi/2,'X'),rot(-pi/2,'X'),rot(pi/2,'Y'),rot(-pi/2,'Y')]:
    for a in range(0,360,15):
        R=rot(a*pi/180,'Z')@orient
        err,sc,off=assess(R)
        if best is None or err<best[0]:best=(err,R,sc,off)
for step in (7,3,1):
    for axis in 'ZXY':
        basis=best[1]
        for a in (-step,step):
            R=rot(a*pi/180,axis)@basis;err,sc,off=assess(R)
            if err<best[0]:best=(err,R,sc,off)
err,R,sc,off=best
v=(v@R.T*sc+off).astype('f4')
for ob in list(s.objects):bpy.data.objects.remove(ob,do_unlink=True)
mesh=bpy.data.meshes.new(key);mesh.from_pydata(v.tolist(),[],t.tolist());mesh.update()
o=bpy.data.objects.new(key,mesh);s.collection.objects.link(o)
c=mesh.color_attributes.new(name='Pigment',type='BYTE_COLOR',domain='POINT')
srgb=np.column_stack((rgb/255,np.ones(len(rgb)))).astype('f4')
c.data.foreach_set('color_srgb',srgb.ravel())
mesh.color_attributes.active_color=c
bpy.context.view_layer.objects.active=o;o.select_set(True)
mod=o.modifiers.new('LOD quadric collapse','DECIMATE')
mod.ratio=min(1,(budgets[key]-8)/max(len(mesh.polygons),1))
bpy.ops.object.modifier_apply(modifier=mod.name)
o.data.calc_loop_triangles();after=len(o.data.loop_triangles)
for polygon in o.data.polygons:polygon.use_smooth=True
mat=bpy.data.materials.new("Tripo • sampled pigment");mat.use_nodes=True
nd=mat.node_tree.nodes;links=mat.node_tree.links
col=nd.new('ShaderNodeVertexColor');col.layer_name='Pigment'
p=nd.get('Principled BSDF');links.new(col.outputs['Color'],p.inputs['Base Color'])
p.inputs['Roughness'].default_value=.43
o.data.materials.append(mat)
path=OUT/'低模';path.mkdir(exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(path/(key+'.glb')),use_selection=True,export_format='GLB',export_yup=True,export_animations=False,export_colors=True) if 'export_colors' in bpy.ops.export_scene.gltf.get_rna_type().properties else bpy.ops.export_scene.gltf(filepath=str(path/(key+'.glb')),use_selection=True,export_format='GLB',export_animations=False)
# Blend source stores the toon nodes. Keep interoperable base colour in the GLB.
coords=nd.new('ShaderNodeTexCoord')
def vec(op,a,b=None):
    n=nd.new('ShaderNodeVectorMath');n.operation=op;links.new(a,n.inputs[0])
    if b is not None:n.inputs[1].default_value=b
    return n.outputs[1 if op=='DOT_PRODUCT' else 0]
sph=vec('NORMALIZE',vec('SUBTRACT',coords.outputs['Generated'],(.5,.5,.5)))
normal=nd.new('ShaderNodeVectorTransform');normal.vector_type='NORMAL';normal.convert_from='OBJECT';normal.convert_to='WORLD';links.new(sph,normal.inputs[0])
mix=nd.new('ShaderNodeMixRGB');mix.inputs[0].default_value=.16 if key=='record' else .35;links.new(nd.new('ShaderNodeNewGeometry').outputs['Normal'],mix.inputs[1]);links.new(normal.outputs[0],mix.inputs[2])
shade=vec('DOT_PRODUCT',vec('NORMALIZE',mix.outputs[0]),(-.40,.34,.85))
ramp=nd.new('ShaderNodeValToRGB');ramp.color_ramp.interpolation='CONSTANT';ramp.color_ramp.elements.remove(ramp.color_ramp.elements[1])
for i,(at,lum) in enumerate([(0,.34),(.23,.60),(.53,.84),(.82,1.16)]):
    e=ramp.color_ramp.elements.new(at) if i else ramp.color_ramp.elements[0];e.color=(lum,lum,lum,1)
links.new(shade,ramp.inputs[0])
mul=nd.new('ShaderNodeMixRGB');mul.blend_type='MULTIPLY';mul.inputs[0].default_value=1;links.new(col.outputs[0],mul.inputs[1]);links.new(ramp.outputs[0],mul.inputs[2])
em=nd.new('ShaderNodeEmission');links.new(mul.outputs[0],em.inputs[0]);links.new(em.outputs[0],nd.get('Material Output').inputs['Surface'])
o['source']='Tripo Studio / four view reconstruction'
o['source_triangles']=int(src['before']);o['reduced_triangles']=after
bpy.context.preferences.filepaths.save_version=0
preview=OUT/'低模预览';preview.mkdir(exist_ok=True)
bpy.ops.object.camera_add();cam=bpy.context.object;cam.data.type='ORTHO';s.camera=cam
center=Vector((rh+rl)*.5);cam.data.ortho_scale=rd*1.30
cam.location=center+Vector((0,-1,1.1))*8;cam.rotation_euler=(center-cam.location).to_track_quat('-Z','Y').to_euler()
s.render.engine='CYCLES';s.cycles.samples=4;s.render.film_transparent=True
s.render.resolution_x=s.render.resolution_y=576;s.render.resolution_percentage=100;s.view_settings.view_transform='Standard'
bpy.ops.wm.save_as_mainfile(filepath=str(path/(key+'.blend')),compress=True)
s.render.filepath=str(preview/(key+'.png'));bpy.ops.render.render(write_still=True)
stats={'part':key,'source_triangles':int(src['before']),'cluster_triangles':len(t),'final_triangles':after,'target_triangles':budgets[key],'normalised_fit_rms':round(np.sqrt(err)/rd,4)}
(preview/(key+'.json')).write_text(json.dumps(stats,indent=2),encoding='utf8')
print(stats)
