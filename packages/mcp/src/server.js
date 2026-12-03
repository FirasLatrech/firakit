import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { registerAvatarTools } from "./avatar-tools.js";
import { registerIconTools } from "./icon-tools.js";

/** The Firakit MCP server, ready to be connected to a transport. */
export function createServer() {
  const server = new McpServer({ name: "firakit", version: "0.2.0" });
  registerIconTools(server, z);
  registerAvatarTools(server, z);
  return server;
}
