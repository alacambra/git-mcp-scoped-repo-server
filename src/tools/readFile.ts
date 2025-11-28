import * as fs from "fs/promises";
import { validatePath } from "../utils/pathValidation.js";
import type { ServerConfig } from "../types/index.js";

export interface ReadFileArgs {
  path: string;
}

export async function handleReadFile(args: ReadFileArgs, config: ServerConfig): Promise<string> {
  const fullPath = validatePath(args.path, config.basePath);

  const content = await fs.readFile(fullPath, "utf-8");
  return content;
}
