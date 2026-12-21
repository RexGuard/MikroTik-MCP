#!/usr/bin/env node
// Creates servers/<name> from templates/server and registers its command at the repository root.
// Usage: npm run new-server -- <name> ["Display Name"]
//   e.g. npm run new-server -- unifi "UniFi Network"
import { cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [name, title = name] = process.argv.slice(2);

if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) {
  console.error('Usage: npm run new-server -- <name> ["Display Name"]   (name: lowercase letters, digits and dashes)');
  process.exit(1);
}
const dest = join(root, "servers", name);
if (existsSync(dest)) {
  console.error(`servers/${name} already exists`);
  process.exit(1);
}

cpSync(join(root, "templates", "server"), dest, { recursive: true });

// Tool names use underscores (e.g. my_router_status); package and command names use dashes.
const toolPrefix = name.replace(/-/g, "_");
const fill = (dir) => {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) fill(p);
    else
      writeFileSync(
        p,
        readFileSync(p, "utf8")
          .replaceAll("__NAME___", `${toolPrefix}_`)
          .replaceAll("__NAME__", name)
          .replaceAll("__TITLE__", title),
      );
  }
};
fill(dest);

// Expose the server's command from the root package, so
// `npx -y -p github:<owner>/<repo> <name>-mcp` runs it straight from GitHub.
const pkgPath = join(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.bin = { ...pkg.bin, [`${name}-mcp`]: `servers/${name}/dist/src/index.js` };
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");

console.log(`Created servers/${name}. Next:
  npm install                              # link the new workspace
  npm test --workspace servers/${name}     # build and run its example test
Then replace the example tool in servers/${name}/src/server.ts and add a row to the table in README.md.
If the server needs a runtime dependency other than the MCP SDK and zod, add it to the root package.json too,
so installs straight from GitHub get it.`);
