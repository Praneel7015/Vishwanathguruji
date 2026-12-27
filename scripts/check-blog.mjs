import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const config = matter.engines.yaml.parse(fs.readFileSync('.pages.yml', 'utf8'));
const posts = config.content.find(item => item.name === 'posts');
const { output, extensions } = config.media;
const slugs = new Map();
const checkExport = process.argv.includes('--export');

function requireExport(file) {
  const stat = fs.statSync(path.join('out', file), { throwIfNoEntry: false });
  if (!stat?.isFile() || !stat.size) throw new Error(`Missing or empty export: ${file}`);
}

if (checkExport) {
  for (const file of ['index.html', 'blog/index.html', 'sitemap.xml']) requireExport(file);
}

for (const file of fs.readdirSync(posts.path).filter(name => name.endsWith('.md'))) {
  const fail = message => { throw new Error(`${file}: ${message}`); };
  const { data, content } = matter(fs.readFileSync(path.join(posts.path, file)));
  if (data.date instanceof Date) data.date = data.date.toISOString().slice(0, 10);
  for (const field of posts.fields) {
    const value = field.name === 'body' ? content : data[field.name];
    if (field.required && (typeof value !== 'string' || !value.trim())) {
      fail(`Missing or invalid ${field.name}`);
    }
  }
  // Older entries keep their explicit slugs. New entries use the stable filename.
  const slug = data.slug || path.basename(file, '.md');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail('Invalid blog URL ending');
  if (slugs.has(slug)) fail(`URL already used by ${slugs.get(slug)}`);
  slugs.set(slug, file);
  if (data.featured !== undefined && typeof data.featured !== 'boolean') {
    fail('Featured must be true or false');
  }
  const date = new Date(data.date);
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== data.date) {
    fail('Use a valid YYYY-MM-DD date');
  }
  const image = data.cover || data.image || '/images/blog1.jpg';
  const prefix = data.cover ? output : '/images';
  if (typeof image !== 'string' || !image.startsWith(prefix + '/') ||
      image.split('/').includes('..') || image.includes('\\') ||
      !extensions.includes(path.extname(image).slice(1).toLowerCase()) ||
      !fs.statSync(path.join('public', image), { throwIfNoEntry: false })?.isFile()) {
    fail(`Missing or invalid cover image: ${image}`);
  }
  if (checkExport) {
    requireExport(`blog/${slug}/index.html`);
    requireExport(image);
  }
}

if (!slugs.size) throw new Error('No blog posts found');
console.log(`Checked ${slugs.size} posts and cover images.`);
