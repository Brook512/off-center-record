"""Run with Blender 5.1 in background. Read the split source; never save it."""
import bpy
from pathlib import Path
here=Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(here.parent/'models'/'sampler.blend'))
root=bpy.data.objects['Sampler']
# Both reel seats are attached to the tape housing. Only the toothed hubs spin.
for o in root.children_recursive:
    if o.name.startswith('Reel seat') and o.parent.name!='Tape':
        old=o.matrix_world.copy()
        o.parent=bpy.data.objects['Tape']
        o.matrix_world=old
bpy.context.view_layer.update()
# Thicker screen-print geometry for the overhead camera. Fit the source bounding box.
def relabel(o,font):
    text=o.name.split(' • ')[1].split('.')[0]
    if len(text)>8 or not text.strip():return
    cu=bpy.data.curves.new('Label','FONT')
    cu.font=font
    cu.body=text
    cu.size=1
    cu.resolution_u=5
    cu.offset=.002 if not text.isascii() else .004
    cu.extrude=.025
    cu.fill_mode='BOTH'
    tmp=bpy.data.objects.new('Label',cu)
    bpy.context.scene.collection.objects.link(tmp)
    mesh=bpy.data.meshes.new_from_object(tmp)
    if len(mesh.vertices)>0:
        mn=[min(v.co[q] for v in mesh.vertices) for q in range(3)]
        mx=[max(v.co[q] for v in mesh.vertices) for q in range(3)]
        lo=[min(v.co[q] for v in o.data.vertices) for q in range(3)]
        hi=[max(v.co[q] for v in o.data.vertices) for q in range(3)]
        for v in mesh.vertices:
            for q in range(3):
                v.co[q]=(hi[q]+lo[q])/2+((v.co[q]-mn[q])/max(.0001,mx[q]-mn[q])-.5)*(hi[q]-lo[q])*(1.3 if q==2 else 1)
        mesh.materials.append(o.data.materials[0])
        mesh.update()
        o.data=mesh
    bpy.data.objects.remove(tmp,do_unlink=True)
    bpy.data.curves.remove(cu)
fontfile=Path('C:/Windows/Fonts/msyhbd.ttc')
if fontfile.is_file():
    font=bpy.data.fonts.load(str(fontfile))
    for o in list(root.children_recursive):
        if o.name.startswith('Print • ') and not o.users_collection[0].name.startswith('03'):relabel(o,font)
    bpy.data.fonts.remove(font,do_unlink=True)
bpy.ops.object.select_all(action='DESELECT')
root.select_set(True)
for ob in root.children_recursive:
    cat=ob.users_collection[0].name.split(' • ')[0]
    # Static notes are replaced with the live score. The gasket and glass remain.
    if cat=='03' and ob.name not in ['Display gasket','LCD • removable']:continue
    if ob.type=='MESH':
        # Preserve label clearance when viewing the instrument relief at 27 degrees.
        if cat in ('08.1','08.5') and ob.name.startswith(('Conga','Drum','Hoop','Membrane','Snare','Stave','Tension','Tie rod','Wooden tip')):
            ob.location.y-=.155 if cat=='08.5' else .085
        ob['part']=ob.name
        ob['groupId']=cat
    ob.select_set(True)
bpy.context.view_layer.objects.active=root
bpy.ops.export_scene.gltf(filepath=str(here/'parts.glb'),use_selection=True,
    export_format='GLB',export_extras=True,export_yup=True,export_animations=False,
    export_texcoords=False,export_cameras=False,export_lights=False,export_normals=True,
    export_tangents=False,export_materials='EXPORT',export_unused_images=False)
print('Parts exported',len(bpy.context.selected_objects))
