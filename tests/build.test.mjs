import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { runtimeFiles } from '../scripts/build.mjs';

const root = new URL('../', import.meta.url);

// The list is found by following imports, so a course file that nothing imports
// would silently stay unpublished. Every file in courses/ must be reachable.
test('every course file is published and every published file exists', () => {
  const published = new Set(runtimeFiles);
  for (const file of ['index.html', 'styles.css', 'app.js', 'courses/index.js', 'courses/regions.js']) assert.ok(published.has(file), file);
  const walk = dir => readdirSync(new URL(dir, root), { withFileTypes: true })
    .flatMap(entry => entry.isDirectory() ? walk(`${dir}${entry.name}/`) : [`${dir}${entry.name}`]);
  for (const file of walk('courses/').filter(file => file.endsWith('.js'))) assert.ok(published.has(file), `${file} is not imported by its course`);
  for (const file of runtimeFiles) assert.ok(existsSync(new URL(file, root)), file);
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
        : file.endsWith('.js') ? /from\s+['"](\.{1,2}\/[^'"]+)['"]/g : null;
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

// GitHub Pages serves the site from /<repository>/, so a URL starting with "/" would miss it.
test('every local URL is relative, so the site works in a subfolder', () => {
  for (const file of runtimeFiles) {
    const text = readFileSync(new URL(file, root), 'utf8');
    const pattern = file.endsWith('.html') ? /(?:href|src)="(\/[^"]*)"/g : file.endsWith('.js') ? /from\s+['"](\/[^'"]*)['"]/g : null;
    if (!pattern) continue;
    assert.deepEqual([...text.matchAll(pattern)].map(match => match[1]), [], file);
  }
});
