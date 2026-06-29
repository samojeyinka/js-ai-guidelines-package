'use strict';

const fs   = require('fs');
const path = require('path');
const os   = require('os');

jest.mock('picocolors', () => {
  const id = (s) => s;
  return { bgCyan: id, black: id, green: id, yellow: id, gray: id, cyan: id };
});

const { install, copyDir, publishFile, ensureDir, getTypesFromFlags } = require('../src/commands/install');

let tmpDir;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-guidelines-test-'));
  jest.spyOn(process, 'cwd').mockReturnValue(tmpDir);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
  jest.restoreAllMocks();
});

// ── Unit: getTypesFromFlags ───────────────────────────────────────────────────

describe('getTypesFromFlags', () => {
  it('returns empty array when no flags set', () => {
    expect(getTypesFromFlags({})).toEqual([]);
  });

  it('returns only flags that are true', () => {
    expect(getTypesFromFlags({ react: true, nextjs: false })).toEqual(['react']);
  });

  it('returns all three types when all flags set', () => {
    expect(getTypesFromFlags({ react: true, nextjs: true, node: true })).toEqual(['react', 'nextjs', 'node']);
  });
});

// ── Unit: ensureDir ───────────────────────────────────────────────────────────

describe('ensureDir', () => {
  it('creates the directory if it does not exist', () => {
    const dir = path.join(tmpDir, 'new-dir');
    ensureDir(dir);
    expect(fs.existsSync(dir)).toBe(true);
  });

  it('does nothing if the directory already exists', () => {
    ensureDir(tmpDir);
    expect(fs.existsSync(tmpDir)).toBe(true);
  });
});

// ── Unit: publishFile ─────────────────────────────────────────────────────────

describe('publishFile', () => {
  let src, target;

  beforeEach(() => {
    src    = path.join(tmpDir, 'source.md');
    target = path.join(tmpDir, 'target.md');
    fs.writeFileSync(src, '# Test guideline');
  });

  it('copies the file and returns true', () => {
    expect(publishFile(src, target, false)).toBe(true);
    expect(fs.readFileSync(target, 'utf8')).toBe('# Test guideline');
  });

  it('skips and returns false when target exists and force is false', () => {
    fs.writeFileSync(target, '# Modified');
    expect(publishFile(src, target, false)).toBe(false);
    expect(fs.readFileSync(target, 'utf8')).toBe('# Modified');
  });

  it('overwrites when target exists and force is true', () => {
    fs.writeFileSync(target, '# Modified');
    expect(publishFile(src, target, true)).toBe(true);
    expect(fs.readFileSync(target, 'utf8')).toBe('# Test guideline');
  });
});

// ── Integration: install command ──────────────────────────────────────────────

describe('install command', () => {
  it('creates the .ai directory', async () => {
    await install({});
    expect(fs.existsSync(path.join(tmpDir, '.ai'))).toBe(true);
  });

  it('installs core guideline files', async () => {
    await install({});
    for (const file of ['architecture.md', 'coding-standards.md', 'security.md', 'testing.md']) {
      expect(fs.existsSync(path.join(tmpDir, '.ai', file))).toBe(true);
    }
  });

  it('does not create scenarios directory without flags', async () => {
    await install({});
    expect(fs.existsSync(path.join(tmpDir, '.ai', 'scenarios'))).toBe(false);
  });

  it('installs react guidelines with --react flag', async () => {
    await install({ react: true });
    expect(fs.existsSync(path.join(tmpDir, '.ai', 'scenarios', 'react.md'))).toBe(true);
  });

  it('installs nextjs guidelines with --nextjs flag', async () => {
    await install({ nextjs: true });
    expect(fs.existsSync(path.join(tmpDir, '.ai', 'scenarios', 'nextjs.md'))).toBe(true);
  });

  it('installs node guidelines with --node flag', async () => {
    await install({ node: true });
    expect(fs.existsSync(path.join(tmpDir, '.ai', 'scenarios', 'node.md'))).toBe(true);
  });

  it('installs multiple project types at once', async () => {
    await install({ react: true, node: true });
    expect(fs.existsSync(path.join(tmpDir, '.ai', 'scenarios', 'react.md'))).toBe(true);
    expect(fs.existsSync(path.join(tmpDir, '.ai', 'scenarios', 'node.md'))).toBe(true);
  });

  it('skips existing files without --force', async () => {
    const aiDir = path.join(tmpDir, '.ai');
    fs.mkdirSync(aiDir);
    fs.writeFileSync(path.join(aiDir, 'architecture.md'), '# Modified');
    await install({});
    expect(fs.readFileSync(path.join(aiDir, 'architecture.md'), 'utf8')).toBe('# Modified');
  });

  it('overwrites existing files with --force', async () => {
    await install({});
    const target   = path.join(tmpDir, '.ai', 'architecture.md');
    const original = fs.readFileSync(target, 'utf8');
    fs.writeFileSync(target, '# Modified');
    await install({ force: true });
    expect(fs.readFileSync(target, 'utf8')).toBe(original);
  });

  it('core guideline files are not empty', async () => {
    await install({});
    const files = fs.readdirSync(path.join(tmpDir, '.ai'));
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      expect(fs.readFileSync(path.join(tmpDir, '.ai', file), 'utf8').trim().length).toBeGreaterThan(0);
    }
  });
});
