import * as path from "path";

/**
 * Validates that a given path is within the allowed base path.
 * Prevents path traversal attacks.
 */
export function validatePath(requestedPath: string, basePath: string): string {
  const fullPath = path.resolve(basePath, requestedPath);
  const normalizedBase = path.normalize(basePath);
  const normalizedFull = path.normalize(fullPath);

  if (!normalizedFull.startsWith(normalizedBase + path.sep) && normalizedFull !== normalizedBase) {
    throw new Error(`Access denied: Path '${requestedPath}' is outside the allowed directory`);
  }

  return fullPath;
}
