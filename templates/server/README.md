# __TITLE__ MCP Server

An open-source [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server that lets Claude and other MCP-compatible AI assistants work with __TITLE__.

## Tools

| Tool | What it does |
|------|--------------|
| `__NAME___echo` | Example tool: returns the text it is given |

## Install

### Claude Code

```bash
claude mcp add __NAME__ -- npx -y -p github:RexGuard/MikroTik-MCP __NAME__-mcp
```

### Other MCP clients

```json
{
  "mcpServers": {
    "__NAME__": {
      "command": "npx",
      "args": ["-y", "-p", "github:RexGuard/MikroTik-MCP", "__NAME__-mcp"]
    }
  }
}
```

## Development

```bash
npm test     # from the repository root or this folder
```
