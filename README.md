# RuCore-MCP

**The independent MCP gateway for RuVoai.** This repository replaces the former RuForma-hosted MCP endpoint as the default AI connection for RuVoai.

## How it works

- MCP clients connect to `/mcp/<private-key>`.
- RuVoai opens an outbound WebSocket to `/app` using the matching key.
- A Cloudflare Durable Object securely pairs both connections and relays tool calls.
- The app executes scene operations in its own Rust engine. The Worker never receives direct filesystem or arbitrary shell access.

## Included capabilities

The MCP tool catalog includes scene inspection, modeling/build operations, scripting, geometry, sculpting, rigging, materials and textures, animation, lighting, screenshots, camera navigation, undo/redo, references, sound and project helpers. RuVoai validates and executes operations locally.

## Deploy

This Worker requires the `ROOMS` Durable Object binding and the SQLite migration declared in `wrangler.toml`. CircleCI runs TypeScript checks and MCP relay protocol tests on every main update. It deploys only this Worker when `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are configured as CircleCI project environment variables.

```sh
npm install
npm run check
npm test
npx wrangler deploy
```

## Connect

RuVoai defaults to `rucore-mcp.asd798072.workers.dev`. Open **Connect AI**, create a private link, add that link to the MCP client, then approve the connection inside RuVoai.

Treat the private link as a password. Use **New link** to revoke the previous link. Do not commit private links or keys.

## Important

The Android app is the engine authority. The Worker only relays approved MCP requests; it does not independently modify local files or execute arbitrary code.
