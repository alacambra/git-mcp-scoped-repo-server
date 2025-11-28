import { execFile } from "child_process";
import { promisify } from "util";
import type { ServerConfig } from "../types/index.js";

const execFileAsync = promisify(execFile);

export interface GitAddArgs {
  path: string;
}

export async function handleGitAdd(args: GitAddArgs, config: ServerConfig): Promise<string> {
  const repoRoot = config.repoRoot ?? config.basePath;

  await execFileAsync("git", ["add", args.path], {
    cwd: repoRoot
  });

  return `Staged: ${args.path}`;
}
