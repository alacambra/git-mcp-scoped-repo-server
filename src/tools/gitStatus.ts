import { execFile } from "child_process";
import { promisify } from "util";
import type { ServerConfig } from "../types/index.js";

const execFileAsync = promisify(execFile);

export async function handleGitStatus(config: ServerConfig): Promise<string> {
  const repoRoot = config.repoRoot ?? config.basePath;

  const { stdout } = await execFileAsync("git", ["status", "--porcelain"], {
    cwd: repoRoot
  });

  if (!stdout.trim()) {
    return "Working directory clean - no changes";
  }

  return stdout;
}
