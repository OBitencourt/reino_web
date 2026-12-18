"""Blender 4.3.2. Pass the folder containing Shapely after --."""
import math
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

import bpy
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, sys.argv[sys.argv.index("--") + 1])
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "assets/3d-source"
MODELS = ROOT / "public/models"
PROOFS = ROOT / "docs/evidence"
for folder in (SOURCE, MODELS, PROOFS):
    folder.mkdir(exist_ok=True, parents=True)


def outline(element):
    """Expand only the absolute M/L/H/C commands used by this particular mark."""
    radius = float(element.get("stroke-width", 0)) / 2
    if element.tag.endswith("rect"):
        x, y, w, h = [float(element.get(key)) for key in ("x", "y", "width", "height")]
        return box(x-radius, y-radius, x+w+radius, y+h+radius)

    tokens = iter(re.findall(r"[A-Za-z]|-?[0-9.]+", element.get("d")))
    points = []

    def pair():
        return Vector((float(next(tokens)), float(next(tokens))))

    for op in tokens:
        if op in ("M", "L"):
            points.append(pair())
        elif op == "H":
            points.append(Vector((float(next(tokens)), points[-1].y)))
        elif op == "C":
            a, b, c, d = points[-1], pair(), pair(), pair()
            for step in range(1, 81):
                t = step / 80
                s = 1 - t
                points.append(a*s**3 + b*(3*s*s*t) + c*(3*s*t*t) + d*t**3)
        else:
            raise ValueError(op)
    return LineString(points).buffer(radius, cap_style="flat", join_style="mitre")


def contours():
    svg = ET.parse(ROOT / "public/brand/reino-web-logo.svg").getroot()
    assert svg.get("viewBox") == "0 0 50 59"
    tower, leg, upper, foot, _ = svg
    bowl = outline(upper)
    white = unary_union([bowl, outline(leg), outline(foot)])
    # Split across the neck instead of leaving a needle at the tangent.
    cut = Polygon([(0, 62), (38.5, 38.67), (60, 38.67), (60, 65), (0, 65)])
    shapes = {
        "Rook": unary_union([outline(e) for e in tower]),
        "RUpper": white.difference(cut),
        # Keep the seam inside the original silhouette and avoid coplanar faces.
        "RLeg": white.intersection(cut.buffer(-0.02)),
    }
    copy = ET.Element("svg", xmlns="http://www.w3.org/2000/svg", viewBox="0 0 50 59")
    paths = {}
    for name, shape in shapes.items():
        assert shape.is_valid and not shape.interiors
        points = list(shape.simplify(0.009).exterior.coords)[:-1]
        paths[name] = points
        ET.SubElement(copy, "path", id=name, fill="#832eff" if name == "Rook" else "white",
                      d="M" + "L".join(f"{x:.5f},{y:.5f}" for x, y in points) + "Z")
    ET.ElementTree(copy).write(SOURCE / "outlines.svg")
    return paths


def sculpture(name, points):
    depth = 0.57 if name == "Rook" else 0.49
    mesh = bmesh.new()
    rings = [[mesh.verts.new(((x-25)/10, (29.5-y)/10, z)) for x, y in points]
             for z in (-depth, depth)]
    back, front = rings
    mesh.faces.new(back)
    mesh.faces.new(front)
    for i in range(len(points)):
        mesh.faces.new((front[i-1], front[i], back[i], back[i-1]))
    obj = bpy.data.objects.new(name, bpy.data.meshes.new(name))
    bpy.context.collection.objects.link(obj)
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bmesh.ops.recalc_face_normals(mesh, faces=list(mesh.faces))
    assert all(edge.is_manifold for edge in mesh.edges)
    bmesh.ops.dissolve_limit(mesh, angle_limit=0.0001, verts=list(mesh.verts), edges=list(mesh.edges))
    mesh.to_mesh(obj.data)
    mesh.free()
    bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
    for face in obj.data.polygons:
        face.use_smooth = True
    bevel = obj.modifiers.new("Polished edges", "BEVEL")
    bevel.width = 0.058
    bevel.use_clamp_overlap = False
    bevel.segments = 5
    bevel.limit_method = "ANGLE"
    bevel.angle_limit = math.radians(24)
    bevel.harden_normals = True
    normals = obj.modifiers.new("Planar faces", "WEIGHTED_NORMAL")
    normals.keep_sharp = True
    return obj


def finish(name, color, metallic, roughness):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.use_fake_user = True
    tree = mat.node_tree
    bsdf = tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    noise = tree.nodes.new("ShaderNodeTexNoise")
    noise.location = (-640, -200)
    noise.inputs["Scale"].default_value = 420
    bump = tree.nodes.new("ShaderNodeBump")
    bump.location = (-420, -180)
    bump.inputs["Strength"].default_value = 0.18
    bump.inputs["Distance"].default_value = 0.008
    tree.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    tree.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def softbox(pos, power, size, height, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=pos)
    lamp = bpy.context.object
    lamp.rotation_euler = (-Vector(pos)).to_track_quat("-Z", "Y").to_euler()
    lamp.data.shape = "RECTANGLE"
    lamp.data.energy = power
    lamp.data.size = size
    lamp.data.size_y = height
    lamp.data.color = color


bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.world = bpy.data.worlds.new("Charcoal")
scene.world.color = (0.003, 0.003, 0.005)
scene.render.engine = "CYCLES"
scene.cycles.samples = 12
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = 840
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
parts = [sculpture(name, path) for name, path in contours().items()]
finishes = {
    "B": (finish("Satin", (0.21, 0.025, 0.82), 0.26, 0.47),
          finish("Porcelain", (0.81, 0.81, 0.85), 0.05, 0.41)),
    "A": (finish("Anodized", (0.28, 0.032, 0.93), 0.68, 0.29),
          finish("Silver", (0.82, 0.83, 0.9), 0.77, 0.31)),
}
softbox((-4, 6, 6), 950, 6, 4)
softbox((3, -3, 5), 330, 5, 1.6, (0.78, 0.82, 1))
softbox((5, 4, 0), 650, 2, 6)
softbox((-4, -2, -2), 1100, 2, 7, (0.35, 0.05, 1))
softbox((4, -3, -3), 950, 1.5, 5, (0.38, 0.08, 1))
bpy.ops.object.camera_add()
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 7.5
for option, (purple, white) in finishes.items():
    for part in parts:
        part.data.materials.clear()
        part.data.materials.append(purple if part.name == "Rook" else white)
    for angle, pos in [("front", (0, 0, 12)), ("three-quarter", (8, 4, 12))]:
        cam.location = pos
        z = Vector(pos).normalized()
        x = Vector((0, 1, 0)).cross(z).normalized()
        cam.rotation_euler = Matrix((x, z.cross(x), z)).transposed().to_euler()
        scene.render.filepath = str(PROOFS / f"{option}-{angle}.png")
        bpy.ops.render.render(write_still=True)

bpy.ops.object.select_all(action="DESELECT")
for part in parts:
    part.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE / "reino-logo.blend"), compress=True)
# Keep +Z facing the web camera, as in the Blender front proof.
bpy.ops.export_scene.gltf(filepath=str(MODELS / "reino-logo.glb"), use_selection=True,
                          export_apply=True, export_yup=False, export_format="GLB")
