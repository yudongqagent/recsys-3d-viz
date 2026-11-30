"""
RecSys 3D Viz — Blender model builder (headless, bpy only, no external assets).

Builds 6 stylized low-poly pipeline stage models + 1 hero scene,
exports each as GLB for Three.js, and renders one hero still with Cycles
on CPU (Eevee/Workbench abort headless on this VM — no EGL/Vulkan).

Layout: every stage model is ~2 units tall, centred at the origin.
Blender Z-up; the glTF exporter converts to Y-up for Three.js.
"""
import os
import math
import bpy

BASE = os.path.expanduser("~/workspace/projects/recsys-3d-viz")
MODELS_DIR = os.path.join(BASE, "models")
ASSETS_DIR = os.path.join(BASE, "assets")
os.makedirs(MODELS_DIR, exist_ok=True)
os.makedirs(ASSETS_DIR, exist_ok=True)

# ---------------------------------------------------------------- scene reset
bpy.ops.wm.read_factory_settings(use_empty=True)

# ---------------------------------------------------------------- helpers
def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)) + (1.0,)


def make_material(name, hex_color, emission=0.35, roughness=0.35, metallic=0.1):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    col = hex_rgb(hex_color)
    bsdf.inputs["Base Color"].default_value = col
    bsdf.inputs["Emission Color"].default_value = col
    bsdf.inputs["Emission Strength"].default_value = emission
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    return mat


