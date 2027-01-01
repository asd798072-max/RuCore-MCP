// RuCore-MCP gateway for RuVoai. ChatGPT, Claude, Gemini or any other MCP client calls /mcp/<key>; the app holds a WebSocket open on /app with the same key.
// The key is made by the app, 160 random bits, and picks the room the two meet in.
import { GUIDES } from "./guides";
import { DurableObject } from "cloudflare:workers";
import { INSTRUCTIONS, TOOLS } from "./tools";

interface Env { ROOMS: DurableObjectNamespace<Room> }
type Reply = { ok: boolean; text: string; image?: string };
type Rpc = { jsonrpc?: string; id?: string | number | null; method?: string; params?: any };

const KEY = /^[0-9a-f]{40}$/;
const VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_BODY = 8_000_000;
// RuVoai answers within 40 seconds, even if only to say it is still busy. Many AIs give up at 60.
const WAIT = 50_000;
// Python can use almost all of RuVoai's 60-second interpreter budget.
// Stay below the Android PythonService hard stop (85s).
const PYTHON_WAIT = 80_000;
const MAX_FILE = 25_000_000;
// A phone may freeze RuVoai while another app is in front, if building in the background is off. Give people time to switch back.
const BACK = 25_000;
const RECENT = 60 * 60_000;

