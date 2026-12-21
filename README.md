# MCP Maker: MCP servers for Claude and other AI assistants

[![CI](https://github.com/RexGuard/MikroTik-MCP/actions/workflows/ci.yml/badge.svg)](https://github.com/RexGuard/MikroTik-MCP/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![MCP](https://img.shields.io/badge/Model_Context_Protocol-servers-5c4ee5)](https://modelcontextprotocol.io)

Open-source [Model Context Protocol](https://modelcontextprotocol.io) (MCP) servers that connect Claude, and any other MCP-compatible AI assistant, to real-world systems. Each server lives in its own folder under [`servers/`](servers) with its own README, tests, version and releases.

## Servers

| Server | What it connects to | Install | Docs |
|--------|---------------------|---------|------|
| [MikroTik](servers/mikrotik) | MikroTik RouterOS routers and switches (REST API v7, binary API v6/v7) | Claude Desktop extension `mikrotik-mcp.mcpb` from the [releases](https://github.com/RexGuard/MikroTik-MCP/releases?q=mikrotik-v&expanded=true), or `npx -y -p github:RexGuard/MikroTik-MCP mikrotik-mcp` | [README](servers/mikrotik/README.md) |

## Repository layout

```
servers/<name>/        one MCP server per folder: its own package.json, src/, test/, README.md
                       and, for a Claude Desktop extension, manifest.json and scripts/build-mcpb.mjs
templates/server/      starting point for a new server (copied by npm run new-server)
scripts/new-server.mjs creates servers/<name> from the template
tsconfig.base.json     TypeScript settings every server extends
package.json           npm workspace root: shared dev tools and one command (bin) per server
```

The repository is an [npm workspace](https://docs.npmjs.com/cli/using-npm/workspaces): one `npm install` at the root installs and builds every server, and they share one `package-lock.json`.

## Development

```bash
npm install                               # install and build every server
npm test                                  # test every server
npm test --workspace servers/mikrotik     # test one server
```

### Add a new MCP server

```bash
npm run new-server -- unifi "UniFi Network"
npm install
npm test --workspace servers/unifi
```

This copies [`templates/server`](templates/server) to `servers/unifi`, fills in the names, and adds a `unifi-mcp` command to the root `package.json` so it can run straight from GitHub with `npx -y -p github:RexGuard/MikroTik-MCP unifi-mcp`. Then:

1. Replace the example tool in `servers/unifi/src/server.ts`. Prefix tool names with the server name (`unifi_...`) so they stay distinct when several servers are installed.
2. If it needs runtime dependencies besides the MCP SDK and zod, add them to the server's `package.json` and to the root `package.json`.
3. Add a row to the table above.
4. Optional: to ship a one-click Claude Desktop extension, copy `manifest.json`, `assets/icon.png` and `scripts/build-mcpb.mjs` from `servers/mikrotik` and adapt them, and add a `build:mcpb` script. CI then builds its `.mcpb` on every pull request.

### Releases

Each server is versioned and released on its own. Push a tag named `<folder>-v<version>`, for example `mikrotik-v0.2.0`; the [release workflow](.github/workflows/release.yml) tests that server, checks the tag matches its `package.json`, and publishes a GitHub release with its `.mcpb` attached.

## License

MIT. See [LICENSE](LICENSE).
