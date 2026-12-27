import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Version the application independently of the posts it renders. Next still
// exports every route and FTP compares the actual bytes of every output file.
export function applicationBuildId(root = process.cwd()) {
  const inputs = [
    'next.config.mjs', 'scripts/build-id.mjs', 'package.json', 'package-lock.json',
    'postcss.config.mjs', 'tailwind.config.ts', 'tsconfig.json',
  ];
  function collect(dir) {
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      const file = dir + '/' + entry.name;
      if (entry.isDirectory()) collect(file);
      else if (!/^src\/content\/blogs\/[^/]+\.md$/.test(file)) inputs.push(file);
    }
  }
  collect('src');

  const hash = createHash('sha256');
  for (const file of inputs.sort()) {
    const data = readFileSync(join(root, file));
    hash.update(file).update('\0').update(String(data.length)).update('\0').update(data);
  }
  return hash.digest('hex').slice(0, 24);
}
