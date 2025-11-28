import * as fs from "fs/promises";
import { validatePath } from "../utils/pathValidation.js";
import type { ServerConfig } from "../types/index.js";

export interface FileExistsArgs {
  path: string;
}

export async function handleFileExists(args: FileExistsArgs, config: ServerConfig): Promise<string> {
  try {
    const fullPath = validatePath(args.path, config.basePath);
    await fs.access(fullPath);
    return "true";
  } catch {
    return "false";
  }
}