def bevel(obj, width=0.03, segments=2):
    mod = obj.modifiers.new(name="Bevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    return obj


def box(name, loc, dims, mat, bev=True):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(mat)
    if bev:
        bevel(o)
    return o


def cyl(name, loc, radius, depth, mat, vertices=32, bev=True):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius,
                                        depth=depth, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    if bev:
        bevel(o, width=0.02)
    return o


def cone(name, loc, r_bottom, r_top, depth, mat, vertices=32):
    bpy.ops.mesh.primitive_cone_add(vertices=vertices, radius1=r_bottom,
                                    radius2=r_top, depth=depth, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    return o


def torus(name, loc, major, minor, mat, major_seg=32, minor_seg=12):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor,
                                     major_segments=major_seg,
                                     minor_segments=minor_seg, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    return o


def sphere(name, loc, radius, mat, segments=24, rings=16):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=rings,
                                         radius=radius, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    return o


# ---------------------------------------------------------------- stage builders
# Each returns (list_of_objects, main_material, accent_material)

def build_ingest():
    main = make_material("ingest_main", "#38bdf8", emission=0.25)
    accent = make_material("ingest_accent", "#7dd3fc", emission=1.6)
    dark = make_material("ingest_dark", "#0c4a6e", emission=0.1)
    objs = []
    objs.append(cone("ingest_funnel", (0, 0, 0.55), 0.14, 0.72, 0.85, main))
    objs.append(torus("ingest_ring", (0, 0, -0.35), 0.52, 0.09, accent))
    objs.append(cyl("ingest_base", (0, 0, -0.62), 0.62, 0.12, dark))
    objs.append(cyl("ingest_pipe", (0, 0, -0.05), 0.14, 0.35, dark))
    for i, z in enumerate((0.95, 0.72, 0.50)):
        objs.append(sphere(f"ingest_drop_{i}", (0.12 - i * 0.12, 0.05 * i, z),
                           0.09, accent, segments=16, rings=12))
    return objs


def build_features():
    main = make_material("features_main", "#a78bfa", emission=0.25)
    accent = make_material("features_accent", "#c4b5fd", emission=1.6)
    dark = make_material("features_dark", "#4c1d95", emission=0.1)
    objs = []
    # 3 stacked database cylinders, slightly offset radii for a stepped look
    for i, (z, r) in enumerate(((-0.55, 0.58), (0.0, 0.55), (0.55, 0.52))):
        objs.append(cyl(f"features_db_{i}", (0, 0, z), r, 0.42, main))
        objs.append(torus(f"features_band_{i}", (0, 0, z + 0.21),
                          r - 0.01, 0.03, accent, major_seg=32, minor_seg=8))
    objs.append(cyl("features_lid", (0, 0, 0.82), 0.40, 0.10, dark))
    objs.append(box("features_chip", (0, 0, 0.95), (0.30, 0.30, 0.12), accent))
    return objs


def build_candidates():
    main = make_material("candidates_main", "#34d399", emission=0.25)
    accent = make_material("candidates_accent", "#6ee7b7", emission=1.6)
    dark = make_material("candidates_dark", "#064e3b", emission=0.1)
    objs = []
    # 3 small spheres converging into one branching funnel / outlet
    for i, x in enumerate((-0.45, 0.0, 0.45)):
        objs.append(sphere(f"candidates_in_{i}", (x, 0, 0.95), 0.11, accent,
                           segments=16, rings=12))
    objs.append(cone("candidates_funnel", (0, 0, 0.35), 0.16, 0.68, 0.85, main))
    objs.append(cyl("candidates_outlet", (0, 0, -0.45), 0.16, 0.55, dark))
    objs.append(sphere("candidates_out", (0, 0, -0.82), 0.12, accent,
                       segments=16, rings=12))
    return objs


def build_ranking():
    main = make_material("ranking_main", "#fbbf24", emission=0.25)
    accent = make_material("ranking_accent", "#fde68a", emission=1.8)
    dark = make_material("ranking_dark", "#78350f", emission=0.1)
    objs = []
    objs.append(box("ranking_base", (0, 0, -0.85), (1.9, 0.7, 0.12), dark))
    heights = (0.55, 0.95, 1.35, 1.75)
    for i, h in enumerate(heights):
        x = -0.72 + i * 0.48
        mat = accent if i == 3 else main
        objs.append(box(f"ranking_bar_{i}", (x, 0, -0.79 + h / 2.0),
                        (0.36, 0.5, h), mat))
    objs.append(sphere("ranking_star", (0.72, 0, 1.05), 0.12, accent,
                       segments=16, rings=12))
    return objs


def build_rerank():
    main = make_material("rerank_main", "#f472b6", emission=0.25)
    accent = make_material("rerank_accent", "#fbcfe8", emission=1.6)
    dark = make_material("rerank_dark", "#831843", emission=0.1)
    objs = []
    # sieve disc with real holes (boolean difference), ringed by a torus
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.55, depth=0.10,
                                        location=(0, 0, 0.45))
    disc = bpy.context.active_object
    disc.name = "rerank_sieve"
    disc.data.materials.append(main)
    cutters = []
    for i, (x, y) in enumerate(((-0.28, 0.0), (0.28, 0.0), (0.0, 0.28),
                                (0.0, -0.28), (0.0, 0.0))):
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.09,
                                            depth=0.30, location=(x, y, 0.45))
        c = bpy.context.active_object
        c.name = f"rerank_hole_cutter_{i}"
        cutters.append(c)
    bpy.context.view_layer.objects.active = disc
    for c in cutters:
        mod = disc.modifiers.new(name="Hole", type="BOOLEAN")
        mod.operation = "DIFFERENCE"
        mod.object = c
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for c in cutters:
        bpy.data.objects.remove(c, do_unlink=True)
    bevel(disc, width=0.02)
    objs.append(disc)
    objs.append(torus("rerank_ring", (0, 0, 0.45), 0.55, 0.07, accent))
    objs.append(cone("rerank_funnel", (0, 0, -0.25), 0.14, 0.42, 0.70, main))
    objs.append(cyl("rerank_drip", (0, 0, -0.75), 0.10, 0.25, accent))
    return objs


def build_serving():
    main = make_material("serving_main", "#fb7185", emission=0.25)
    accent = make_material("serving_accent", "#fecdd3", emission=1.8)
    dark = make_material("serving_dark", "#881337", emission=0.1)
    objs = []
    objs.append(box("serving_rack", (0, 0, 0.0), (1.05, 0.65, 1.55), main))
    for i, z in enumerate((0.45, 0.0, -0.45)):
        objs.append(box(f"serving_slot_{i}", (0, 0.34, z),
                        (0.80, 0.06, 0.28), accent, bev=False))
    objs.append(cyl("serving_antenna", (0.35, 0, 0.95), 0.035, 0.45, dark,
                    vertices=12))
    objs.append(sphere("serving_beacon", (0.35, 0, 1.22), 0.09, accent,
                       segments=16, rings=12))
    objs.append(box("serving_feet", (0, 0, -0.85), (1.15, 0.75, 0.10), dark))
    return objs


STAGES = [
    ("ingest", build_ingest),
    ("features", build_features),
    ("candidates", build_candidates),
    ("ranking", build_ranking),
    ("rerank", build_rerank),
    ("serving", build_serving),
]

# ---------------------------------------------------------------- build + export stages
stage_objects = {}
for name, builder in STAGES:
    objs = builder()
    stage_objects[name] = objs
    print(f"BUILT {name}: {len(objs)} objects")


