# RuCore-MCP

An independent, authenticated MCP server for the RuCore toolchain.

## Status

Initial foundation. The remote Worker provides stateless MCP over HTTPS using JSON-RPC 2.0 and Streamable HTTP-style POST requests. It does **not** directly access Android files or control a local 3D engine. Those capabilities require a separately installed Android bridge that connects outward to this server.

## Current tools

- `rucore_server_info` — server capabilities and integration status.
- `rucore_vector_math` — validated vector operations (add, subtract, dot, cross, normalize, length).
- `rucore_geometry_box` — generate a validated box geometry descriptor.
- `rucore_scene_validate` — validate a JSON scene manifest and report structural issues.
- `rucore_bridge_status` — report whether a local bridge is configured (not a device discovery mechanism).

## Deploy

Deploy `src/worker.js` as a **new** Cloudflare Worker named `rucore-mcp`. Set the Worker secret `RUCORE_API_KEY` before exposing the endpoint. Never commit the key.

Requests must include:

```http
Authorization: Bearer <RUCORE_API_KEY>
Content-Type: application/json
Accept: application/json, text/event-stream
```

The server supports `initialize`, `notifications/initialized`, `ping`, `tools/list`, and `tools/call`.

## Security

- All MCP routes require a bearer key.
- No wildcard CORS.
- Input sizes and numeric values are bounded.
- No arbitrary code execution, filesystem access, shell, or remote URL fetching.
- Rotate the key if it is exposed.

## Roadmap

1. Add an authenticated Android bridge with explicit pairing.
2. Add engine-specific adapters and real project-file operations through that bridge.
3. Add tests for protocol compatibility, validation, and bridge authorization.
4. Add CI and deployment automation.

Do not describe bridge-dependent features as available until the Android component exists and passes end-to-end tests.
