import * as fs from "fs/promises";
import { validatePath } from "../utils/pathValidation.js";
import type { ServerConfig } from "../types/index.js";

export interface GetFileInfoArgs {
  path: string;
}

export async function handleGetFileInfo(args: GetFileInfoArgs, config: ServerConfig): Promise<string> {
  const fullPath = validatePath(args.path, config.basePath);

  const stats = await fs.stat(fullPath);

  return JSON.stringify({
    path: args.path,
    type: stats.isDirectory() ? "directory" : "file",
    size: stats.size,
    created: stats.birthtime.toISOString(),
    modified: stats.mtime.toISOString(),
    accessed: stats.atime.toISOString()
  }, null, 2);
}
