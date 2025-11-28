import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import { handleGetFileInfo } from '../../../src/tools/getFileInfo.js';
import type { ServerConfig } from '../../../src/types/index.js';

describe('handleGetFileInfo', () => {
  const testDir = `/tmp/mcp-test-info-${Date.now()}`;
  const config: ServerConfig = { basePath: testDir };

  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('should return file info for a file', async () => {
    await fs.writeFile(path.join(testDir, 'test.txt'), 'Hello World');

    const result = await handleGetFileInfo({ path: 'test.txt' }, config);
    const info = JSON.parse(result);

    expect(info.path).toBe('test.txt');
    expect(info.type).toBe('file');
    expect(info.size).toBe(11);
    expect(info.created).toBeDefined();
    expect(info.modified).toBeDefined();
    expect(info.accessed).toBeDefined();
  });

  it('should return directory info', async () => {
    await fs.mkdir(path.join(testDir, 'subdir'));

    const result = await handleGetFileInfo({ path: 'subdir' }, config);
    const info = JSON.parse(result);

    expect(info.path).toBe('subdir');
    expect(info.type).toBe('directory');
  });

  it('should throw for non-existent path', async () => {
    await expect(
      handleGetFileInfo({ path: 'nonexistent.txt' }, config)
    ).rejects.toThrow();
  });

  it('should reject path traversal attempts', async () => {
    await expect(
      handleGetFileInfo({ path: '../outside' }, config)
    ).rejects.toThrow('Access denied');
  });
});
