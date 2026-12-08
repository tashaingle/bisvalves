"""Builds an approximate 3BC25M solenoid valve from simple solids and renders a
turntable sequence for the homepage hero.

The geometry is read off BiS's own CAD render (public/images/bis/3bc25m.webp),
so proportions are close but not exact. Swap in the real STEP model when BiS
can supply one: import it, delete the build_valve() call, and keep the rest.

Run:
  blender -b -P blender/valve_3bc25m.py -- --out public/images/bis/spin --frames 72
  blender -b -P blender/valve_3bc25m.py -- --out <dir> --frames 1 --still   (test frame)
"""

import math
import os
import sys

import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []


def arg(name, default):
    return argv[argv.index(name) + 1] if name in argv else default


OUT = os.path.abspath(arg("--out", "spin"))
FRAMES = int(arg("--frames", "72"))
SIZE = (int(arg("--w", "1200")), int(arg("--h", "1000")))
SAMPLES = int(arg("--samples", "48"))
STILL = "--still" in argv
LINEART = "--lineart" in argv  # green outline drawing on white, for the testing panel
START_DEG = float(arg("--start", "0"))
SWEEP_DEG = float(arg("--sweep", "360"))

MM = 0.01  # one model unit = 1 mm, scaled so the valve is ~1.3 Blender units long

# ---------------------------------------------------------------- scene reset
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = scene.collection


def mat_steel():
    m = bpy.data.materials.new("Steel")
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (0.78, 0.79, 0.8, 1)
    p.inputs["Metallic"].default_value = 1.0
    p.inputs["Roughness"].default_value = 0.3
    if "Anisotropic" in p.inputs:
        p.inputs["Anisotropic"].default_value = 0.35
    return m


def mat_dark():
    m = bpy.data.materials.new("Recess")
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (0.05, 0.05, 0.055, 1)
    p.inputs["Metallic"].default_value = 0.6
    p.inputs["Roughness"].default_value = 0.5
    return m


STEEL = mat_steel()
DARK = mat_dark()
root = bpy.data.objects.new("Valve", None)
col.objects.link(root)


def finish(ob, bevel=0.6, segs=3, mat=STEEL, smooth=True):
    ob.data.materials.append(mat)
    if bevel:
        b = ob.modifiers.new("bevel", "BEVEL")
        b.width = bevel * MM
        b.segments = segs
        b.limit_method = "ANGLE"
        b.harden_normals = False
    ob.parent = root
    # Blocks stay flat-shaded: smoothing across drilled holes leaves star-shaped
    # shading on their faces.
    for poly in ob.data.polygons:
        poly.use_smooth = smooth
    return ob


def box(name, x0, x1, y0, y1, z0, z1, **kw):
    bpy.ops.mesh.primitive_cube_add(size=1)
    ob = bpy.context.active_object
    ob.name = name
    ob.scale = ((x1 - x0) * MM, (y1 - y0) * MM, (z1 - z0) * MM)
    ob.location = ((x0 + x1) / 2 * MM, (y0 + y1) / 2 * MM, (z0 + z1) / 2 * MM)
    bpy.ops.object.transform_apply(scale=True)
    return finish(ob, smooth=False, **kw)


def cyl(name, r, depth, loc, axis="Z", verts=64, **kw):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r * MM, depth=depth * MM)
    ob = bpy.context.active_object
    ob.name = name
    if axis == "X":
        ob.rotation_euler = (0, math.radians(90), 0)
    elif axis == "Y":
        ob.rotation_euler = (math.radians(90), 0, 0)
    ob.location = Vector(loc) * MM
    bpy.ops.object.transform_apply(rotation=True)
    return finish(ob, **kw)


def cut(target, cutter):
    m = target.modifiers.new("cut", "BOOLEAN")
    m.operation = "DIFFERENCE"
    m.object = cutter
    m.solver = "EXACT"
    cutter.hide_render = True
    cutter.hide_viewport = True
    # Cutters move with the valve, or the holes end up somewhere else once
    # the valve is centred.
    cutter.parent = root
    # Keep the bevel after the cut so hole edges catch light too.
    target.modifiers.move(len(target.modifiers) - 1, 0)


def hole(target, r, depth, loc, axis):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=r * MM, depth=depth * MM)
    c = bpy.context.active_object
    c.name = f"cut_{target.name}"
    if axis == "X":
        c.rotation_euler = (0, math.radians(90), 0)
    elif axis == "Y":
        c.rotation_euler = (math.radians(90), 0, 0)
    c.location = Vector(loc) * MM
    cut(target, c)


