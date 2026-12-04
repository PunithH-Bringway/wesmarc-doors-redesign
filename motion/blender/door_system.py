"""Wesmarc door system: rebated leaf in a wall-wrap frame, set in a wall.

Run inside Blender (MCP execute_blender_code, or `blender -b --python door_system.py`).
Units: metres. Dimensions follow docs/spec-sheet.md; values marked TODO await client CAD.
shortcut: built from boxes to the published dimensions, not from CAD. Replace with CAD geometry when the client sends it.
"""
import bpy, math

# --- dimensions (spec sheet) ---
W, H = 0.90, 2.10          # clear opening
LEAF_T = 0.045             # Premium leaf
LIP = 0.012                # rebate overlap on 3 sides (TODO: confirm from CAD)
LIP_T = 0.012              # rebate lip thickness (TODO)
WALL_T = 0.150             # wall thickness the frame wraps (80-280 range)
JAMB_T = 0.030             # jamb board thickness (TODO)
ARCH_W, ARCH_T = 0.060, 0.016  # 60 mm architraves
OPEN_DEG = 32              # leaf opening angle for the hero shot
GAP = 0.003                # clearance behind the lip, taken up by the seal
SEAL_D = 0.005             # seal stands this far proud of the step face
BOLT_THROW = 0.021         # 21 mm double-throw deadbolt
LOCK_Z = 1.00              # lock height

OAK = (0.36, 0.20, 0.09)   # linear RGB; reads as Natural Oak after AgX
WALL = (0.90, 0.89, 0.87)
FLOOR = (0.80, 0.79, 0.77)


def reset():
    for o in list(bpy.data.objects):   # hidden cutters can't be selected, so remove directly
        bpy.data.objects.remove(o, do_unlink=True)
    for block in (bpy.data.meshes, bpy.data.materials, bpy.data.lights, bpy.data.cameras, bpy.data.actions):
        for b in list(block):
            if b.users == 0:
                block.remove(b)


def bsdf(mat):
    return next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")


def plain(name, rgb, rough=0.6):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = bsdf(m)
    p.inputs["Base Color"].default_value = (*rgb, 1)
    p.inputs["Roughness"].default_value = rough
    return m


def oak(name="Natural Oak", rgb=OAK):
    """Procedural CPL oak: stretched wave + noise for straight grain."""
    m = plain(name, rgb, 0.42)
    nt, p = m.node_tree, bsdf(m)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (60, 60, 1.5)   # grain runs vertically (Z)
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 3.0
    nz.inputs["Detail"].default_value = 8.0
    wv = nt.nodes.new("ShaderNodeTexWave")
    wv.inputs["Scale"].default_value = 0.6
    wv.inputs["Distortion"].default_value = 6.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*[c * 0.78 for c in rgb], 1)
    ramp.color_ramp.elements[1].color = (*[min(1, c * 1.12) for c in rgb], 1)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
    nt.links.new(nz.outputs["Color"], wv.inputs["Vector"])
    nt.links.new(wv.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], p.inputs["Base Color"])
    return m


