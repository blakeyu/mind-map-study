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
