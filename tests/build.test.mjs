import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runtimeFiles } from '../scripts/build.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

// Follow index.html's stylesheet and script, then every relative ES import.
function referencedFiles() {
  const found = new Set();
  const queue = ['index.html'];
  while (queue.length) {
    const file = queue.pop();
    if (found.has(file)) continue;
    found.add(file);
    const text = read(file);
    const pattern = file.endsWith('.html')
      ? /(?:href|src)="(?!https?:|#)([^"]+)"/g
      : /from\s+['"]\.\/([^'"]+)['"]/g;
    for (const [, ref] of text.matchAll(pattern)) queue.push(ref);
  }
  return found;
}

test('the published file list matches the files the app loads', () => {
  assert.deepEqual([...referencedFiles()].sort(), [...runtimeFiles].sort());
});

test('the build stamps every local URL with the same content version', async () => {
  const { mkdtempSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { build } = await import('../scripts/build.mjs');
  const out = mkdtempSync(join(tmpdir(), 'build-test-'));
  try {
    const { v } = build(out);
    assert.match(v, /^[0-9a-f]{10}$/);
    let refs = 0;
    for (const file of runtimeFiles) {
      const text = readFileSync(join(out, file), 'utf8');
      const pattern = file.endsWith('.html') ? /(?:href|src)="(?!https?:|#)([^"]+)"/g
        : file.endsWith('.js') ? /from\s+['"](\.\/[^'"]+)['"]/g : null;
      if (!pattern) continue;
      for (const [, ref] of text.matchAll(pattern)) {
        refs++;
        assert.ok(ref.endsWith(`?v=${v}`), `${file}: ${ref}`);
      }
    }
    assert.ok(refs >= 22, `found ${refs} references`);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});