def export_selection(objs, filepath):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.export_scene.gltf(filepath=filepath, export_format="GLB",
                              use_selection=True)
    bpy.ops.object.select_all(action="DESELECT")
    size = os.path.getsize(filepath)
    print(f"EXPORTED {filepath} ({size} bytes)")
    return size


sizes = {}
for name, _ in STAGES:
    sizes[name] = export_selection(stage_objects[name],
                                   os.path.join(MODELS_DIR, f"{name}.glb"))

# ---------------------------------------------------------------- hero scene
hero_objs = []
offsets = {"ingest": -5.0, "features": -3.0, "candidates": -1.0,
           "ranking": 1.0, "rerank": 3.0, "serving": 5.0}
for name, _ in STAGES:
    for o in stage_objects[name]:
        dup = o.copy()
        dup.data = o.data.copy()
        dup.location = (o.location.x + offsets[name], o.location.y, o.location.z)
        bpy.context.scene.collection.objects.link(dup)
        hero_objs.append(dup)

ground_mat = make_material("hero_ground", "#0f172a", emission=0.0,
                           roughness=0.95, metallic=0.0)
bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, 0, -0.95))
ground = bpy.context.active_object
ground.name = "hero_ground"
ground.dimensions = (13.5, 4.5, 0.0)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
ground.data.materials.append(ground_mat)
hero_objs.append(ground)

tube_mat = make_material("hero_tube", "#64748b", emission=0.5, roughness=0.4)
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.055, depth=10.6,
                                    location=(0, -0.85, -0.65))
tube = bpy.context.active_object
tube.name = "hero_tube"
tube.rotation_euler = (0, math.radians(90), 0)
tube.data.materials.append(tube_mat)
hero_objs.append(tube)

sizes["hero"] = export_selection(hero_objs, os.path.join(MODELS_DIR, "hero.glb"))

# Save the scene so the hero render can be re-run standalone.
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BASE, "blender",
                                                 "recsys_hero.blend"))
print("SAVED blender/recsys_hero.blend")

# ---------------------------------------------------------------- hero render
scene = bpy.context.scene
scene.render.resolution_x = 1600
scene.render.resolution_y = 900
scene.render.filepath = os.path.join(ASSETS_DIR, "hero.png")
scene.render.image_settings.file_format = "PNG"

world = bpy.data.worlds.new("hero_world")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.02, 0.02, 0.05, 1.0)
world.node_tree.nodes["Background"].inputs[1].default_value = 1.0
scene.world = world

# Hide the original stage models (built at the origin) from the render:
# the hero duplicates are the row; the originals would otherwise pile up
# on top of each other at x=0 in the middle of the frame.
for objs in stage_objects.values():
    for o in objs:
        o.hide_render = True

bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 0.4))
target = bpy.context.active_object
target.name = "hero_target"

bpy.ops.object.camera_add(location=(0, -15, 5.5))
cam = bpy.context.active_object
cam.name = "hero_camera"
cam.data.lens = 35
con = cam.constraints.new(type="TRACK_TO")
con.target = target
con.track_axis = "TRACK_NEGATIVE_Z"
con.up_axis = "UP_Y"
scene.camera = cam

def area_light(name, loc, energy, size):
    ld = bpy.data.lights.new(name=name, type="AREA")
    ld.energy = energy
    ld.shape = "DISK"
    ld.size = size
    lo = bpy.data.objects.new(name, ld)
    bpy.context.scene.collection.objects.link(lo)
    lo.location = loc
    return lo

area_light("hero_key", (5, -7, 7), 400, 4.0)
area_light("hero_fill", (-6, -4, 5), 200, 3.0)

# NOTE: Eevee (BLENDER_EEVEE_NEXT) and Workbench both abort this headless VM
# with SIGABRT at GPU init (no libEGL.so.1, no Vulkan instance) — the crash
# is uncatchable from Python, so they cannot be used here. Cycles on CPU is
# the only renderer that runs headless on this machine; the scene is simple
# low-poly flat-shaded geometry, so 32 samples + OIDN stays fast.
render_engine = None
try:
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    bpy.ops.render.render(write_still=True)
    render_engine = "CYCLES (CPU, 32 samples, OIDN)"
    print(f"RENDER_OK engine={render_engine}")
except Exception as e:  # noqa: BLE001
    print(f"RENDER_FAIL engine=CYCLES: {e}")

print(f"RENDER_ENGINE={render_engine}")
print("SIZES=" + str(sizes))
print("DONE")
