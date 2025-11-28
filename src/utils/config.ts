import * as path from "path";
import * as fs from "fs/promises";
import type { ServerConfig } from "../types/index.js";

export function getConfig(): ServerConfig {
  const basePath = process.env.MCP_SCOPED_REPO_PATH;

  if (!basePath) {
    console.error("Error: MCP_SCOPED_REPO_PATH environment variable is required");
    process.exit(1);
  }

  return {
    basePath: path.resolve(basePath),
    repoRoot: process.env.MCP_SCOPED_REPO_ROOT
      ? path.resolve(process.env.MCP_SCOPED_REPO_ROOT)
      : undefined
  };
}

export async function ensureBaseDirectory(basePath: string): Promise<void> {
  try {
    await fs.access(basePath);
  } catch {
    await fs.mkdir(basePath, { recursive: true });
  }
}
