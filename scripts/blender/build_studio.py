"""An architectural study built from the upper curve of the approved R."""
from pathlib import Path
import math
import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[2]
source = root / "assets/3d-source"
bpy.ops.wm.open_mainfile(filepath=str(source / "reino-logo.blend"))
scene = bpy.context.scene
curve = bpy.data.objects["RUpper"]
metal = curve.data.materials[0]
purple = bpy.data.objects["Rook"].data.materials[0]
for item in list(scene.objects):
    if item.type != "CAMERA":
        item.hide_render = True

# A fan of thin, independently editable cuts. Retain the bevel and weighted normals.
for i in range(31):
    arch = curve.copy()
    arch.data = curve.data.copy()
    arch.name = f"Arc {i+1:02}"
    scene.collection.objects.link(arch)
    arch.hide_render = False
    for v in arch.data.vertices:
        v.co.z *= .135
    arch.modifiers[0].width = .023
    arch.data.materials[0] = metal if 12 <= i <= 16 else purple
    arch.location = (0, 0, (i-15)*.177)
    arch.rotation_euler.z = math.radians(i*5.8-40)

def panel(x, y, z, energy, size, height, color):
    bpy.ops.object.light_add(type="AREA", location=(x,y,z))
    light = bpy.context.object
    light.rotation_euler = (-Vector(light.location)).to_track_quat("-Z","Y").to_euler()
    light.data.shape = "RECTANGLE"
    light.data.size = size
    light.data.size_y = height
    light.data.energy = energy
    light.data.color = color

panel(3, -4, 6, 850, 5, 3, (1,.94,1))
panel(-3, -4, 0, 500, 1, 7, (.92,.94,1))
panel(3, 5, -2, 1400, 2, 6, (.43,.09,1))
panel(-1, 2, -5, 600, 5, 1, (.7,.45,1))
cam = scene.camera
cam.location = (6,-9,5)
cam.rotation_euler = (-Vector(cam.location)).to_track_quat("-Z","Y").to_euler()
cam.rotation_euler.rotate_axis("Z",math.radians(-38))
cam.data.ortho_scale = 6.7
scene.cycles.samples = 10
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = 1400
scene.render.filepath = str(source / "studio.png")
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(source / "studio.blend"), compress=True)
bpy.ops.render.render(write_still=True)