import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import * as fs from 'fs/promises';
import { createServer } from '../../src/server.js';
import type { ServerConfig } from '../../src/types/index.js';

describe('MCP Server E2E', () => {
  const testDir = `/tmp/mcp-e2e-${Date.now()}`;
  let client: Client;
  let cleanup: () => Promise<void>;

  beforeEach(async () => {
    await fs.mkdir(testDir, { recursive: true });

    const config: ServerConfig = { basePath: testDir };
    const server = createServer(config);

    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    client = new Client({ name: 'test-client', version: '1.0.0' }, {});

    await Promise.all([
      client.connect(clientTransport),
      server.connect(serverTransport)
    ]);

    cleanup = async () => {
      await client.close();
    };
  });

  afterEach(async () => {
    await cleanup();
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('should list all available tools', async () => {
    const result = await client.listTools();

    expect(result.tools).toHaveLength(10);
    const toolNames = result.tools.map(t => t.name);
    // File tools
    expect(toolNames).toContain('create_file');
    expect(toolNames).toContain('read_file');
    expect(toolNames).toContain('list_directory');
    expect(toolNames).toContain('file_exists');
    expect(toolNames).toContain('get_file_info');
    // Git tools
    expect(toolNames).toContain('git_status');
    expect(toolNames).toContain('git_add');
    expect(toolNames).toContain('git_commit');
    expect(toolNames).toContain('git_pull');
    expect(toolNames).toContain('git_push');
  });

  it('should create and read a file', async () => {
    const createResult = await client.callTool({
      name: 'create_file',
      arguments: { path: 'hello.txt', content: 'Hello from E2E test' }
    });

    expect(createResult.content[0]).toHaveProperty('text');
    expect((createResult.content[0] as { text: string }).text).toContain('File created successfully');

    const readResult = await client.callTool({
      name: 'read_file',
      arguments: { path: 'hello.txt' }
    });

    expect((readResult.content[0] as { text: string }).text).toBe('Hello from E2E test');
  });

  it('should list directory contents', async () => {
    await client.callTool({
      name: 'create_file',
      arguments: { path: 'file1.txt', content: 'Content 1' }
    });
    await client.callTool({
      name: 'create_file',
      arguments: { path: 'subdir/file2.txt', content: 'Content 2' }
    });

    const result = await client.callTool({
      name: 'list_directory',
      arguments: { path: '.' }
    });

    const text = (result.content[0] as { text: string }).text;
    expect(text).toContain('[FILE] file1.txt');
    expect(text).toContain('[DIR] subdir');
  });

  it('should check file existence', async () => {
    await client.callTool({
      name: 'create_file',
      arguments: { path: 'exists.txt', content: 'I exist' }
    });

    const existsResult = await client.callTool({
      name: 'file_exists',
      arguments: { path: 'exists.txt' }
    });
    expect((existsResult.content[0] as { text: string }).text).toBe('true');

    const notExistsResult = await client.callTool({
      name: 'file_exists',
      arguments: { path: 'not-exists.txt' }
    });
    expect((notExistsResult.content[0] as { text: string }).text).toBe('false');
  });

  it('should get file info', async () => {
    await client.callTool({
      name: 'create_file',
      arguments: { path: 'info-test.txt', content: 'Test content' }
    });

    const result = await client.callTool({
      name: 'get_file_info',
      arguments: { path: 'info-test.txt' }
    });

    const info = JSON.parse((result.content[0] as { text: string }).text);
    expect(info.path).toBe('info-test.txt');
    expect(info.type).toBe('file');
    expect(info.size).toBe(12);
  });

  it('should reject path traversal in create_file', async () => {
    const result = await client.callTool({
      name: 'create_file',
      arguments: { path: '../outside.txt', content: 'Bad content' }
    });

    expect(result.isError).toBe(true);
    expect((result.content[0] as { text: string }).text).toContain('Access denied');
  });
});
