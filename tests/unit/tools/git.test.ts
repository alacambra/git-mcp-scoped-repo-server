import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { execFile } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs/promises';
import * as path from 'path';
import { handleGitStatus } from '../../../src/tools/gitStatus.js';
import { handleGitAdd } from '../../../src/tools/gitAdd.js';
import { handleGitCommit } from '../../../src/tools/gitCommit.js';
import type { ServerConfig } from '../../../src/types/index.js';

const execFileAsync = promisify(execFile);

describe('Git Tools', () => {
  const testDir = `/tmp/mcp-git-test-${Date.now()}`;
  const config: ServerConfig = { basePath: testDir };

  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });
    // Initialize a git repo
    await execFileAsync('git', ['init'], { cwd: testDir });
    await execFileAsync('git', ['config', 'user.email', 'test@test.com'], { cwd: testDir });
    await execFileAsync('git', ['config', 'user.name', 'Test User'], { cwd: testDir });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  describe('handleGitStatus', () => {
    it('should return clean status for empty repo', async () => {
      const result = await handleGitStatus(config);
      expect(result).toBe('Working directory clean - no changes');
    });

    it('should show untracked files', async () => {
      await fs.writeFile(path.join(testDir, 'new-file.txt'), 'content');

      const result = await handleGitStatus(config);
      expect(result).toContain('new-file.txt');
      expect(result).toContain('??'); // Untracked file marker
    });

    it('should show modified files', async () => {
      await fs.writeFile(path.join(testDir, 'file.txt'), 'initial');
      await execFileAsync('git', ['add', 'file.txt'], { cwd: testDir });
      await execFileAsync('git', ['commit', '-m', 'initial'], { cwd: testDir });
      await fs.writeFile(path.join(testDir, 'file.txt'), 'modified');

      const result = await handleGitStatus(config);
      expect(result).toContain('file.txt');
      expect(result).toContain(' M'); // Modified marker
    });
  });

  describe('handleGitAdd', () => {
    it('should stage a file', async () => {
      await fs.writeFile(path.join(testDir, 'new-file.txt'), 'content');

      const result = await handleGitAdd({ path: 'new-file.txt' }, config);
      expect(result).toContain('Staged');

      // Verify file is staged
      const { stdout } = await execFileAsync('git', ['status', '--porcelain'], { cwd: testDir });
      expect(stdout).toContain('A  new-file.txt');
    });

    it('should stage all files with .', async () => {
      await fs.writeFile(path.join(testDir, 'file1.txt'), 'content1');
      await fs.writeFile(path.join(testDir, 'file2.txt'), 'content2');

      await handleGitAdd({ path: '.' }, config);

      const { stdout } = await execFileAsync('git', ['status', '--porcelain'], { cwd: testDir });
      expect(stdout).toContain('A  file1.txt');
      expect(stdout).toContain('A  file2.txt');
    });
  });

  describe('handleGitCommit', () => {
    it('should commit staged changes', async () => {
      await fs.writeFile(path.join(testDir, 'file.txt'), 'content');
      await execFileAsync('git', ['add', 'file.txt'], { cwd: testDir });

      const result = await handleGitCommit({ message: 'Test commit' }, config);
      expect(result).toContain('Test commit');

      // Verify commit was created
      const { stdout } = await execFileAsync('git', ['log', '--oneline', '-1'], { cwd: testDir });
      expect(stdout).toContain('Test commit');
    });

    it('should fail with nothing to commit', async () => {
      await expect(
        handleGitCommit({ message: 'Empty commit' }, config)
      ).rejects.toThrow();
    });
  });
});
