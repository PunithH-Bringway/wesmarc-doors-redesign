# Smoke test: a plain door leaf in a frame, rendered headless. Not the real model.
import bpy, sys
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
def box(name, size, loc, col):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object; o.name = name; o.scale = size
    m = bpy.data.materials.new(name); m.use_nodes = True
    m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = col
    m.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.45
    o.data.materials.append(m)
oak = (0.55, 0.38, 0.22, 1)
box("leaf", (0.9, 0.045, 2.1), (0, 0, 1.05), oak)
box("jamb_l", (0.06, 0.15, 2.2), (-0.48, 0.03, 1.1), oak)
box("jamb_r", (0.06, 0.15, 2.2), (0.48, 0.03, 1.1), oak)
box("head", (1.02, 0.15, 0.06), (0, 0.03, 2.2), oak)
box("wall", (4, 0.12, 3), (0, 0.06, 1.5), (0.93, 0.92, 0.9, 1))
bpy.data.objects["wall"].scale.x = 4
bpy.ops.object.camera_add(location=(1.6, -4.2, 1.3), rotation=(1.45, 0, 0.36)); s.camera = bpy.context.object
bpy.ops.object.light_add(type='AREA', location=(-2, -3, 3)); bpy.context.object.data.energy = 900; bpy.context.object.data.size = 3
w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (0.94, 0.94, 0.93, 1)
s.render.engine = 'BLENDER_EEVEE' if 'BLENDER_EEVEE' in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE_NEXT'
s.render.resolution_x, s.render.resolution_y = 1200, 1500
s.render.filepath = sys.argv[-1]
bpy.ops.render.render(write_still=True)
