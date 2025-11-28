import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import { handleReadFile } from '../../../src/tools/readFile.js';
import type { ServerConfig } from '../../../src/types/index.js';

describe('handleReadFile', () => {
  const testDir = `/tmp/mcp-test-read-${Date.now()}`;
  const config: ServerConfig = { basePath: testDir };

  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('should read file contents', async () => {
    await fs.writeFile(path.join(testDir, 'test.txt'), 'File content here');

    const result = await handleReadFile({ path: 'test.txt' }, config);

    expect(result).toBe('File content here');
  });

  it('should read files in subdirectories', async () => {
    await fs.mkdir(path.join(testDir, 'subdir'), { recursive: true });
    await fs.writeFile(path.join(testDir, 'subdir/nested.txt'), 'Nested content');

    const result = await handleReadFile({ path: 'subdir/nested.txt' }, config);

    expect(result).toBe('Nested content');
  });

  it('should throw for non-existent files', async () => {
    await expect(
      handleReadFile({ path: 'nonexistent.txt' }, config)
    ).rejects.toThrow();
  });

  it('should reject path traversal attempts', async () => {
    await expect(
      handleReadFile({ path: '../../../etc/passwd' }, config)
    ).rejects.toThrow('Access denied');
  });
});
