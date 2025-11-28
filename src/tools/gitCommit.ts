import { execFile } from "child_process";
import { promisify } from "util";
import type { ServerConfig } from "../types/index.js";

const execFileAsync = promisify(execFile);

export interface GitCommitArgs {
  message: string;
}

export async function handleGitCommit(args: GitCommitArgs, config: ServerConfig): Promise<string> {
  const repoRoot = config.repoRoot ?? config.basePath;

  const { stdout } = await execFileAsync("git", ["commit", "-m", args.message], {
    cwd: repoRoot
  });

  return stdout;
}
