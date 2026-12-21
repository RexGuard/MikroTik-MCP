import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export const VERSION = "0.1.0";

/** Builds the server. Kept apart from index.ts so tests can connect to it in memory. */
export function createServer(): McpServer {
  const server = new McpServer(
    { name: "__NAME__-mcp", version: VERSION },
    { instructions: "Tools for working with __TITLE__." },
  );

  // Replace this example with the real tools. Name them __NAME___<verb> so they
  // stay distinct when several MCP servers are installed side by side.
  server.registerTool(
    "__NAME___echo",
    {
      title: "Echo",
      description: "Example tool: returns the text it is given.",
      inputSchema: { text: z.string().describe("Text to echo back") },
      annotations: { readOnlyHint: true },
    },
    async ({ text }) => ({ content: [{ type: "text", text }] }),
  );

  return server;
}