def cap_screw(loc, axis, r=3.0, head=3.2):
    """Socket-head cap screw: a domed head with a dark hex recess."""
    d = {"X": Vector((1, 0, 0)), "Y": Vector((0, -1, 0)), "Z": Vector((0, 0, 1))}[axis]
    centre = Vector(loc) + d * head / 2
    h = cyl("screw", r, head, centre, axis, bevel=0.8, segs=4)
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=r * 0.48 * MM, depth=head * 0.9 * MM)
    hx = bpy.context.active_object
    if axis == "X":
        hx.rotation_euler = (0, math.radians(90), 0)
    elif axis == "Y":
        hx.rotation_euler = (math.radians(90), 0, 0)
    hx.location = (Vector(loc) + d * head) * MM
    cut(h, hx)
    return h


def socket_plug(loc, axis, r=2.6):
    """Flush plug with a hex socket, sat in a counterbore."""
    d = {"X": Vector((1, 0, 0)), "Y": Vector((0, -1, 0)), "Z": Vector((0, 0, 1))}[axis]
    cyl("plug_ring", r + 0.9, 0.4, Vector(loc) - d * 0.1, axis, bevel=0.15, segs=2, mat=DARK)
    p = cyl("plug", r, 1.2, Vector(loc) - d * 0.5, axis, bevel=0.3, segs=2)
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=r * 0.5 * MM, depth=2 * MM)
    hx = bpy.context.active_object
    if axis == "X":
        hx.rotation_euler = (0, math.radians(90), 0)
    elif axis == "Y":
        hx.rotation_euler = (math.radians(90), 0, 0)
    hx.location = Vector(loc) * MM
    cut(p, hx)


def build_valve():
    # ------------------------------------------------ solenoid column (left)
    # Front face is y = 0 (towards the camera at rotation 0).
    lower = box("column_lower", 0, 32, 0, 32, 0, 36)
    upper = box("column_upper", 0, 32, 0, 32, 36.3, 76)
    # Plugs in the corners of the lower block's front, clear of the engraving
    # (at z 8 and 28 the top pair covered the ends of the first line).
    for z in (5, 31):
        socket_plug((5, 0, z), "Y", r=2.2)
        socket_plug((27, 0, z), "Y", r=2.2)
    # Coil tube, collar and hex nut on top.
    cyl("collar", 13.5, 3, (16, 16, 77.5), bevel=0.5)
    cyl("coil_tube", 11.5, 15, (16, 16, 86), bevel=0.8)
    cyl("nut_seat", 9.5, 1.5, (16, 16, 94.2), bevel=0.3)
    nut = cyl("nut", 9.2, 7, (16, 16, 98.4), verts=6, bevel=0.9, segs=4)
    hole(nut, 1.4, 4, (16, 16, 102), "Z")
    for x, y in ((3.5, 3.5), (28.5, 3.5), (3.5, 28.5), (28.5, 28.5)):
        cap_screw((x, y, 76), "Z", r=2.8, head=3.4)

    # Engraving on the front of the lower block.
    lines = ["BiS Valves Ltd, UK", "2/3DS01M-STEX3-10K-24V", "MWP 10,000psi"]
    for i, t in enumerate(lines):
        bpy.ops.object.text_add()
        tx = bpy.context.active_object
        tx.data.body = t
        tx.data.size = 2.4 * MM
        tx.data.align_x = "CENTER"
        tx.data.extrude = 0.05 * MM
        tx.rotation_euler = (math.radians(90), 0, 0)
        tx.location = (16 * MM, -0.06 * MM, (22 - i * 4.0) * MM)
        tx.data.materials.append(DARK)
        tx.parent = root

    # ------------------------------------------------ terminal box (behind)
    tb = box("terminal_box", 32.3, 50, 4, 30, 38, 78)
    tb_top = box("terminal_head", 30, 52, 3, 29, 78, 88)
    hole(tb_top, 6.2, 12, (41, 16, 88), "Z")
    box("cover_plate", 50, 52, 2, 32, 36, 86, bevel=0.4)
    cap_screw((52, 5, 82), "X", r=2.2, head=2.4)
    cap_screw((52, 5, 40), "X", r=2.2, head=2.4)

    # ------------------------------------------------ valve bar (right)
    seg1 = box("bar_lower", 32.3, 62, 2, 30, 0, 34)
    seg2 = box("bar_mid", 62.3, 100, 1, 31, 2, 44)
    seg3 = box("bar_end", 100.3, 126, 3, 29, 12, 50)
    # Pins between the column and the bar, top and bottom.
    cyl("pin_lo", 3.2, 34, (33.5, 16, 5), "Y", bevel=0.4)
    cyl("pin_hi", 3.2, 34, (33.5, 16, 31), "Y", bevel=0.4)
    cyl("pin_end_lo", 3.6, 3, (127.2, 16, 18), "X", bevel=0.6)
    cyl("pin_end_hi", 3.6, 3, (127.2, 16, 44), "X", bevel=0.6)
    # Ports and plugs.
    hole(seg1, 3.8, 8, (46, 0, 17), "Y")
    hole(seg1, 0.9, 6, (54, 0, 24), "Y")
    hole(seg2, 3.4, 8, (72, 16, 44), "Z")
    hole(seg2, 3.0, 8, (88, 10, 44), "Z")
    hole(seg2, 3.0, 8, (78, 24, 44), "Z")
    socket_plug((92, 22, 44), "Z")
    socket_plug((74, 1, 22), "Y")
    socket_plug((92, 1, 30), "Y")
    socket_plug((116, 14, 50), "Z")
    hole(seg3, 0.9, 6, (113, 3, 34), "Y")


