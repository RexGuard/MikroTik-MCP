import { strict as assert } from "node:assert";
import { test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../src/server.js";

test("lists and calls the example tool", async () => {
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  await createServer().connect(serverSide);
  const client = new Client({ name: "test", version: "1.0.0" });
  await client.connect(clientSide);

  const { tools } = await client.listTools();
  assert.ok(tools.some((t) => t.name === "__NAME___echo"));

  const result = await client.callTool({ name: "__NAME___echo", arguments: { text: "hello" } });
  assert.deepEqual(result.content, [{ type: "text", text: "hello" }]);
  await client.close();
});