const BMESH_GEOMETRY: Record<string, string> = {"create_cube":"","create_grid":"","create_circle":"","create_cone":"","create_uvsphere":"","create_icosphere":"","create_vert":"","create_monkey":"","transform":"verts","translate":"","rotate":"","scale":"","extrude_face_region":"geom","extrude_discrete_faces":"faces","extrude_edge_only":"edges","extrude_vert_indiv":"verts","delete":"geom","duplicate":"geom","split":"geom","spin":"geom","mirror":"geom","symmetrize":"input","remove_doubles":"verts","find_doubles":"verts","weld_verts":"","pointmerge":"verts","collapse":"edges","contextual_create":"geom","bevel":"geom","inset_region":"faces","inset_individual":"faces","subdivide_edges":"edges","subdivide_edgering":"edges","bisect_edges":"edges","bisect_plane":"geom","bridge_loops":"edges","holes_fill":"edges","edgeloop_fill":"edges","grid_fill":"edges","triangle_fill":"edges","triangulate":"faces","join_triangles":"faces","poke":"faces","recalc_face_normals":"faces","reverse_faces":"faces","smooth_vert":"verts","smooth_laplacian_vert":"verts","dissolve_verts":"verts","dissolve_edges":"edges","dissolve_faces":"faces","dissolve_limit":"verts","dissolve_degenerate":"edges","connect_verts":"verts","split_edges":"edges","solidify":"geom","wireframe":"faces","convex_hull":"input","offset_edgeloops":"edges","beautify_fill":"faces","region_extend":"geom","average_vert_facedata":"verts"};
const MATH_EXPRESSIONS: Record<string, string> = {"vector_add":"Vector(_a['a']) + Vector(_a['b'])","vector_subtract":"Vector(_a['a']) - Vector(_a['b'])","vector_scale":"Vector(_a['vector']) * float(_a['factor'])","vector_dot":"Vector(_a['a']).dot(Vector(_a['b']))","vector_cross":"Vector(_a['a']).cross(Vector(_a['b']))","vector_length":"Vector(_a['vector']).length","vector_normalize":"Vector(_a['vector']).normalized()","vector_angle":"Vector(_a['a']).angle(Vector(_a['b']))","vector_lerp":"Vector(_a['a']).lerp(Vector(_a['b']), float(_a['t']))","vector_slerp":"Vector(_a['a']).slerp(Vector(_a['b']), float(_a['t']))","vector_project":"Vector(_a['a']).project(Vector(_a['onto']))","vector_reflect":"Vector(_a['vector']).reflect(Vector(_a['normal']))","vector_rotate":"(lambda v: (v.rotate(Quaternion(_a['rotation'])) or v))(Vector(_a['vector']))","vector_track_quaternion":"Vector(_a['direction']).to_track_quat(_a.get('track','Z'), _a.get('up','Y'))","vector_rotation_difference":"Vector(_a['a']).rotation_difference(Vector(_a['b']))","matrix_identity":"Matrix.Identity(int(_a.get('size',4)))","matrix_translation":"Matrix.Translation(Vector(_a['offset']))","matrix_diagonal":"Matrix.Diagonal(Vector(_a['diagonal']))","matrix_scale":"Matrix.Scale(float(_a['factor']), int(_a.get('size',4)), axis=Vector(_a['axis']) if _a.get('axis') else None)","matrix_rotation":"Matrix.Rotation(float(_a['angle']), int(_a.get('size',4)), _a['axis'])","matrix_locrotscale":"Matrix.LocRotScale(Vector(_a['location']), Quaternion(_a['rotation']), Vector(_a['scale']))","matrix_multiply":"Matrix(_a['a']) @ Matrix(_a['b'])","matrix_transpose":"Matrix(_a['matrix']).transposed()","matrix_inverse":"Matrix(_a['matrix']).inverted_safe()","matrix_determinant":"Matrix(_a['matrix']).determinant()","matrix_decompose":"Matrix(_a['matrix']).decompose()","matrix_transform_point":"(Matrix(_a['matrix']) @ Vector((*_a['point'],1.0))).to_3d()","matrix_transform_direction":"(Matrix(_a['matrix']).to_3x3() @ Vector(_a['direction'])).normalized()","quaternion_from_euler":"Euler(_a['angles'], _a.get('order','XYZ')).to_quaternion()","quaternion_slerp":"Quaternion(_a['a']).slerp(Quaternion(_a['b']), float(_a['t']))","quaternion_rotate_vector":"Quaternion(_a['rotation']) @ Vector(_a['vector'])","quaternion_conjugate":"Quaternion(_a['rotation']).conjugated()","quaternion_inverse":"Quaternion(_a['rotation']).inverted()","quaternion_normalize":"Quaternion(_a['rotation']).normalized()","quaternion_to_euler":"Quaternion(_a['rotation']).to_euler(_a.get('order','XYZ'))","quaternion_axis_angle":"Quaternion(_a['rotation']).to_axis_angle()","geometry_midpoint":"(Vector(_a['a']) + Vector(_a['b'])) * 0.5","geometry_distance":"(Vector(_a['a']) - Vector(_a['b'])).length","geometry_centroid":"sum((Vector(p) for p in _a['points']), Vector((0,0,0))) / max(1,len(_a['points']))","geometry_bounds":"([min(p[i] for p in _a['points']) for i in range(3)], [max(p[i] for p in _a['points']) for i in range(3)])","geometry_polyline_length":"sum((Vector(b)-Vector(a)).length for a,b in zip(_a['points'],_a['points'][1:]))","geometry_lerp":"float(_a['a']) + (float(_a['b'])-float(_a['a']))*float(_a['t'])","geometry_smoothstep":"(lambda t:t*t*(3-2*t))(max(0.0,min(1.0,float(_a['t']))))","geometry_clamp":"max(float(_a['min']),min(float(_a['max']),float(_a['value'])))","geometry_remap":"float(_a['out_min'])+(float(_a['value'])-float(_a['in_min']))/(float(_a['in_max'])-float(_a['in_min']))*(float(_a['out_max'])-float(_a['out_min']))","geometry_bezier_point":"(Vector(_a['p0'])*(1-_a['t'])**3 + Vector(_a['p1'])*3*(1-_a['t'])**2*_a['t'] + Vector(_a['p2'])*3*(1-_a['t'])*_a['t']**2 + Vector(_a['p3'])*_a['t']**3)","geometry_bezier_tangent":"((Vector(_a['p1'])-Vector(_a['p0']))*3*(1-_a['t'])**2 + (Vector(_a['p2'])-Vector(_a['p1']))*6*(1-_a['t'])*_a['t'] + (Vector(_a['p3'])-Vector(_a['p2']))*3*_a['t']**2).normalized()","geometry_catmull_rom":"(lambda p,t: p[1]*2 + (p[2]-p[0])*t + (p[0]*2-p[1]*5+p[2]*4-p[3])*t*t + (-p[0]+p[1]*3-p[2]*3+p[3])*t*t*t)([Vector(x) for x in _a['points']],float(_a['t']))*0.5","geometry_circle_points":"[[float(_a.get('center',[0,0,0])[0])+float(_a['radius'])*math.cos(2*math.pi*i/int(_a.get('count',32))),float(_a.get('center',[0,0,0])[1])+float(_a['radius'])*math.sin(2*math.pi*i/int(_a.get('count',32))),float(_a.get('center',[0,0,0])[2])] for i in range(int(_a.get('count',32)))]","geometry_arc_points":"[[float(_a.get('center',[0,0,0])[0])+float(_a['radius'])*math.cos(float(_a['start'])+(float(_a['end'])-float(_a['start']))*i/(int(_a.get('count',24))-1)),float(_a.get('center',[0,0,0])[1])+float(_a['radius'])*math.sin(float(_a['start'])+(float(_a['end'])-float(_a['start']))*i/(int(_a.get('count',24))-1)),float(_a.get('center',[0,0,0])[2])] for i in range(int(_a.get('count',24)))]","geometry_grid_points":"[[float(_a.get('origin',[0,0,0])[0])+i*float(_a.get('spacing',1)),float(_a.get('origin',[0,0,0])[1])+j*float(_a.get('spacing',1)),float(_a.get('origin',[0,0,0])[2])] for j in range(int(_a['rows'])) for i in range(int(_a['columns']))]","geometry_triangle_area":"(Vector(_a['b'])-Vector(_a['a'])).cross(Vector(_a['c'])-Vector(_a['a'])).length*0.5","geometry_triangle_normal":"(Vector(_a['b'])-Vector(_a['a'])).cross(Vector(_a['c'])-Vector(_a['a'])).normalized()","geometry_plane_normal":"(Vector(_a['b'])-Vector(_a['a'])).cross(Vector(_a['c'])-Vector(_a['a'])).normalized()","geometry_triangle_centroid":"(Vector(_a['a'])+Vector(_a['b'])+Vector(_a['c']))/3","geometry_segment_closest_point":"(lambda a,b,p: a+(b-a)*max(0.0,min(1.0,(p-a).dot(b-a)/max(1e-12,(b-a).length_squared))))(Vector(_a['a']),Vector(_a['b']),Vector(_a['point']))","geometry_line_projection":"(lambda a,b,p: a+(b-a)*((p-a).dot(b-a)/max(1e-12,(b-a).length_squared)))(Vector(_a['a']),Vector(_a['b']),Vector(_a['point']))","geometry_polygon_area_2d":"abs(sum(_a['points'][i][0]*_a['points'][(i+1)%len(_a['points'])][1]-_a['points'][(i+1)%len(_a['points'])][0]*_a['points'][i][1] for i in range(len(_a['points']))))*0.5","geometry_angle_between":"Vector(_a['a']).angle(Vector(_a['b']))","geometry_average":"sum(float(x) for x in _a['values'])/max(1,len(_a['values']))","geometry_bounding_box_center":"(Vector(_a['min'])+Vector(_a['max']))*0.5","geometry_bounding_box_size":"Vector(_a['max'])-Vector(_a['min'])","geometry_plane_distance":"(Vector(_a['point'])-Vector(_a['origin'])).dot(Vector(_a['normal']).normalized())","geometry_triangle_area_2d":"abs((_a['b'][0]-_a['a'][0])*(_a['c'][1]-_a['a'][1])-(_a['b'][1]-_a['a'][1])*(_a['c'][0]-_a['a'][0]))*0.5","geometry_vector_component":"Vector(_a['vector']).dot(Vector(_a['axis']).normalized())","geometry_vector_reject":"Vector(_a['vector'])-Vector(_a['axis']).normalized()*Vector(_a['vector']).dot(Vector(_a['axis']).normalized())","geometry_vector_signed_angle":"Vector(_a['a']).angle_signed(Vector(_a['b']), Vector(_a.get('axis',[0,0,1])))","geometry_curve_sample":"[list((Vector(_a['a']).lerp(Vector(_a['b']),i/(int(_a.get('count',16))-1)))) for i in range(int(_a.get('count',16)))]"};
const REAL_HELPERS = new Set(["proportions","follow","curve","loft","sweep","body","plate","lathe","box","blob","rib","cut","panel","seam","trim","bolts","letters","at","mirror","join","material"]);