build_valve()

# Sit the valve centred on the origin so it spins about its own middle.
bpy.context.view_layer.update()
pts = []
for ob in root.children:
    if ob.type in {"MESH", "FONT"} and not ob.hide_render:
        pts += [ob.matrix_world @ Vector(c) for c in ob.bound_box]
lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
centre = (lo + hi) / 2
pivot = bpy.data.objects.new("Pivot", None)
col.objects.link(pivot)
root.parent = pivot
root.location = (-centre.x, -centre.y, -lo.z)

# ---------------------------------------------------------------- lighting
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
nt = world.node_tree
env = nt.nodes.new("ShaderNodeTexEnvironment")
hdri_dir = os.path.join(
    bpy.utils.system_resource("DATAFILES"), "studiolights", "world"
)
for name in ("interior.exr", "studio.exr", "city.exr", "forest.exr"):
    path = os.path.join(hdri_dir, name)
    if os.path.exists(path):
        env.image = bpy.data.images.load(path)
        break
bg = nt.nodes["Background"]
bg.inputs["Strength"].default_value = 0.55
nt.links.new(env.outputs["Color"], bg.inputs["Color"])


def area(name, loc, size, power, rot):
    l = bpy.data.lights.new(name, "AREA")
    l.size = size
    l.energy = power
    ob = bpy.data.objects.new(name, l)
    ob.location = loc
    ob.rotation_euler = [math.radians(a) for a in rot]
    col.objects.link(ob)


area("key", (-2.2, -2.4, 2.6), 2.2, 260, (50, 0, -42))
area("rim", (2.4, 1.8, 2.2), 1.6, 180, (-48, 0, 135))
area("fill", (2.6, -2.2, 0.6), 2.5, 70, (80, 0, 50))

# ---------------------------------------------------------------- camera
cam_data = bpy.data.cameras.new("Cam")
cam_data.lens = 70
cam = bpy.data.objects.new("Cam", cam_data)
col.objects.link(cam)
scene.camera = cam
dist = float(arg("--dist", "3.5"))
elev = math.radians(24)
cam.location = (0, -dist * math.cos(elev), dist * math.sin(elev) + 0.44)
direction = Vector((0, 0, 0.44)) - cam.location
cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

# ---------------------------------------------------------------- line art
if LINEART:
    flat = bpy.data.materials.new("Flat")
    flat.use_nodes = True
    nodes = flat.node_tree.nodes
    nodes.remove(nodes["Principled BSDF"])
    em = nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (1, 1, 1, 1)
    flat.node_tree.links.new(em.outputs["Emission"], nodes["Material Output"].inputs["Surface"])
    bpy.context.view_layer.material_override = flat
    for ob in root.children:
        if ob.type == "FONT":
            ob.hide_render = True  # engraving turns to blobs as line art
    bg.inputs["Strength"].default_value = 0
    scene.render.use_freestyle = True
    scene.render.line_thickness_mode = "ABSOLUTE"
    scene.render.line_thickness = float(arg("--line", "1.6"))
    fs = bpy.context.view_layer.freestyle_settings
    ls = fs.linesets[0] if fs.linesets else fs.linesets.new("Lines")
    ls.select_by_visibility = True
    ls.select_silhouette = ls.select_border = ls.select_crease = True
    if ls.linestyle is None:
        ls.linestyle = bpy.data.linestyles.new("Green")
    ls.linestyle.color = (0.024, 0.2, 0.03)

# ---------------------------------------------------------------- render
scene.render.engine = "CYCLES"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for kind in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
        try:
            prefs.compute_device_type = kind
            prefs.get_devices()
            if any(d.type == kind for d in prefs.devices):
                for d in prefs.devices:
                    d.use = True
                scene.cycles.device = "GPU"
                print("Using GPU:", kind)
                break
        except TypeError:
            continue
except Exception as e:  # noqa: BLE001
    print("GPU setup skipped:", e)

scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y = SIZE
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
if LINEART:
    scene.view_settings.view_transform = "Standard"
else:
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"

os.makedirs(OUT, exist_ok=True)
n = 1 if STILL else FRAMES
for i in range(n):
    angle = START_DEG + (SWEEP_DEG * i / FRAMES if FRAMES else 0)
    pivot.rotation_euler = (0, 0, math.radians(angle))
    scene.render.filepath = os.path.join(OUT, f"f{i:03d}.png")
    bpy.ops.render.render(write_still=True)
    print(f"rendered {i + 1}/{n} at {angle:.1f} deg")
