import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs/promises';
import * as path from 'path';
import { handleFileExists } from '../../../src/tools/fileExists.js';
import type { ServerConfig } from '../../../src/types/index.js';

describe('handleFileExists', () => {
  const testDir = `/tmp/mcp-test-exists-${Date.now()}`;
  const config: ServerConfig = { basePath: testDir };

  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('should return true for existing file', async () => {
    await fs.writeFile(path.join(testDir, 'exists.txt'), 'content');

    const result = await handleFileExists({ path: 'exists.txt' }, config);

    expect(result).toBe('true');
  });

  it('should return true for existing directory', async () => {
    await fs.mkdir(path.join(testDir, 'subdir'));

    const result = await handleFileExists({ path: 'subdir' }, config);

    expect(result).toBe('true');
  });

  it('should return false for non-existent path', async () => {
    const result = await handleFileExists({ path: 'nonexistent.txt' }, config);

    expect(result).toBe('false');
  });

  it('should return false for path traversal attempts', async () => {
    const result = await handleFileExists({ path: '../outside' }, config);

    expect(result).toBe('false');
  });
});
