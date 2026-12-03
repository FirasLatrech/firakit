#!/usr/bin/env node
// Speaks MCP over stdio. Only protocol messages may go to stdout; anything else goes to stderr.
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";

try {
  await createServer().connect(new StdioServerTransport());
} catch (error) {
  console.error("firakit-mcp could not start:", error);
  process.exit(1);
}
