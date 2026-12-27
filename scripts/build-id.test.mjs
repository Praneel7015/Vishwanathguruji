import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { applicationBuildId } from './build-id.mjs';

test('content updates keep the app version while code and dependency changes rotate it', t => {
  const root = mkdtempSync(join(tmpdir(), 'site-build-id-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  function write(file, value) {
    const path = join(root, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, value);
  }

  for (const file of [
    'next.config.mjs', 'scripts/build-id.mjs', 'package.json', 'package-lock.json',
    'postcss.config.mjs', 'tailwind.config.ts', 'tsconfig.json', 'src/app/page.tsx',
  ]) write(file, 'original');

  const original = applicationBuildId(root);
  write('src/content/blogs/new.md', 'new post');
  write('public/blog-images/cover.jpg', 'cover');
  assert.equal(applicationBuildId(root), original);
  write('src/content/blogs/new.md', 'updated post');
  assert.equal(applicationBuildId(root), original);

  for (const file of ['src/app/page.tsx', 'package-lock.json', 'next.config.mjs']) {
    write(file, 'updated');
    assert.notEqual(applicationBuildId(root), original);
    write(file, 'original');
    assert.equal(applicationBuildId(root), original);
  }
  write('src/content/blogs/loader.ts', 'new code');
  assert.notEqual(applicationBuildId(root), original);
});
