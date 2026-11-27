"""Prepare independent low-poly guides in local coordinates. These are not Tripo exports."""
from pathlib import Path
import bpy,json
from mathutils import Matrix
out=Path(__file__).resolve().parents[2]/'资源区'/'模型'/'原图拆件'
folder=out/'本地对位低模'
folder.mkdir(exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=str(out/'原图对位基准.blend'))
for mat in bpy.data.materials:
    if not mat.use_nodes:continue
    mat.node_tree.nodes.clear()
    p=mat.node_tree.nodes.new('ShaderNodeBsdfPrincipled')
    p.inputs['Base Color'].default_value=mat.diffuse_color
    p.inputs['Metallic'].default_value=.50 if 'Nickel' in mat.name else .04
    p.inputs['Roughness'].default_value=.45
    mat.node_tree.links.new(p.outputs[0],mat.node_tree.nodes.new('ShaderNodeOutputMaterial').inputs[0])
stats={}
for key in ('arm','head','bearing','record','cap','start','fader','knob'):
    parent=bpy.data.objects[key]
    originals=[o for o in parent.children_recursive if o.type in ('MESH','CURVE','FONT')]
    dep=bpy.context.evaluated_depsgraph_get()
    meshes=[];before=after=0
    for orig in originals:
        ev=orig.evaluated_get(dep)
        me=bpy.data.meshes.new_from_object(ev,depsgraph=dep)
        me.transform(parent.matrix_world.inverted()@orig.matrix_world)
        me.calc_loop_triangles();n=len(me.loop_triangles);before+=n
        ob=bpy.data.objects.new(orig.name+'.lod',me);bpy.context.scene.collection.objects.link(ob)
        meshes.append(ob)
        if n>60:
            bpy.context.view_layer.objects.active=ob
            mod=ob.modifiers.new('Preserve silhouette','DECIMATE')
            keep={'record':.14,'bearing':.27,'knob':.21,'arm':.43}.get(key,.46)
            mod.ratio=min(1,max(keep,52/n));bpy.ops.object.modifier_apply(modifier=mod.name)
        ob.data.calc_loop_triangles();after+=len(ob.data.loop_triangles)
    bpy.ops.object.select_all(action='DESELECT')
    for ob in meshes:ob.select_set(True)
    bpy.context.view_layer.objects.active=meshes[0]
    bpy.ops.object.join();obj=bpy.context.object;obj.name=key+'_guide_LOD'
    bpy.ops.export_scene.gltf(filepath=str(folder/(key+'.glb')),use_selection=True,export_format='GLB',export_animations=False)
    bpy.data.objects.remove(obj,do_unlink=True)
    stats[key]={'source_triangles':before,'lod_triangles':after}
(folder/'三角面.json').write_text(json.dumps(stats,indent=2),encoding='utf8')