const PYTHON_READERS = new Set(["object_metrics","mesh_statistics","material_audit","animation_audit","rig_audit","uv_audit","vehicle_audit","garment_audit"]);
function pythonReadCode(tool: string, args: any): string {
  const object = JSON.stringify(String(args?.object ?? ""));
  const prefix = JSON.stringify(String(args?.prefix ?? ""));
  const common = "import bpy, json\n";
  const emit = (expr: string) => common + expr + "\nprint(json.dumps(_result))";
  switch (tool) {
    case "object_metrics":
      return emit(`_o=bpy.data.objects.get(${object})\nif _o is None: raise RuntimeError("Object not found.")\n_d=list(_o.dimensions)\n_result={"name":_o.name,"type":_o.type,"location":list(_o.location),"rotation":list(_o.rotation_euler),"scale":list(_o.scale),"dimensions":_d,"vertices":len(_o.data.vertices) if _o.type=="MESH" else None,"edges":len(_o.data.edges) if _o.type=="MESH" else None,"faces":len(_o.data.polygons) if _o.type=="MESH" else None,"materials":[m.name if m else None for m in _o.data.materials] if hasattr(_o.data,"materials") else []}`);
    case "mesh_statistics":
      return "import bpy, bmesh, json\n" + `_o=bpy.data.objects.get(${object})\nif _o is None or _o.type!="MESH": raise RuntimeError("Choose an existing mesh object.")\n_bm=bmesh.new(); _bm.from_mesh(_o.data)\n_result={"object":_o.name,"vertices":len(_bm.verts),"edges":len(_bm.edges),"faces":len(_bm.faces),"triangles":sum(max(0,len(f.verts)-2) for f in _bm.faces),"boundary_edges":sum(1 for e in _bm.edges if e.is_boundary),"non_manifold_edges":sum(1 for e in _bm.edges if not e.is_manifold)}\n_bm.free()\nprint(json.dumps(_result))`;
    case "material_audit":
      return emit(`_objects=[bpy.data.objects.get(${object})] if ${object} else list(bpy.data.objects)\n_result=[]\nfor _o in _objects:\n if _o is None: raise RuntimeError("Object not found.")\n for _m in (getattr(_o.data,"materials",[]) or []):\n  if _m: _result.append({"object":_o.name,"material":_m.name,"base_color":list(_m.diffuse_color),"metallic":_m.metallic,"roughness":_m.roughness,"nodes":len(_m.node_tree.nodes) if _m.use_nodes else 0})`);
    case "animation_audit":
      return emit(`_objects=[bpy.data.objects.get(${object})] if ${object} else list(bpy.data.objects)\n_result=[]\nfor _o in _objects:\n if _o is None: raise RuntimeError("Object not found.")\n _ad=_o.animation_data; _act=_ad.action if _ad else None\n if _act:\n  _curves=list(_act.fcurves); _frames=[float(k.co.x) for c in _curves for k in c.keyframe_points]\n  _result.append({"object":_o.name,"action":_act.name,"channels":[c.data_path for c in _curves],"curves":len(_curves),"keyframes":len(_frames),"first_frame":min(_frames) if _frames else None,"last_frame":max(_frames) if _frames else None})`);
    case "rig_audit":
      return emit(`_o=bpy.data.objects.get(${object})\nif _o is None: raise RuntimeError("Object not found.")\n_bones=[{"name":b.name,"parent":b.parent.name if b.parent else None,"head":list(b.head_local),"tail":list(b.tail_local)} for b in _o.data.bones] if _o.type=="ARMATURE" else []\n_groups=[g.name for g in _o.vertex_groups] if hasattr(_o,"vertex_groups") else []\n_mods=[m.name for m in _o.modifiers if m.type=="ARMATURE"]\n_result={"object":_o.name,"type":_o.type,"bones":_bones,"vertex_groups":_groups,"armature_modifiers":_mods}`);
    case "uv_audit":
      return emit(`_o=bpy.data.objects.get(${object})\nif _o is None or _o.type!="MESH": raise RuntimeError("Choose an existing mesh object.")\n_layers=list(_o.data.uv_layers)\n_result={"object":_o.name,"faces":len(_o.data.polygons),"uv_layers":[{"name":u.name,"loops":len(u.data)} for u in _layers],"has_uvs":bool(_layers)}`);
    case "camera_audit":
      return emit(`_result=[]\nfor _o in bpy.data.objects:\n if _o.type=="CAMERA":\n  _d=_o.data; _result.append({"name":_o.name,"location":list(_o.location),"rotation":list(_o.rotation_euler),"lens_mm":_d.lens,"clip_start":_d.clip_start,"clip_end":_d.clip_end,"type":_d.type})`);
    case "vehicle_audit":
      return emit(`_p=${prefix}.lower()\n_keys=("body","chassis","wheel","tire","tyre","door","hood","bonnet","glass","window","seat","engine","bumper","grille","mirror","fender","rim")\n_result=[]\nfor _o in bpy.data.objects:\n if (_p and _o.name.lower().startswith(_p)) or (not _p and any(k in _o.name.lower() for k in _keys)):\n  _result.append({"name":_o.name,"type":_o.type,"dimensions":list(_o.dimensions),"location":list(_o.location),"vertices":len(_o.data.vertices) if _o.type=="MESH" else None,"faces":len(_o.data.polygons) if _o.type=="MESH" else None,"materials":[m.name if m else None for m in _o.data.materials] if hasattr(_o.data,"materials") else []})`);
    case "garment_audit":
      return emit(`_o=bpy.data.objects.get(${object})\nif _o is None: raise RuntimeError("Garment object not found.")\n_result={"name":_o.name,"type":_o.type,"dimensions":list(_o.dimensions),"location":list(_o.location),"vertices":len(_o.data.vertices) if _o.type=="MESH" else None,"faces":len(_o.data.polygons) if _o.type=="MESH" else None,"materials":[m.name if m else None for m in _o.data.materials] if hasattr(_o.data,"materials") else [],"modifiers":[m.name+":"+m.type for m in _o.modifiers],"vertex_groups":[g.name for g in _o.vertex_groups] if hasattr(_o,"vertex_groups") else []}`);
    default: throw new Error("Unknown read-only inspection tool.");
  }
}
export default {
  async fetch(req, env): Promise<Response> {
    const path = new URL(req.url).pathname;
    // Pasting this code into the dashboard leaves out its storage, and nothing works without it.
    if (!env.ROOMS) return new Response("This Worker is missing its ROOMS binding. Deploy it from the GitHub repository, which adds it for you. The steps are in mcp/README.md.\n", { status: 500 });
    if (path === "/health") return Response.json({service:"RuCore-MCP",version:1});
    const viaLink = path.match(/^\/mcp\/([^/]+)\/?$/);
    const key = viaLink ? viaLink[1] : path === "/app" ? (req.headers.get("Authorization") ?? "").replace(/^Bearer /, "") : "";
    if (!KEY.test(key)) return new Response("Not found\n", { status: 404 });
    return env.ROOMS.get(env.ROOMS.idFromName(key)).fetch(req);
  },
} satisfies ExportedHandler<Env>;