def box(name, size, loc, mat, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(mat)
    bev = o.modifiers.new("edge", "BEVEL")   # 1 mm edge so highlights catch
    bev.width, bev.segments = 0.0012, 2
    if parent:
        o.parent = parent
    return o


def build(open_deg=OPEN_DEG):
    reset()
    m_oak, m_wall, m_floor = oak(), plain("Wall", WALL, 0.85), plain("Floor", FLOOR, 0.7)
    m_seal = plain("Seal", (0.04, 0.04, 0.04), 0.5)
    m_steel = plain("Steel", (0.75, 0.75, 0.76), 0.25)
    bsdf(m_steel).inputs["Metallic"].default_value = 1.0

    # Wall (y = 0 is the room-side face, wall runs into +y), with the opening cut by two piers + lintel.
    fw = W + 2 * JAMB_T                    # rough opening width
    pier = 1.6
    box("Wall_L", (pier, WALL_T, 3.0), (-(fw / 2 + pier / 2), WALL_T / 2, 1.5), m_wall)
    box("Wall_R", (pier, WALL_T, 3.0), ((fw / 2 + pier / 2), WALL_T / 2, 1.5), m_wall)
    box("Lintel", (fw, WALL_T, 3.0 - H - JAMB_T), (0, WALL_T / 2, H + JAMB_T + (3.0 - H - JAMB_T) / 2), m_wall)
    box("Floor", (6, 6, 0.02), (0, 1.5, -0.01), m_floor)

    # Wall-wrap frame: jambs + head span the full wall thickness; architraves on both faces.
    # Each is a main board plus a stop, leaving a rebate step (LIP wide, LIP_T+GAP deep) on the room face.
    st = LIP_T + GAP                               # depth of the rebate step
    for s, tag in ((-1, "L"), (1, "R")):
        box(f"Jamb_{tag}", (JAMB_T, WALL_T - st, H), (s * (W / 2 + JAMB_T / 2), st + (WALL_T - st) / 2, H / 2), m_oak)
        box(f"Stop_{tag}", (JAMB_T - LIP, st, H), (s * (W / 2 + LIP + (JAMB_T - LIP) / 2), st / 2, H / 2), m_oak)
    box("Head", (fw, WALL_T - st, JAMB_T), (0, st + (WALL_T - st) / 2, H + JAMB_T / 2), m_oak)
    box("Head_Stop", (fw, st, JAMB_T - LIP), (0, st / 2, H + LIP + (JAMB_T - LIP) / 2), m_oak)
    # Strike slot in the lock-side jamb for the deadbolt.
    slot = box("Slot_Cutter", (BOLT_THROW + 0.004, LEAF_T - LIP_T + 0.002, 0.07), (-(W / 2 + (BOLT_THROW + 0.004) / 2), LIP_T + (LEAF_T - LIP_T) / 2, LOCK_Z), m_seal)
    cut = bpy.data.objects["Jamb_L"].modifiers.new("strike", "BOOLEAN")
    cut.object, cut.operation = slot, "DIFFERENCE"
    slot.hide_render = slot.hide_viewport = True
    for face_y, tag in ((-ARCH_T / 2, "Room"), (WALL_T + ARCH_T / 2, "Back")):
        # shortcut: butt joints, not 45° mitres; overlapping pieces render dark corners. Mitre when CAD arrives.
        top = H + JAMB_T
        for s in (-1, 1):
            box(f"Arch_{tag}_{s}", (ARCH_W, ARCH_T, top),
                (s * (fw / 2 + ARCH_W / 2), face_y, top / 2), m_oak)
        box(f"Arch_{tag}_Head", (fw + 2 * ARCH_W, ARCH_T, ARCH_W),
            (0, face_y, top + ARCH_W / 2), m_oak)

    # Seal: sits on the step face of each jamb, proud of it by SEAL_D, so the closing lip squashes it.
    # Origin on the step face, so scaling Y compresses it against the jamb.
    for s, tag in ((-1, "L"), (1, "R")):
        seal = box(f"Seal_{tag}", (0.007, SEAL_D, H - 0.01), (s * (W / 2 + LIP / 2 + 0.002), st - SEAL_D / 2, H / 2), m_seal)
        seal.modifiers.clear()
        bpy.context.scene.cursor.location = (seal.location.x, st, seal.location.z)
        bpy.ops.object.origin_set(type="ORIGIN_CURSOR")

    # Leaf, hinged at the outer corner of the lip on the right, room face. Body sits between the jambs;
    # the lip overlaps the stops on 3 sides.
    hx = W / 2 + LIP
    hinge = bpy.data.objects.new("Leaf_Hinge", None)
    bpy.context.collection.objects.link(hinge)
    hinge.location = (hx, 0, 0)
    box("Leaf_Body", (W - 0.004, LEAF_T - LIP_T, H - 0.006), (-hx, LIP_T + (LEAF_T - LIP_T) / 2, H / 2), m_oak, hinge)
    box("Leaf_Lip", (W + 2 * LIP, LIP_T, H + LIP), (-hx, LIP_T / 2, (H + LIP) / 2), m_oak, hinge)
    edge = -hx - (W - 0.004) / 2                          # free edge of the body, in hinge space
    box("Handle", (0.14, 0.018, 0.018), (edge + 0.10, -0.045, LOCK_Z + 0.07), m_steel, hinge)
    box("Rose", (0.05, 0.010, 0.05), (edge + 0.07, -0.005, LOCK_Z + 0.07), m_steel, hinge)
    bolt = box("Deadbolt", (0.024, 0.016, 0.022), (edge + 0.012 + 0.001, LIP_T + (LEAF_T - LIP_T) / 2, LOCK_Z), m_steel, hinge)
    bolt["retracted_x"] = bolt.location.x
    hinge.rotation_euler = (0, 0, math.radians(open_deg))   # opens into the room (-y)
    return hinge


def stage():
    """Light-first studio: soft key, cool rim, pale world; camera 3/4 from the room."""
    sc = bpy.context.scene
    w = bpy.data.worlds.get("World") or bpy.data.worlds.new("World")
    sc.world = w
    w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.93, 0.92, 0.90, 1)
    bg.inputs["Strength"].default_value = 0.6

    bpy.ops.object.light_add(type="AREA", location=(-2.2, -3.0, 2.8))
    key = bpy.context.object
    key.name, key.data.energy, key.data.size = "Key", 700, 2.5
    key.rotation_euler = (math.radians(60), 0, math.radians(-35))
    bpy.ops.object.light_add(type="AREA", location=(2.5, 1.5, 2.2))
    rim = bpy.context.object
    rim.name, rim.data.energy, rim.data.size, rim.data.color = "Rim", 250, 1.5, (0.85, 0.9, 1.0)
    rim.rotation_euler = (math.radians(70), 0, math.radians(140))

    bpy.ops.object.camera_add(location=(-1.55, -3.4, 1.25))
    cam = bpy.context.object
    cam.name = "Cam_Hero"
    cam.data.lens = 50
    cam.rotation_euler = (math.radians(87), 0, math.radians(-22))
    sc.camera = cam

    # Macro on the free edge, top corner: shows the rebate lip stepping over the leaf body.
    a = math.radians(OPEN_DEG)
    edge = (W / 2 - W * math.cos(a), -W * math.sin(a), H - 0.05)
    aim = bpy.data.objects.new("Aim_Rebate", None)
    bpy.context.collection.objects.link(aim)
    aim.location = edge
    bpy.ops.object.camera_add(location=(edge[0] - 0.42, edge[1] - 0.38, edge[2] + 0.22))
    macro = bpy.context.object
    macro.name, macro.data.lens = "Cam_Rebate", 85
    macro.data.dof.use_dof, macro.data.dof.focus_object, macro.data.dof.aperture_fstop = True, aim, 2.8
    t = macro.constraints.new("TRACK_TO")
    t.target, t.track_axis, t.up_axis = aim, "TRACK_NEGATIVE_Z", "UP_Y"

    sc.view_settings.exposure = -0.4
    sc.render.resolution_x, sc.render.resolution_y = 1600, 2000
    try:
        sc.render.engine = "CYCLES"
        sc.cycles.samples = 96
        sc.cycles.use_denoising = True
    except (TypeError, AttributeError):
        pass
    sc.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in sc.view_settings.bl_rna.properties["view_transform"].enum_items] else sc.view_settings.view_transform


