import { tools } from "./definitions.js";
import { handleCreateFile, type CreateFileArgs } from "./createFile.js";
import { handleReadFile, type ReadFileArgs } from "./readFile.js";
import { handleListDirectory, type ListDirectoryArgs } from "./listDirectory.js";
import { handleFileExists, type FileExistsArgs } from "./fileExists.js";
import { handleGetFileInfo, type GetFileInfoArgs } from "./getFileInfo.js";
import { handleGitStatus } from "./gitStatus.js";
import { handleGitAdd, type GitAddArgs } from "./gitAdd.js";
import { handleGitCommit, type GitCommitArgs } from "./gitCommit.js";
import { handleGitPull, type GitPullArgs } from "./gitPull.js";
import { handleGitPush, type GitPushArgs } from "./gitPush.js";
import type { ServerConfig, ToolResponse } from "../types/index.js";

export { tools };

export async function handleToolCall(
  name: string,
  args: unknown,
  config: ServerConfig
): Promise<ToolResponse> {
  try {
    let result: string;

    switch (name) {
      case "create_file":
        result = await handleCreateFile(args as CreateFileArgs, config);
        break;
      case "read_file":
        result = await handleReadFile(args as ReadFileArgs, config);
        break;
      case "list_directory":
        result = await handleListDirectory(args as ListDirectoryArgs, config);
        break;
      case "file_exists":
        result = await handleFileExists(args as FileExistsArgs, config);
        break;
      case "get_file_info":
        result = await handleGetFileInfo(args as GetFileInfoArgs, config);
        break;
      case "git_status":
        result = await handleGitStatus(config);
        break;
      case "git_add":
        result = await handleGitAdd(args as GitAddArgs, config);
        break;
      case "git_commit":
        result = await handleGitCommit(args as GitCommitArgs, config);
        break;
      case "git_pull":
        result = await handleGitPull(args as GitPullArgs, config);
        break;
      case "git_push":
        result = await handleGitPush(args as GitPushArgs, config);
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [{ type: "text" as const, text: result }]
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [{ type: "text" as const, text: `Error: ${errorMessage}` }],
      isError: true
    };
  }
}
