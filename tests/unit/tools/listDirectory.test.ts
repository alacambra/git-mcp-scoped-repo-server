import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import { handleListDirectory } from '../../../src/tools/listDirectory.js';
import type { ServerConfig } from '../../../src/types/index.js';

describe('handleListDirectory', () => {
  const testDir = `/tmp/mcp-test-list-${Date.now()}`;
  const config: ServerConfig = { basePath: testDir };

  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('should list files and directories', async () => {
    await fs.writeFile(path.join(testDir, 'file.txt'), 'content');
    await fs.mkdir(path.join(testDir, 'subdir'));

    const result = await handleListDirectory({ path: '.' }, config);

    expect(result).toContain('[FILE] file.txt');
    expect(result).toContain('[DIR] subdir');
  });

  it('should list root with empty string', async () => {
    await fs.writeFile(path.join(testDir, 'root.txt'), 'content');

    const result = await handleListDirectory({ path: '' }, config);

    expect(result).toContain('[FILE] root.txt');
  });

  it('should list subdirectory contents', async () => {
    await fs.mkdir(path.join(testDir, 'subdir'));
    await fs.writeFile(path.join(testDir, 'subdir/nested.txt'), 'content');

    const result = await handleListDirectory({ path: 'subdir' }, config);

    expect(result).toContain('[FILE] nested.txt');
  });

  it('should return message for empty directory', async () => {
    const result = await handleListDirectory({ path: '.' }, config);

    expect(result).toBe('Directory is empty');
  });

  it('should reject path traversal attempts', async () => {
    await expect(
      handleListDirectory({ path: '../..' }, config)
    ).rejects.toThrow('Access denied');
  });
});