def rebate_section(fps=24, end=120):
    """Plan section through the lock: leaf closes into the rebate, seal compresses, deadbolt throws.

    Camera is static so the frames can be scrubbed by scroll. Beats (frames):
      1-70 leaf swings 32° -> 0 · 64-74 seal compresses · 84-104 deadbolt throws 21 mm · hold to end.
    """
    sc = bpy.context.scene
    hinge = bpy.data.objects["Leaf_Hinge"]

    # Section: remove everything above the lock line (and the floor) so the cut faces read as a plan.
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, LOCK_Z + 2))
    cutter = bpy.context.object
    cutter.name, cutter.scale = "Section_Cutter", (8, 8, 4)
    cutter.hide_render = cutter.hide_viewport = True
    for o in list(bpy.data.objects):
        if o.type == "MESH" and o.name not in ("Section_Cutter", "Slot_Cutter", "Floor"):
            m = o.modifiers.new("section", "BOOLEAN")
            m.object, m.operation = cutter, "DIFFERENCE"
    bpy.data.objects["Floor"].hide_render = bpy.data.objects["Floor"].hide_viewport = True

    def key(obj, path, frame, value, index=-1):
        setattr_path = path.split(".")
        target = obj
        for p in setattr_path[:-1]:
            target = getattr(target, p)
        prop = getattr(target, setattr_path[-1])
        if index >= 0:
            prop[index] = value
        else:
            setattr(target, setattr_path[-1], value)
        obj.keyframe_insert(data_path=path, frame=frame, index=index)

    key(hinge, "rotation_euler", 1, math.radians(OPEN_DEG), 2)
    key(hinge, "rotation_euler", 70, 0.0, 2)
    for tag in ("L", "R"):
        s = bpy.data.objects[f"Seal_{tag}"]
        key(s, "scale", 64, 1.0, 1)
        key(s, "scale", 74, (SEAL_D - 0.002) / SEAL_D, 1)   # squashed by the 2 mm the lip overlaps it
    bolt = bpy.data.objects["Deadbolt"]
    rx = bolt["retracted_x"]
    key(bolt, "location", 84, rx, 0)
    key(bolt, "location", 104, rx - BOLT_THROW, 0)

    # Overhead camera on the lock-side corner, tilted slightly from the room side.
    aim = bpy.data.objects.new("Aim_Section", None)
    bpy.context.collection.objects.link(aim)
    aim.location = (-0.42, -0.14, LOCK_Z)
    bpy.ops.object.camera_add(location=(-0.34, -0.40, LOCK_Z + 0.95))
    cam = bpy.context.object
    cam.name, cam.data.lens = "Cam_Section", 50
    t = cam.constraints.new("TRACK_TO")
    t.target, t.track_axis, t.up_axis = aim, "TRACK_NEGATIVE_Z", "UP_Y"
    sc.camera = cam
    sc.render.film_transparent = True   # the page's own ground shows through
    sc.frame_start, sc.frame_end, sc.render.fps = 1, end, fps
    sc.render.resolution_x, sc.render.resolution_y = 1600, 1200
    return cam


if __name__ == "__main__":
    build()
    stage()
