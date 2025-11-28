#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";
import { getConfig, ensureBaseDirectory } from "./utils/index.js";

async function main() {
  const config = getConfig();
  await ensureBaseDirectory(config.basePath);

  const server = createServer(config);
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error(`MCP Scoped Repo Server started`);
  console.error(`Base path: ${config.basePath}`);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
