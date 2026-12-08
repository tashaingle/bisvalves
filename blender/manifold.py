"""Renders an illustrative manifold block for the Manifolds range card: a 316
stainless block with cartridge valves screwed into the top, ported faces and
socket plugs. It is not a specific BiS manifold; swap in a real one when BiS
can supply a photo or CAD model.

  blender -b -P blender/manifold.py -- --out <file.png>
"""

import math
import os
import sys

import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
OUT = os.path.abspath(argv[argv.index("--out") + 1] if "--out" in argv else "manifold.png")
# --frames N renders a turntable of N frames into the folder OUT instead.
FRAMES = int(argv[argv.index("--frames") + 1]) if "--frames" in argv else 0
MM = 0.01

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = scene.collection


def material(name, color, metallic, rough):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Metallic"].default_value = metallic
    p.inputs["Roughness"].default_value = rough
    return m


STEEL = material("Steel", (0.8, 0.81, 0.82), 1.0, 0.3)
DARK = material("Dark", (0.05, 0.05, 0.055), 0.5, 0.5)


def finish(ob, bevel=0.6, segs=3, mat=STEEL, smooth=True):
    ob.data.materials.append(mat)
    if bevel:
        b = ob.modifiers.new("bevel", "BEVEL")
        b.width = bevel * MM
        b.segments = segs
        b.limit_method = "ANGLE"
    # Flat faces stay flat: smoothing across drilled holes leaves star-shaped
    # shading on a big block face.
    for poly in ob.data.polygons:
        poly.use_smooth = smooth
    return ob


def orient(ob, axis):
    if axis == "X":
        ob.rotation_euler = (0, math.radians(90), 0)
    elif axis == "Y":
        ob.rotation_euler = (math.radians(90), 0, 0)


def box(x0, x1, y0, y1, z0, z1, **kw):
    bpy.ops.mesh.primitive_cube_add(size=1)
    ob = bpy.context.active_object
    ob.scale = ((x1 - x0) * MM, (y1 - y0) * MM, (z1 - z0) * MM)
    ob.location = ((x0 + x1) / 2 * MM, (y0 + y1) / 2 * MM, (z0 + z1) / 2 * MM)
    bpy.ops.object.transform_apply(scale=True)
    return finish(ob, **kw)


def cyl(r, depth, loc, axis="Z", verts=64, **kw):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r * MM, depth=depth * MM)
    ob = bpy.context.active_object
    orient(ob, axis)
    ob.location = Vector(loc) * MM
    bpy.ops.object.transform_apply(rotation=True)
    return finish(ob, **kw)


def cut(target, r, depth, loc, axis, verts=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r * MM, depth=depth * MM)
    c = bpy.context.active_object
    orient(c, axis)
    c.location = Vector(loc) * MM
    m = target.modifiers.new("cut", "BOOLEAN")
    m.operation = "DIFFERENCE"
    m.object = c
    m.solver = "EXACT"
    target.modifiers.move(len(target.modifiers) - 1, 0)
    c.hide_render = True


def port(block, loc, axis, r=5.5):
    """A threaded port: a counterbore and a smaller bore, both dark inside."""
    cut(block, r + 2.2, 3, loc, axis)
    cut(block, r, 24, loc, axis)


def plug(loc, axis, r=4):
    """A socket-head plug sat flush in its own counterbore."""
    p = cyl(r, 2, loc, axis, bevel=0.4)
    cut(p, r * 0.5, 3, loc, axis, verts=6)


def cartridge(x, y, top):
    """A screw-in cartridge valve: hex body, barrel and adjuster cap."""
    cyl(9.5, 3, (x, y, top + 1.5), bevel=0.4)
    cyl(9, 9, (x, y, top + 7.5), verts=6, bevel=0.8)
    cyl(7, 18, (x, y, top + 21), bevel=0.6)
    cyl(5.5, 2, (x, y, top + 31), mat=DARK, bevel=0.3)
    cyl(6.5, 9, (x, y, top + 36.5), verts=6, bevel=0.7)
    cyl(2.5, 6, (x, y, top + 43), bevel=0.5)


