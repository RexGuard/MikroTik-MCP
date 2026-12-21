#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer, VERSION } from "./server.js";

await createServer().connect(new StdioServerTransport());
// stdout carries the MCP protocol, so log to stderr.
console.error(`__NAME__-mcp ${VERSION} ready`);
