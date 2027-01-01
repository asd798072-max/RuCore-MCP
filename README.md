# Blender MCP for RuVoai

**An independent Blender-compatible MCP server for RuVoai.** The MCP endpoint identifies itself to clients as **Blender** and exposes more than 300 executable tools across mesh modeling, BMesh editing, sculpting, materials, clothing, rigging, animation, camera inspection, geometry math and scene repair.

## How it works

- MCP clients connect to `/mcp/<private-key>`.
- RuVoai opens an outbound WebSocket to `/app` using the matching key.
- A Cloudflare Durable Object securely pairs both connections and relays tool calls.
- RuVoai executes approved scene operations locally. The Worker does not receive direct filesystem or arbitrary shell access.

## Modeling and inspection

The active catalog stages 46 tools, including RuPython in a restricted in-app sandbox, procedural garment construction, animation/video workflows, vehicle export support, ten read-only inspection/capture tools, BMesh diagnostics, precision snap settings and isolated/eight-angle model captures. The broader source catalog also contains additional Blender-compatible operator and geometry-math wrappers that remain staged out until individually tested.

The eight-angle capture includes front, back, right, left, front-right, front-left, back-right and back-left views. It renders from an off-screen scene copy and leaves the user's viewport in place. `render_object` isolates a named object and hides the viewport grid/ground overlay; it currently returns a normal image rather than an alpha-transparent PNG. Read-only audits cover object dimensions, mesh statistics, PBR materials, animation channels, skeletons, UVs, cameras, vehicle assemblies and garments.

## Deploy

This Worker requires the `ROOMS` Durable Object binding and the SQLite migration declared in `wrangler.toml`. GitHub Actions runs TypeScript checks, MCP protocol tests and live health/route smoke tests on updates to `main`.

```sh
npm install
npm run check
npm test
npx wrangler deploy
```

## Connect

RuVoai defaults to `rucore-mcp.asd798072.workers.dev`. Open **Connect AI**, create a private link, add that link to the MCP client under the name **Blender**, then approve the connection inside RuVoai.

Treat the private link as a password. Use **New link** to revoke the previous link. Do not commit private links or keys.

## Important

The Android app is the engine authority. The Worker relays approved MCP requests; it does not independently modify local files or execute arbitrary code.
