import type { Tool } from "@modelcontextprotocol/sdk/types.js";

export const tools: Tool[] = [
  {
    name: "create_file",
    description: "Create a new file or overwrite an existing file within the scoped directory. Parent directories will be created automatically if they don't exist.",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Relative path within the scoped directory where the file should be created"
        },
        content: {
          type: "string",
          description: "Content to write to the file"
        }
      },
      required: ["path", "content"]
    }
  },
  {
    name: "read_file",
    description: "Read the contents of a file within the scoped directory",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Relative path to the file within the scoped directory"
        }
      },
      required: ["path"]
    }
  },
  {
    name: "list_directory",
    description: "List the contents of a directory within the scoped directory",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Relative path to the directory within the scoped directory. Use '.' or '' for the root of the scoped directory."
        }
      },
      required: ["path"]
    }
  },
  {
    name: "file_exists",
    description: "Check if a file or directory exists within the scoped directory",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Relative path to check within the scoped directory"
        }
      },
      required: ["path"]
    }
  },
  {
    name: "get_file_info",
    description: "Get metadata about a file or directory within the scoped directory",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Relative path to the file or directory within the scoped directory"
        }
      },
      required: ["path"]
    }
  },
  {
    name: "git_status",
    description: "Show the working tree status. Returns changed files in porcelain format.",
    inputSchema: {
      type: "object",
      properties: {},
      required: []
    }
  },
  {
    name: "git_add",
    description: "Stage a file for commit",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Path to the file to stage (relative to repo root). Use '.' to stage all changes."
        }
      },
      required: ["path"]
    }
  },
  {
    name: "git_commit",
    description: "Commit staged changes with a message",
    inputSchema: {
      type: "object",
      properties: {
        message: {
          type: "string",
          description: "Commit message"
        }
      },
      required: ["message"]
    }
  },
  {
    name: "git_pull",
    description: "Pull changes from remote repository",
    inputSchema: {
      type: "object",
      properties: {
        remote: {
          type: "string",
          description: "Remote name (default: origin)"
        },
        branch: {
          type: "string",
          description: "Branch name (default: current branch)"
        }
      },
      required: []
    }
  },
  {
    name: "git_push",
    description: "Push commits to remote repository",
    inputSchema: {
      type: "object",
      properties: {
        remote: {
          type: "string",
          description: "Remote name (default: origin)"
        },
        branch: {
          type: "string",
          description: "Branch name (default: current branch)"
        }
      },
      required: []
    }
  }
];
