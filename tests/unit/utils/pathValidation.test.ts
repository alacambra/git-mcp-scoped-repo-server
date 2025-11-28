import { describe, it, expect } from 'vitest';
import { validatePath } from '../../../src/utils/pathValidation.js';

describe('validatePath', () => {
  const basePath = '/tmp/test-base';

  it('should allow paths within base directory', () => {
    const result = validatePath('subdir/file.txt', basePath);
    expect(result).toBe('/tmp/test-base/subdir/file.txt');
  });

  it('should allow the base directory itself', () => {
    const result = validatePath('.', basePath);
    expect(result).toBe('/tmp/test-base');
  });

  it('should allow empty path (resolves to base)', () => {
    const result = validatePath('', basePath);
    expect(result).toBe('/tmp/test-base');
  });

  it('should reject path traversal with ../', () => {
    expect(() => validatePath('../outside', basePath))
      .toThrow('Access denied');
  });

  it('should reject deep path traversal attempts', () => {
    expect(() => validatePath('../../../etc/passwd', basePath))
      .toThrow('Access denied');
  });

  it('should reject path traversal hidden in the middle', () => {
    expect(() => validatePath('subdir/../../outside', basePath))
      .toThrow('Access denied');
  });

  it('should allow paths with .. that stay within base', () => {
    const result = validatePath('subdir/../other/file.txt', basePath);
    expect(result).toBe('/tmp/test-base/other/file.txt');
  });

  it('should handle paths with multiple slashes', () => {
    const result = validatePath('subdir//file.txt', basePath);
    expect(result).toBe('/tmp/test-base/subdir/file.txt');
  });
});
