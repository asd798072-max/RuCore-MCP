// Protocol test with a stand-in for the app. Start `npm run dev` first, then `npm test`.
// Includes a complete Python-modeler request round-trip through the MCP bridge.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import WebSocket from "ws";

const base = process.env.URL ?? "http://localhost:8787";
const key = randomBytes(20).toString("hex");
const connect = async (k) => { const c = new Client({ name: "test", version: "1" }); await c.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp/${k}`))); return c; };
const app = (k, onAsk) => new Promise((ok, no) => { const w = new WebSocket(`${base.replace("http", "ws")}/app`, { headers: { Authorization: `Bearer ${k}` } }); w.on("open", () => ok(w)); w.on("error", no); w.on("message", (m) => { if (String(m) !== "pong") onAsk(JSON.parse(m), w); }); });

const c = await connect(key);
const listed = (await c.listTools()).tools;
const toolNames = listed.map((t) => t.name);
const buildSchema = listed.find((t) => t.name === "build").inputSchema;
assert.ok(buildSchema.properties.steps.items.properties.op.enum.includes("weight_paint"));
assert.ok(buildSchema.properties.steps.items.properties.op.enum.includes("keyframe"));
const pythonTool = listed.find((t) => t.name === "python");
assert.ok(pythonTool, "Model with Python tool must be registered");
assert.ok(pythonTool.inputSchema.anyOf?.some(x => x.required?.includes("code")), "Python requires a complete script or edit");
assert.ok(pythonTool.inputSchema.anyOf?.some(x => x.required?.includes("edit")), "Python supports explicit script edits");
assert.ok(buildSchema.properties.steps.items.properties.bone);
assert.ok(toolNames.length >= 300, `expected 300+ executable tools, got ${toolNames.length}`);
assert.equal(new Set(toolNames).size, toolNames.length, "tool names must be unique");
for (const name of ["get_scene","python","sculpt_brush","snap_settings","capture_3d_views","create_garment","repair_mesh","blender_mesh_bevel","blender_bmesh_bevel","blender_real_loft","blender_math_vector_add","inspect_mesh","geometry_graph","modifier_stack"]) assert.ok(toolNames.includes(name), name);
let r = await c.callTool({ name: "how_to", arguments: { topic: "vehicle" } });
assert.ok(!r.isError && r.content[0].text.includes("wheelbase"));
assert.ok((await c.callTool({ name: "how_to", arguments: { topic: "nope" } })).isError);
for (const [topic, phrase] of [["rigging", "weight_paint"], ["animation", "keyframe"], ["rendering", "metallic"], ["physics", "rigid-body collision solver"]]) { r = await c.callTool({ name: "how_to", arguments: { topic } }); assert.ok(!r.isError && r.content[0].text.includes(phrase), topic); }
r = await c.callTool({ name: "get_scene", arguments: {} });
assert.ok(r.isError && r.content[0].text.includes("isn't connected"));

const w = await app(key, (q, w) => w.send(JSON.stringify({ id: q.id, ok: true, text: `${q.tool}:${JSON.stringify(q.args)}`, image: q.tool === "screenshot" ? "AAAA" : null })));
r = await c.callTool({ name: "scenes", arguments: { action: "list" } });
assert.equal(r.content[0].text, 'scenes:{"action":"list"}');
r = await c.callTool({ name: "sculpt", arguments: { shapes: [{ form: "Ball", how: "Add", at: [0, 0, 1], size: [2, 2, 2] }] } });
assert.equal(r.content[0].text, 'sculpt:{"shapes":[{"form":"Ball","how":"Add","at":[0,0,1],"size":[2,2,2]}]}');
r = await c.callTool({ name: "python", arguments: { code: "import bpy\nmesh=bpy.data.meshes.new('MCP Python Smoke')\nmesh.from_pydata([(0,0,0),(1,0,0),(0,1,0)], [], [(0,1,2)])\nobj=bpy.data.objects.new('MCP Python Smoke',mesh)\nbpy.context.collection.objects.link(obj)", look: false } });
assert.deepEqual(JSON.parse(r.content[0].text.slice("python:".length)), { code: "import bpy\\nmesh=bpy.data.meshes.new('MCP Python Smoke')\\nmesh.from_pydata([(0,0,0),(1,0,0),(0,1,0)], [], [(0,1,2)])\\nobj=bpy.data.objects.new('MCP Python Smoke',mesh)\\nbpy.context.collection.objects.link(obj)", look: false });
r = await c.callTool({ name: "build", arguments: { steps: [{ op: "add" }] } });
assert.equal(r.content[0].text, 'build:{"steps":[{"op":"add"}]}');
r = await c.callTool({ name: "build", arguments: { steps: [{ op: "weight_paint", object: "Body", bone: "Arm.L", position: [0, 0, 0], radius: 0.5, amount: 0.6, action: "Add" }, { op: "keyframe", object: "Arm.L", keys: [{ time: 0.5, turn: [0, 30, 0] }] }] } });
assert.ok(r.content[0].text.includes("weight_paint") && r.content[0].text.includes("keyframe"));
for (const [name, args] of [
  ["rig", { object: "Character", bones: [{ name: "Root", from: [0, 0, 0], to: [0, 0, 1] }] }],
  ["texture", { object: "Character", preset: "Leather" }],
  ["animate", { object: "Character", keys: [{ time: 0 }, { time: 1, turn: [0, 20, 0] }] }],
  ["act", { object: "Character", act: "Idle" }],
  ["motion", { object: "Character", motion: "Bob" }],
  ["effect", { preset: "Fire" }],
  ["lighting", { time_of_day: 16 }],
  ["uv", { object: "Character", action: "Smart" }],
]) {
  r = await c.callTool({ name, arguments: args });
  assert.equal(r.content[0].text, name + ":" + JSON.stringify(args));
}
r = await c.callTool({ name: "blender_mesh_bevel", arguments: { arguments: { offset: 0.02, segments: 3 }, look: false } });
assert.ok(r.content[0].text.startsWith("python:") && r.content[0].text.includes("bpy.ops.mesh.bevel"));
r = await c.callTool({ name: "blender_bmesh_bevel", arguments: { arguments: { offset: 0.01 }, look: false } });
assert.ok(r.content[0].text.startsWith("python:") && r.content[0].text.includes("bmesh.ops.bevel"));
r = await c.callTool({ name: "blender_math_vector_add", arguments: { arguments: { a: [1,2,3], b: [4,5,6] } } });
assert.ok(r.content[0].text.startsWith("python:") && r.content[0].text.includes("Vector"));
r = await c.callTool({ name: "capture_3d_views", arguments: {} });
assert.ok(r.content[0].text.startsWith("look_around:") && r.content[0].text.includes("front right") && r.content[0].text.includes("back left"));
r = await c.callTool({ name: "create_garment", arguments: { kind: "shirt", height: 1.4, width: 0.8, depth: 0.35, color: "#667788" } });
assert.ok(r.content[0].text.startsWith("python:") && r.content[0].text.includes("real.sheet") && r.content[0].text.includes("Pocket") && r.content[0].text.includes("Button Placket"));
r = await c.callTool({ name: "repair_mesh", arguments: {} });
assert.ok(r.content[0].text.startsWith("python:") && r.content[0].text.includes("remove_doubles"));
r = await c.callTool({ name: "snap_settings", arguments: { enabled: true, vertices: true, step: 0.1 } });
assert.equal(r.content[0].text, 'snap_settings:{"enabled":true,"vertices":true,"step":0.1}');
r = await c.callTool({ name: "inspect_mesh", arguments: { object: "Cube" } });
assert.equal(r.content[0].text, 'inspect_mesh:{"object":"Cube"}');
const graph = { nodes: [{ id: 1, op: "Input" }, { id: 2, inputs: [1], op: { Subdivide: { levels: 1 } } }], output: 2 };
r = await c.callTool({ name: "geometry_graph", arguments: { object: "Cube", graph } });
assert.ok(r.content[0].text.startsWith("geometry_graph:") && r.content[0].text.includes('"output":2'));
r = await c.callTool({ name: "modifier_stack", arguments: { object: "Cube", action: "list" } });
assert.equal(r.content[0].text, 'modifier_stack:{"object":"Cube","action":"list"}');
r = await c.callTool({ name: "sculpt_brush", arguments: { brush: "Draw", points: [[0,0,0]], radius: 0.2, strength: 0.5 } });
assert.ok(r.content[0].text.startsWith("sculpt_brush:"));
r = await c.callTool({ name: "screenshot", arguments: {} });
assert.equal(r.content[0].type, "image");
await Promise.all(Array.from({ length: 20 }, async (_, i) => assert.equal((await c.callTool({ name: "get_scene", arguments: { i } })).content[0].text, `get_scene:{"i":${i}}`)));

// A file reaches the app whole and in order, ahead of its request, and nothing but public https is fetched.
{
  const k = randomBytes(20).toString("hex"), pic = randomBytes(1_500_000);
  let got = Buffer.alloc(0), at;
  await app(k, (q, w) => { if (q.part) { at = q.id; got = Buffer.concat([got, Buffer.from(q.part, "base64")]); } else if (q.tool === "add_reference") w.send(JSON.stringify({ id: q.id, ok: at === q.id && got.equals(pic) && !q.args.data, text: q.args.name })); });
  const f = await connect(k);
  r = await f.callTool({ name: "add_reference", arguments: { data: `data:image/png;base64,${pic.toString("base64")}`, name: "Fox" } });
  assert.ok(!r.isError && r.content[0].text === "Fox");
  for (const url of ["http://example.com/a.png", "https://127.0.0.1/a.png", "https://[::1]/a.png", "https://localhost/a.png", "https://example.com:8443/a.png", "nope"]) assert.ok((await f.callTool({ name: "add_reference", arguments: { url } })).isError, url);
}

// The app hears who is connecting, and who each later call is from.
{
  const k = randomBytes(20).toString("hex"), seen = [];
  await app(k, (q, w) => { seen.push([q.tool, q.from]); w.send(JSON.stringify({ id: q.id, ok: true, text: "" })); });
  const n = new Client({ name: "Gemini é", version: "1" }); await n.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp/${k}`)));
  await n.callTool({ name: "undo", arguments: {} });
  assert.deepEqual(seen, [["connect", "Gemini é"], ["undo", "Gemini é"]]);
}