# Block: 150 long, 70 deep, 60 tall. Front face is y = 0.
W, D, T = 150, 70, 60
block = box(0, W, 0, D, 0, T, bevel=1.2, segs=4, smooth=False)
for i, x in enumerate((22, 52, 82, 112)):
    port(block, (x, 0, 40), "Y")
    port(block, (x, 0, 18), "Y", r=4)
    if i % 2:
        plug((x + 15, -0.6, 29), "Y", r=3.2)
for z in (18, 42):
    port(block, (W, 35, z), "X")
port(block, (0, 35, 30), "X")
for x in (37, 97):
    plug((x, -0.6, 52), "Y", r=3)
for x, y in ((25, 22), (62, 48), (99, 22), (130, 48)):
    cartridge(x, y, T)
for x, y in ((44, 52), (118, 18)):
    plug((x, y, T + 0.6), "Z", r=4)

# Centre on the origin.
bpy.context.view_layer.update()
obs = [o for o in col.objects if o.type == "MESH"]  # cutters too, so holes stay put
pivot = bpy.data.objects.new("Pivot", None)
col.objects.link(pivot)
for o in obs:
    o.parent = pivot
    o.location -= Vector((W / 2, D / 2, 0)) * MM
pivot.rotation_euler = (0, 0, math.radians(-28))

# Light like the catalogue renders: soft and even, white background.
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
nt = world.node_tree
env = nt.nodes.new("ShaderNodeTexEnvironment")
hdri = os.path.join(bpy.utils.system_resource("DATAFILES"), "studiolights", "world")
for name in ("interior.exr", "studio.exr", "city.exr"):
    if os.path.exists(os.path.join(hdri, name)):
        env.image = bpy.data.images.load(os.path.join(hdri, name))
        break
nt.nodes["Background"].inputs["Strength"].default_value = 0.6
nt.links.new(env.outputs["Color"], nt.nodes["Background"].inputs["Color"])


def area(loc, size, power, rot):
    l = bpy.data.lights.new("l", "AREA")
    l.size, l.energy = size, power
    ob = bpy.data.objects.new("l", l)
    ob.location = loc
    ob.rotation_euler = [math.radians(a) for a in rot]
    col.objects.link(ob)


area((-2.2, -2.4, 2.6), 2.2, 240, (50, 0, -42))
area((2.4, 1.8, 2.2), 1.6, 160, (-48, 0, 135))
area((2.6, -2.2, 0.6), 2.5, 70, (80, 0, 50))

cam_data = bpy.data.cameras.new("Cam")
cam_data.lens = 70
cam = bpy.data.objects.new("Cam", cam_data)
col.objects.link(cam)
scene.camera = cam
dist, elev = 4.45, math.radians(30)
cam.location = (0, -dist * math.cos(elev), dist * math.sin(elev) + 0.42)
cam.rotation_euler = (Vector((0, 0, 0.42)) - cam.location).to_track_quat("-Z", "Y").to_euler()

scene.render.engine = "CYCLES"
scene.cycles.samples = 96
scene.cycles.use_denoising = True
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "OPTIX"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    scene.cycles.device = "GPU"
except Exception as e:  # noqa: BLE001
    print("GPU setup skipped:", e)
scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y = 1200, 900
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
if FRAMES:
    scene.cycles.samples = 40
    scene.render.resolution_x, scene.render.resolution_y = 1000, 834
    os.makedirs(OUT, exist_ok=True)
    for i in range(FRAMES):
        pivot.rotation_euler = (0, 0, math.radians(-28 + 360 * i / FRAMES))
        scene.render.filepath = os.path.join(OUT, f"f{i:03d}.png")
        bpy.ops.render.render(write_still=True)
        print(f"rendered {i + 1}/{FRAMES}")
else:
    scene.render.filepath = OUT
    bpy.ops.render.render(write_still=True)
