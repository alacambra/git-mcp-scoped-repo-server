import { execFile } from "child_process";
import { promisify } from "util";
import type { ServerConfig } from "../types/index.js";

const execFileAsync = promisify(execFile);

export interface GitPushArgs {
  remote?: string;
  branch?: string;
}

export async function handleGitPush(args: GitPushArgs, config: ServerConfig): Promise<string> {
  const repoRoot = config.repoRoot ?? config.basePath;
  const remote = args.remote ?? "origin";
  const gitArgs = ["push", remote];

  if (args.branch) {
    gitArgs.push(args.branch);
  }

  const { stdout, stderr } = await execFileAsync("git", gitArgs, {
    cwd: repoRoot
  });

  return stdout || stderr || "Push completed";
}
