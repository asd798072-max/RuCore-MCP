const SERVER = { name: "rucore-mcp", version: "0.1.0" };
const MAX_BODY = 64 * 1024;
const MAX_ITEMS = 5000;

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra }
  });
}
function rpc(id, result) { return { jsonrpc: "2.0", id: id ?? null, result }; }
function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}
function textResult(value, structuredContent) {
  return { content: [{ type: "text", text: JSON.stringify(value) }], ...(structuredContent ? { structuredContent } : {}) };
}
function finiteVector(v, name = "vector") {
  if (!Array.isArray(v) || v.length !== 3 || !v.every(Number.isFinite)) throw new Error(name + " must be an array of three finite numbers");
  if (v.some(n => Math.abs(n) > 1e7)) throw new Error(name + " values exceed the supported range");
  return v;
}
function vectorTool(args) {
  const a = finiteVector(args.a, "a");
  const op = args.operation;
  if (op === "length") return { value: Math.hypot(...a) };
  if (op === "normalize") {
    const len = Math.hypot(...a);
    if (len === 0) throw new Error("Cannot normalize a zero vector");
    return { value: a.map(n => n / len) };
  }
  const b = finiteVector(args.b, "b");
  if (op === "add") return { value: a.map((n, i) => n + b[i]) };
  if (op === "subtract") return { value: a.map((n, i) => n - b[i]) };
  if (op === "dot") return { value: a.reduce((s, n, i) => s + n * b[i], 0) };
  if (op === "cross") return { value: [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]] };
  throw new Error("Unsupported operation");
}
function boxGeometry(args) {
  const size = finiteVector(args.size, "size");
  if (size.some(n => n <= 0 || n > 1e6)) throw new Error("size values must be greater than 0 and at most 1,000,000");
  const position = args.position === undefined ? [0,0,0] : finiteVector(args.position, "position");
  const segments = args.segments === undefined ? [1,1,1] : finiteVector(args.segments, "segments");
  if (segments.some(n => !Number.isInteger(n) || n < 1 || n > 128)) throw new Error("segments must be integers from 1 to 128");
  return {
    type: "box",
    size,
    position,
    segments,
    bounds: {
      min: position.map((n,i) => n - size[i] / 2),
      max: position.map((n,i) => n + size[i] / 2)
    }
  };
}
function validateScene(args) {
  const scene = args.scene;
  if (!scene || typeof scene !== "object" || Array.isArray(scene)) throw new Error("scene must be a JSON object");
  const objects = scene.objects ?? [];
  if (!Array.isArray(objects) || objects.length > MAX_ITEMS) throw new Error("scene.objects must be an array with at most 5000 entries");
  const issues = [];
  const ids = new Set();
  objects.forEach((obj, i) => {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) { issues.push({ index: i, issue: "object must be a JSON object" }); return; }
    if (typeof obj.id !== "string" || !obj.id.trim()) issues.push({ index: i, issue: "missing string id" });
    else if (ids.has(obj.id)) issues.push({ index: i, issue: "duplicate id: " + obj.id });
    else ids.add(obj.id);
    if (obj.position !== undefined) {
      try { finiteVector(obj.position, "position"); } catch (e) { issues.push({ index: i, issue: e.message }); }
    }
    if (obj.size !== undefined) {
      try {
        const s = finiteVector(obj.size, "size");
        if (s.some(n => n <= 0)) issues.push({ index: i, issue: "size values must be positive" });
      } catch (e) { issues.push({ index: i, issue: e.message }); }
    }
  });
  return { valid: issues.length === 0, objectCount: objects.length, issues };
}
const tools = [
  { name: "rucore_server_info", description: "Return RuCore-MCP server version and current integration capabilities.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  { name: "rucore_vector_math", description: "Perform validated 3D vector math: add, subtract, dot, cross, normalize, or length.", inputSchema: { type: "object", properties: { operation: { type: "string", enum: ["add","subtract","dot","cross","normalize","length"] }, a: { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 }, b: { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 } }, required: ["operation","a"], additionalProperties: false } },
  { name: "rucore_geometry_box", description: "Create a validated 3D box geometry descriptor with position, dimensions, segments, and bounds.", inputSchema: { type: "object", properties: { size: { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 }, position: { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 }, segments: { type: "array", items: { type: "integer" }, minItems: 3, maxItems: 3 } }, required: ["size"], additionalProperties: false } },
  { name: "rucore_scene_validate", description: "Validate a JSON scene manifest for object structure, unique IDs, finite positions, and positive sizes.", inputSchema: { type: "object", properties: { scene: { type: "object" } }, required: ["scene"], additionalProperties: false } },
  { name: "rucore_bridge_status", description: "Report whether the optional Android bridge is configured. This does not access the device.", inputSchema: { type: "object", properties: {}, additionalProperties: false } }
];
async function callTool(name, args, env) {
  if (!args || typeof args !== "object" || Array.isArray(args)) throw new Error("arguments must be an object");
  switch (name) {
    case "rucore_server_info":
      return { name: SERVER.name, version: SERVER.version, transport: "MCP JSON-RPC over HTTPS", authentication: "bearer", androidBridge: "not_connected", capabilities: ["vector_math","box_geometry_descriptor","scene_manifest_validation"] };
    case "rucore_vector_math": return vectorTool(args);
    case "rucore_geometry_box": return boxGeometry(args);
    case "rucore_scene_validate": return validateScene(args);
    case "rucore_bridge_status": return { configured: Boolean(env.ANDROID_BRIDGE_SHARED_SECRET), connected: false, note: "A separately installed and paired Android bridge is required for device and engine access." };
    default: throw new Error("Unknown tool: " + name);
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, server: SERVER.name, version: SERVER.version, authRequired: true });
    }
    if (request.method !== "POST" || !["/", "/mcp"].includes(url.pathname)) return json({ error: "Not found" }, 404);
    if (!env.RUCORE_API_KEY) return json({ error: "Server authentication is not configured" }, 503);
    const auth = request.headers.get("authorization") || "";
    const supplied = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!supplied || supplied.length !== env.RUCORE_API_KEY.length) return json({ error: "Unauthorized" }, 401);
    let authorized = true;
    for (let i = 0; i < supplied.length; i++) if (supplied.charCodeAt(i) !== env.RUCORE_API_KEY.charCodeAt(i)) authorized = false;
    if (!authorized) return json({ error: "Unauthorized" }, 401);
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return json({ error: "Content-Type must be application/json" }, 415);
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ error: "Request body too large" }, 413);
    let message;
    try { message = JSON.parse(raw); } catch { return json(rpcError(null, -32700, "Parse error")); }
    if (Array.isArray(message)) return json(rpcError(null, -32600, "Batch requests are not supported"));
    if (!message || message.jsonrpc !== "2.0" || typeof message.method !== "string") return json(rpcError(message?.id, -32600, "Invalid Request"));
    const id = message.id;
    try {
      if (message.method === "notifications/initialized" || message.method.startsWith("notifications/")) return new Response(null, { status: 202, headers: { "cache-control": "no-store" } });
      if (message.method === "initialize") return json(rpc(id, { protocolVersion: message.params?.protocolVersion || "2025-03-26", capabilities: { tools: { listChanged: false } }, serverInfo: SERVER, instructions: "RuCore-MCP offers safe geometry descriptors, vector math, and scene-manifest validation. Android and engine access require a separately paired local bridge." }));
      if (message.method === "ping") return json(rpc(id, {}));
      if (message.method === "tools/list") return json(rpc(id, { tools }));
      if (message.method === "tools/call") {
        const name = message.params?.name;
        const args = message.params?.arguments || {};
        try {
          const result = await callTool(name, args, env);
          return json(rpc(id, textResult(result, result)));
        } catch (e) {
          return json(rpc(id, { content: [{ type: "text", text: e.message }], isError: true }));
        }
      }
      return json(rpcError(id, -32601, "Method not found"));
    } catch {
      return json(rpcError(id, -32603, "Internal error"));
    }
  }
};