// Another key is another room.
const other = await connect(randomBytes(20).toString("hex"));
assert.ok((await other.callTool({ name: "get_scene", arguments: {} })).isError);

// The newest app takes over, and losing it mid-call reports straight away.
const closed = new Promise((ok) => w.on("close", ok));
await app(key, (_, w) => w.close());
await closed;
r = await c.callTool({ name: "get_scene", arguments: {} });
assert.ok(r.isError && r.content[0].text.includes("lost its connection"), r.content[0].text);

// On a phone, RuVoai drops out while the AI's app is in front. A request made then waits for it to come back.
const late = c.callTool({ name: "get_scene", arguments: {} });
await new Promise((ok) => setTimeout(ok, 1500));
await app(key, (q, w) => w.send(JSON.stringify({ id: q.id, ok: true, text: "back" })));
assert.equal((await late).content[0].text, "back");

await assert.rejects(c.callTool({ name: "format_disk", arguments: {} }));
for (const [path, init, want] of [["/mcp/short", { method: "POST" }, 404], ["/app", {}, 404], [`/mcp/${key}`, {}, 405], [`/mcp/${key}`, { method: "POST", body: "{" }, 400], ["/health", {}, 200]]) assert.equal((await fetch(base + path, init)).status, want, path);
console.log("All MCP checks passed");
process.exit(0);
