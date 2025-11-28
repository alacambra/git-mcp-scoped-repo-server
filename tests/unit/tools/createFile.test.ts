import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import { handleCreateFile } from '../../../src/tools/createFile.js';
import type { ServerConfig } from '../../../src/types/index.js';

describe('handleCreateFile', () => {
  const testDir = `/tmp/mcp-test-create-${Date.now()}`;
  const config: ServerConfig = { basePath: testDir };

  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('should create a file with content', async () => {
    const result = await handleCreateFile(
      { path: 'test.txt', content: 'Hello World' },
      config
    );

    expect(result).toContain('File created successfully');
    const content = await fs.readFile(path.join(testDir, 'test.txt'), 'utf-8');
    expect(content).toBe('Hello World');
  });

  it('should create parent directories automatically', async () => {
    await handleCreateFile(
      { path: 'nested/dir/file.txt', content: 'Nested content' },
      config
    );

    const content = await fs.readFile(
      path.join(testDir, 'nested/dir/file.txt'),
      'utf-8'
    );
    expect(content).toBe('Nested content');
  });

  it('should overwrite existing files', async () => {
    await fs.writeFile(path.join(testDir, 'existing.txt'), 'Old content');

    await handleCreateFile(
      { path: 'existing.txt', content: 'New content' },
      config
    );

    const content = await fs.readFile(path.join(testDir, 'existing.txt'), 'utf-8');
    expect(content).toBe('New content');
  });

  it('should reject path traversal attempts', async () => {
    await expect(
      handleCreateFile({ path: '../outside.txt', content: 'Bad' }, config)
    ).rejects.toThrow('Access denied');
  });
});
