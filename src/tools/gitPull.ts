import { execFile } from "child_process";
import { promisify } from "util";
import type { ServerConfig } from "../types/index.js";

const execFileAsync = promisify(execFile);

export interface GitPullArgs {
  remote?: string;
  branch?: string;
}

export async function handleGitPull(args: GitPullArgs, config: ServerConfig): Promise<string> {
  const repoRoot = config.repoRoot ?? config.basePath;
  const remote = args.remote ?? "origin";
  const gitArgs = ["pull", remote];

  if (args.branch) {
    gitArgs.push(args.branch);
  }

  const { stdout, stderr } = await execFileAsync("git", gitArgs, {
    cwd: repoRoot
  });

  return stdout || stderr || "Pull completed";
}