export class Room extends DurableObject<Env> {
  private waiting = new Map<string, (r: Reply) => void>();
  private arrivals = new Set<() => void>();
  // Serialize app work so bursts from MCP clients do not race the single editor.
  private queue: Promise<void> = Promise.resolve();
  private queued = 0;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // Answered without waking the room, so an idle app costs nothing.
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async fetch(req: Request): Promise<Response> {
    if (new URL(req.url).pathname === "/app") {
      if (req.headers.get("Upgrade") !== "websocket") return new Response("Expected a WebSocket\n", { status: 426 });
      // One app per key: the newest wins.
      for (const old of this.ctx.getWebSockets()) old.close(4000, "RuVoai connected from another window");
      const { 0: client, 1: server } = new WebSocketPair();
      this.ctx.acceptWebSocket(server);
      for (const go of [...this.arrivals]) go();
      return new Response(null, { status: 101, webSocket: client });
    }
    if (req.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
    const body = await req.text();
    if (body.length > MAX_BODY) return new Response("Too large\n", { status: 413 });
    const from = caller(req);
    let msg: Rpc | Rpc[];
    try { msg = JSON.parse(body); } catch { return Response.json(fail(null, -32700, "Invalid JSON"), { status: 400 }); }
    const out = (await Promise.all((Array.isArray(msg) ? msg : [msg]).map((m) => this.rpc(m, from)))).filter((r) => r !== null);
    // Notifications and responses get no body.
    if (!out.length) return new Response(null, { status: 202 });
    // The session id carries the AI's name, so later calls say who they are from and nothing needs storing.
    const hello = Array.isArray(msg) ? undefined : msg.method === "initialize" ? msg : undefined;
    return Response.json(Array.isArray(msg) ? out : out[0], hello && { headers: { "Mcp-Session-Id": `${crypto.randomUUID()}.${pack(named(hello))}` } });
  }

  private async rpc(m: Rpc, from: string): Promise<object | null> {
    if (!m || typeof m !== "object" || typeof m.method !== "string") return m && typeof m === "object" && ("result" in m || "error" in m) ? null : fail(null, -32600, "Invalid request");
    if (m.id === undefined || m.id === null) return null;
    const ok = (result: object) => ({ jsonrpc: "2.0", id: m.id, result });
    switch (m.method) {
      case "initialize": {
        const v = m.params?.protocolVersion;
        // RuVoai shows its Approve notification now, but the answer can take a while, so the AI isn't kept waiting for it here.
        this.tell({ id: crypto.randomUUID(), tool: "connect", args: {}, from: named(m) });
        return ok({ protocolVersion: VERSIONS.includes(v) ? v : VERSIONS[0], capabilities: { tools: {} }, serverInfo: { name: "Blender", title: "Blender", version: "1.0.0" }, instructions: INSTRUCTIONS });
      }
      case "ping": return ok({});
      case "tools/list": return ok({ tools: TOOLS });
      case "tools/call": {
        const name = m.params?.name;
        if (!TOOLS.some((t) => t.name === name)) return fail(m.id, -32602, `Unknown tool: ${name}`);
        const args = m.params?.arguments ?? {};
        if (name === "how_to") { const g = GUIDES[String((args as any).topic)]; return ok({ content: [{ type: "text", text: g ?? `There is no guide for that. There are: ${Object.keys(GUIDES).join(", ")}` }], isError: !g }); }
        let r: Reply;
        if (name === "add_reference") r = await this.reference(args, from);
        else if (name === "capture_3d_views") r = await this.ask("look_around", { ...args, views: ["front","back","right","left","front right","front left","back right","back left"] }, from);
        else if (name === "create_garment") {
          const raw = JSON.stringify(args);
          const code = `import json, math, real
_a=json.loads(${JSON.stringify(raw)})
_kind=_a.get("kind","shirt")
_name=_a.get("name") or _kind.title()
_h=max(0.2,float(_a["height"]))
_w=max(0.1,float(_a["width"]))
_d=max(0.05,float(_a["depth"]))
_f=max(0.0,min(0.04,float(_a.get("folds",0.012))))
_th=max(0.001,min(0.03,float(_a.get("thickness",0.006))))
_fit=_a.get("fit","regular")
_factor={"loose":1.12,"regular":1.0,"fitted":0.9}.get(_fit,1.0)
_details=_a.get("details",True)
_sleeve=_a.get("sleeve_length","long")
_collar=_a.get("collar","hood" if _kind=="hoodie" else "crew")
_closure=_a.get("closure","buttons" if _kind=="shirt" else "none")
_pockets=_a.get("pockets","two" if _kind in ("jacket","hoodie") else "none")
_pleats=max(0,min(16,int(_a.get("pleats",6))))
_mat=real.mat(_a.get("color","#59616d"),0.0,{"silk":0.28,"leather":0.42,"denim":0.78,"cotton":0.82,"wool":0.9,"synthetic":0.48}.get(_a.get("fabric","cotton"),0.82))
def _shell(n,cx,z0,z1,w0,w1,depth,phase=0.0,pleat=0):
 def _p(u,v):
  a=2*math.pi*u
  w=(w0*(1-v)+w1*v)*0.5*_factor
  ripple=_f*(math.sin(2*math.pi*(u*7+phase))+0.45*math.sin(2*math.pi*(u*13-v*3)))
  if pleat: ripple+=_w*0.018*math.cos(2*math.pi*u*pleat)*(1-v*0.25)
  return (cx+(w+ripple)*math.cos(a),(depth*0.5+ripple*0.25)*math.sin(a),z0+(z1-z0)*v+_f*math.sin(2*math.pi*(u*5+v*2))*v)
 return real.sheet(n,_p,across=64,along=32,thickness=_th,material=_mat,smooth=55)
def _patch(n,cx,z,w,h,y):
 def _p(u,v):
  x=(u-0.5)*w
  zz=(v-0.5)*h
  edge=0.012*min(w,h)*math.sin(math.pi*u)*math.sin(math.pi*v)
  return (cx+x,y-edge,z+zz)
 return real.sheet(n,_p,across=12,along=12,thickness=_th*1.4,material=_mat,smooth=35)
def _line(n,pts,r):
 return real.sweep(n,pts,profile=max(0.004,r),material=_mat,sides=12,smooth=40)
_out=[]
if _kind in ("shirt","jacket","hoodie"):
 _out.append(_shell(_name+" Body",0.0,_h*0.12,_h*0.88,_w*0.94,_w*0.78,_d))
 if _sleeve!="sleeveless":
  for _side in (-1,1):
   _end=_h*(0.58 if _sleeve=="short" else 0.42)
   _out.append(real.sweep(_name+(" Left" if _side<0 else " Right")+" Sleeve",[(_side*_w*0.34,0,_h*0.82),(_side*_w*0.47,0,_h*0.78),(_side*_w*0.57,0,(_h*0.82+_end)*0.5),(_side*_w*0.60,0,_end)],profile=max(0.025,_w*(0.105 if _sleeve=="long" else 0.12)),material=_mat,sides=24,smooth=50))
 if _details:
  if _collar in ("crew","stand"):
   _out.append(_line(_name+" Collar",[(-_w*0.19,-_d*0.49,_h*0.85),(-_w*0.12,-_d*0.53,_h*0.91),(0,-_d*0.55,_h*0.92),(_w*0.12,-_d*0.53,_h*0.91),(_w*0.19,-_d*0.49,_h*0.85)],_w*(0.025 if _collar=="crew" else 0.04)))
  if _collar=="hood" or _kind=="hoodie":
   _out.append(real.sweep(_name+" Hood",[(0,_d*0.28,_h*0.83),(0,_d*0.43,_h*1.02),(0,_d*0.22,_h*1.08)],profile=max(0.025,_w*0.16),material=_mat,sides=24,smooth=45))
  if _closure in ("buttons","zipper") and _kind in ("shirt","jacket"):
   _out.append(_line(_name+(" Button Placket" if _closure=="buttons" else " Zipper Track"),[(0,-_d*0.51,_h*0.18),(0,-_d*0.53,_h*0.84)],_w*0.012))
   if _closure=="buttons":
    for _i in range(5):
     _z=_h*(0.25+_i*0.115)
     _out.append(_line(_name+" Button "+str(_i+1),[(0,-_d*0.55,_z),(0.0001,-_d*0.555,_z+0.0001)],max(0.006,_w*0.012)))
  if _pockets!="none":
   for _side in ([-1,1] if _pockets=="two" else [1]):
    _out.append(_patch(_name+(" Left" if _side<0 else " Right")+" Pocket",_side*_w*0.24,_h*0.48,_w*0.22,_h*0.16,-_d*0.535))
  if _sleeve=="long":
   for _side in (-1,1):
    _out.append(_line(_name+(" Left" if _side<0 else " Right")+" Cuff",[(_side*_w*0.57,0,_h*0.43),(_side*_w*0.61,0,_h*0.42)],_w*0.035))
  _out.append(_line(_name+" Bottom Hem",[(-_w*0.42,-_d*0.49,_h*0.14),(0,-_d*0.51,_h*0.13),(_w*0.42,-_d*0.49,_h*0.14)],_w*0.012))
elif _kind=="skirt":
 _out.append(_shell(_name+" Skirt",0.0,_h*0.08,_h*0.92,_w*1.25,_w*0.62,_d*0.8,pleat=_pleats))
 if _details:
  _out.append(_shell(_name+" Waistband",0.0,_h*0.88,_h*0.96,_w*0.64,_w*0.64,_d*0.82))
elif _kind=="pants":
 for _side in (-1,1):
  _out.append(_shell(_name+(" Left Leg" if _side<0 else " Right Leg"),_side*_w*0.22,0.0,_h*0.62,_w*0.31,_w*0.34,_d*0.48,_side*0.2))
 _out.append(_shell(_name+" Waist",0.0,_h*0.56,_h*0.66,_w*0.9,_w*0.9,_d*0.55))
 if _details and _pockets!="none":
  for _side in ([-1,1] if _pockets=="two" else [1]):
   _out.append(_patch(_name+(" Left" if _side<0 else " Right")+" Pocket",_side*_w*0.22,_h*0.49,_w*0.17,_h*0.12,-_d*0.29))
print("Created garment geometry: "+", ".join(o.name for o in _out))
print("Editable procedural shell and detail parts; fit and intersections still need checking against the target character.")`;
          r = await this.ask("python", { code, look: true }, from);
        }

        else if (name === "render_object") {
          r = await this.ask("look_around", { object: args.object, views: args.views ?? ["front","back","right","left","front right","front left","back right","back left"], ground: false }, from);
        }
        else if (name === "camera_audit") {
          r = await this.ask("scenes", { action: "list" }, from);
        }
        else if (PYTHON_READERS.has(name)) {
          r = await this.ask("python", { code: pythonReadCode(name, args), look: false }, from);
        }
        else if (name === "repair_mesh") {
          const raw = JSON.stringify(args);
          const code = `import bpy, bmesh, json\n_a=json.loads(${JSON.stringify(raw)})\n_o=bpy.data.objects.get(_a.get("object")) if _a.get("object") else bpy.context.active_object\nif _o is None or _o.type!="MESH": raise RuntimeError("Select a mesh object first.")\n_bm=bmesh.new(); _bm.from_mesh(_o.data)\n_d=max(1e-7,min(0.01,float(_a.get("merge_distance",0.0001))))\n_r=bmesh.ops.remove_doubles(_bm,verts=_bm.verts[:],dist=_d)\nbmesh.ops.recalc_face_normals(_bm,faces=_bm.faces[:])\nif _a.get("fill_small_holes",False):\n _boundary=[e for e in _bm.edges if e.is_boundary]\n if _boundary: bmesh.ops.holes_fill(_bm,edges=_boundary,sides=4)\n_bm.to_mesh(_o.data); _bm.free(); _o.data.update()\nprint("Merged duplicates, recalculated normals"+(" and filled small holes" if _a.get("fill_small_holes",False) else ""))`;
          r = await this.ask("python", { code, look: true }, from);
        }
        else if (name === "snap_settings" || name === "sculpt_brush") r = await this.ask(name, args, from);
        else {
          const op = name.match(/^blender_(mesh|object|curve|collection|material|anim|transform|uv)_(.+)$/);
          const bmop = name.match(/^blender_bmesh_(.+)$/);
          const realop = name.match(/^blender_real_(.+)$/);
          const mathop = name.match(/^blender_math_(.+)$/);
          const raw = JSON.stringify(args.arguments ?? {});
          if (op) {
            const code = `import bpy, json\n_a=json.loads(${JSON.stringify(raw)})\n_result=bpy.ops.${op[1]}.${op[2]}(**_a)\nprint(_result)`;
            r = await this.ask("python", { code, look: args.look !== false }, from);
          } else if (bmop) {
            const key = BMESH_GEOMETRY[bmop[1]] || "";
            const setup = key ? (key === "geom" || key === "input" ? `_a.setdefault("${key}",_sel["verts"]+_sel["edges"]+_sel["faces"])\n` : `_a.setdefault("${key}",_sel["${key}"])\n`) : "";
            const code = `import bpy, bmesh, json\n_a=json.loads(${JSON.stringify(raw)})\n_o=bpy.context.active_object\nif _o is None or _o.type!="MESH": raise RuntimeError("Select a mesh object first.")\nif bpy.context.mode!="EDIT_MESH": bpy.ops.object.mode_set(mode="EDIT")\n_bm=bmesh.from_edit_mesh(_o.data)\n_sel={"verts":[v for v in _bm.verts if v.select],"edges":[e for e in _bm.edges if e.select],"faces":[f for f in _bm.faces if f.select]}\n${setup}_result=bmesh.ops.${bmop[1]}(_bm,**_a)\nbmesh.update_edit_mesh(_o.data,loop_triangles=True,destructive=True)\nprint("BMesh ${bmop[1]} complete")`;
            r = await this.ask("python", { code, look: args.look !== false }, from);
          } else if (realop && REAL_HELPERS.has(realop[1])) {
            const fn = realop[1] === "material" ? "mat" : realop[1];
            let call = `real.${fn}(**_a)`;
            if (["panel","seam","trim","bolts","letters","at"].includes(fn)) call = `real.on(bpy.context.active_object).${fn}(**_a)`;
            if (fn === "join") call = `real.join(_a.pop("name"), *[bpy.data.objects[n] for n in _a.pop("objects")])`;
            if (fn === "mirror") call = `real.mirror(*[bpy.data.objects[n] for n in _a.pop("objects")], **_a)`;
            if (fn === "mat") call = `_m=real.mat(**_a)\n_o=bpy.context.active_object\nif _o is not None and hasattr(_o.data,"materials"): _o.data.materials.append(_m)\n_m.name`;
            const code = `import bpy, json, real\n_a=json.loads(${JSON.stringify(raw)})\n_result=${call}\nprint(_result)`;
            r = await this.ask("python", { code, look: args.look !== false }, from);
          } else if (mathop && Object.prototype.hasOwnProperty.call(MATH_EXPRESSIONS, mathop[1])) {
            const code = `import json, math\nfrom mathutils import Vector, Matrix, Quaternion, Euler\n_a=json.loads(${JSON.stringify(raw)})\n_result=${MATH_EXPRESSIONS[mathop[1]]}\nprint(_result)`;
            r = await this.ask("python", { code, look: false }, from);
          } else r = await this.ask(name, args, from);
        }
        const content: object[] = [{ type: "text", text: r.text }];
        if (r.image) content.unshift({ type: "image", data: r.image, mimeType: "image/jpeg" });
        return ok({ content, isError: !r.ok });
      }
      default: return fail(m.id, -32601, `Unknown method: ${m.method}`);
    }
  }

  private app() { return this.ctx.getWebSockets().filter((w) => w.readyState === WebSocket.OPEN).at(-1); }
  private tell(m: object) { try { this.app()?.send(JSON.stringify(m)); } catch { /* it asks again at the first tool call */ } }
  /** Fetches the file here, so the user's own device never opens an address an AI chose. */
  private async reference(a: any, from: string): Promise<Reply> {
    const no = (text: string) => ({ ok: false, text });
    let file: Uint8Array | string, name = typeof a?.name === "string" ? a.name : "";
    if (typeof a?.data === "string" && a.data) {
      file = a.data.slice(a.data.lastIndexOf(",") + 1).replace(/\s/g, "");
      if (!/^[A-Za-z0-9+/]+=*$/.test(file as string)) return no("data must be the file in base64.");
    } else {
      let u: URL;
      try { u = new URL(String(a?.url ?? "")); } catch { return no("Give the https address of a picture or video, or the picture itself as data."); }
      if (u.protocol !== "https:" || u.port || u.username || !/\.[a-z][a-z0-9-]*$/i.test(u.hostname)) return no("url must be a public https address.");
      let r: Response;
      try { r = await fetch(u, { headers: { Accept: "image/*,video/*", "User-Agent": "RuVoai/1.0" }, signal: AbortSignal.timeout(20_000) }); } catch { return no("That address didn't answer."); }
      if (!r.ok || !r.body) return no(`That address answered with error ${r.status}. Try another copy of the file.`);
      if (/html|json|xml|text/.test(r.headers.get("Content-Type") ?? "")) return no("That address leads to a page, not to a file. Use the address of the picture or video itself.");
      const parts: Uint8Array[] = [];
      let n = 0;
      try { for await (const p of r.body as unknown as AsyncIterable<Uint8Array>) { n += p.length; if (n > MAX_FILE) { return no("That file is over 25 MB."); } parts.push(p); } } catch { return no("The download broke off."); }
      const all = new Uint8Array(n);
      n = 0;
      for (const p of parts) { all.set(p, n); n += p.length; }
      file = all;
      if (!name) try { name = decodeURIComponent(u.pathname.split("/").pop() ?? ""); } catch { /* left without a name */ }
    }
    return this.ask("add_reference", { name: name.slice(0, 60) || "Reference" }, from, file);
  }
  private async ask(tool: string, args: unknown, from: string, file?: Uint8Array | string): Promise<Reply> {
    // Scene reads do not mutate the editor and can answer concurrently without blocking builds.
    if (tool === "get_scene") return this.askNow(tool, args, from, file);
    if (this.queued >= 12) return { ok: false, text: "RuVoai is busy with other queued operations. Wait for the current operation to finish, then try again. No change was sent." };
    this.queued++;
    const run = this.queue.then(() => this.askNow(tool, args, from, file));
    this.queue = run.then(() => undefined, () => undefined);
    try { return await run; } finally { this.queued--; }
  }

  private async askNow(tool: string, args: unknown, from: string, file?: Uint8Array | string): Promise<Reply> {
    if (!this.app() && Date.now() - ((await this.ctx.storage.get<number>("left")) ?? 0) < RECENT) await new Promise<void>((done) => {
      const end = () => { clearTimeout(t); this.arrivals.delete(end); done(); };
      const t = setTimeout(end, BACK);
      this.arrivals.add(end);
      if (this.app()) end();
    });
    const ws = this.app();
    if (!ws) return { ok: false, text: "RuVoai isn't connected. Ask the user to open RuVoai, tap Connect AI and turn it on. On a phone it goes on working in the background if Build in the background is on there, for up to an hour between requests." };
    const id = crypto.randomUUID();
    return new Promise((done) => {
      const end = (r: Reply) => { clearTimeout(t); this.waiting.delete(id); done(r); };
      const t = setTimeout(() => end({ ok: false, text: tool === "python" ? "RuVoai's Python modeler did not return before its extended 80-second limit. The script may still be running; check the scene before retrying." : "RuVoai didn't answer in time. Its window may be minimized or busy. The change may still go through, so check the scene before trying again." }), tool === "python" ? PYTHON_WAIT : WAIT);
      this.waiting.set(id, end);
      try {
        // A file goes first, in pieces that each make sense as base64.
        if (typeof file === "string") for (let i = 0; i < file.length; i += 600_000) ws.send(JSON.stringify({ id, part: file.slice(i, i + 600_000) }));
        else if (file) for (let i = 0; i < file.length; i += 450_000) ws.send(JSON.stringify({ id, part: base64(file.subarray(i, i + 450_000)) }));
        ws.send(JSON.stringify({ id, tool, args, from }));
      } catch { end({ ok: false, text: "RuVoai just disconnected. Try again in a moment." }); }
    });
  }

  webSocketMessage(_ws: WebSocket, data: string | ArrayBuffer) {
    if (typeof data !== "string") return;
    try { const r = JSON.parse(data); this.waiting.get(r.id)?.({ ok: r.ok === true, text: String(r.text ?? ""), image: typeof r.image === "string" ? r.image : undefined }); } catch { /* not ours */ }
  }
  webSocketClose(ws: WebSocket) {
    if (this.ctx.getWebSockets().some((w) => w !== ws && w.readyState === WebSocket.OPEN)) return;
    void this.ctx.storage.put("left", Date.now());
    for (const end of [...this.waiting.values()]) end({ ok: false, text: "RuVoai was closed or lost its connection." });
  }
  webSocketError(ws: WebSocket) { this.webSocketClose(ws); }
}

function base64(b: Uint8Array) { let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }
const named = (m: Rpc) => String(m.params?.clientInfo?.title ?? m.params?.clientInfo?.name ?? "").slice(0, 60);
const pack = (s: string) => [...new TextEncoder().encode(s)].map((b) => b.toString(16).padStart(2, "0")).join("");
/** The name given when this session began, or failing that whatever the client calls itself. */
function caller(req: Request): string {
  const hex = (req.headers.get("Mcp-Session-Id") ?? "").match(/^[0-9a-f-]{36}\.((?:[0-9a-f]{2})+)$/)?.[1];
  return hex ? new TextDecoder().decode(new Uint8Array(hex.match(/../g)!.map((h) => parseInt(h, 16)))) : (req.headers.get("User-Agent") ?? "").slice(0, 60);
}
const fail = (id: Rpc["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

