import * as fs from "fs/promises";
import { validatePath } from "../utils/pathValidation.js";
import type { ServerConfig } from "../types/index.js";

export interface ListDirectoryArgs {
  path: string;
}

export async function handleListDirectory(args: ListDirectoryArgs, config: ServerConfig): Promise<string> {
  const dirPath = args.path === "" || args.path === "."
    ? config.basePath
    : validatePath(args.path, config.basePath);

  const entries = await fs.readdir(dirPath, { withFileTypes: true });

  const result = entries.map(entry => {
    const type = entry.isDirectory() ? "[DIR]" : "[FILE]";
    return `${type} ${entry.name}`;
  });

  if (result.length === 0) {
    return "Directory is empty";
  }

  return result.join("\n");
}
