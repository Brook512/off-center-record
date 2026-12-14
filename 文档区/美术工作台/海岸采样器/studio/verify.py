"""Background validation of Studio GLB hierarchy, meshes and stylus contact in Blender 5.1."""
from pathlib import Path
import bpy, json, math, struct
from mathutils import Vector

root=Path(__file__).resolve().parent
for name in ('studio','turntable','pedals'):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    file=root/(name+'.glb')
    data=file.read_bytes()
    assert data[:4]==b'glTF' and len(data)==struct.unpack_from('<I',data,8)[0]
    doc=json.loads(data[20:20+struct.unpack_from('<I',data,12)[0]])
    assert all('bufferView' in im for im in doc.get('images',[]))
    assert 'FINISHED' in bpy.ops.import_scene.gltf(filepath=str(file))
    bpy.context.view_layer.update()
    O=bpy.data.objects
    meshes=[o for o in O if o.type=='MESH']
    for o in meshes:
        assert all(math.isfinite(c) for v in o.data.vertices for c in v.co)
    if name=='studio':
        for part in ('Room','Desk','Accessories','Bay','Furniture','Pedals','Turntable'):
            assert O[part].parent==O['Studio']
    if name!='pedals':
        for child,parent in [('Stylus','Cartridge'),('Cartridge','ArmLift'),('ArmLift','ArmSwing'),('Vinyl','Platter'),('Platter','Turntable')]:
            assert O[child].parent==O[parent],(child,parent)
        inv=O['Turntable'].matrix_world.inverted()
        tip=min((inv@o.matrix_world@v.co for o in O['Stylus'].children_recursive if o.type=='MESH' for v in o.data.vertices),key=lambda v:v.z)
        reach=(tip-Vector((-.185,.029,.284))).length
        assert .21<reach<.5 and abs(tip.z-.284)<.001,tuple(tip)
        print('Stylus verified',tuple(round(c,5) for c in tip),'r',round(reach,5))
    if name!='turntable':
        for g in ('Delay','Reverb','Compressor','Drive'):
            assert O[g].parent==O['Pedals']
            assert O[g+'Switch'].parent==O[g]
            assert O[g+'Knob1'].parent==O[g]
    print('Verified',name,len(meshes),'meshes',len(doc.get('images',[])),'images')
for f in ('preview','detail'):
    data=(root/(f+'.png')).read_bytes()
    assert struct.unpack_from('>II',data,16)==(1920,1080)
print('Studio checks complete.')
