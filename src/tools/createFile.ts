import * as fs from "fs/promises";
import * as path from "path";
import { validatePath } from "../utils/pathValidation.js";
import type { ServerConfig } from "../types/index.js";

export interface CreateFileArgs {
  path: string;
  content: string;
}

export async function handleCreateFile(args: CreateFileArgs, config: ServerConfig): Promise<string> {
  const fullPath = validatePath(args.path, config.basePath);

  const parentDir = path.dirname(fullPath);
  await fs.mkdir(parentDir, { recursive: true });

  await fs.writeFile(fullPath, args.content, "utf-8");

  return `File created successfully at: ${args.path}`;
}
