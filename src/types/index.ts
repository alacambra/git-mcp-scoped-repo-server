import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";

export interface ServerConfig {
  basePath: string;
  repoRoot?: string;
}

export type ToolResponse = CallToolResult;
