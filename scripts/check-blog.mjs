import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const config = matter.engines.yaml.parse(fs.readFileSync('.pages.yml', 'utf8'));
const posts = config.content.find(item => item.name === 'posts');
const { input, output, extensions } = config.media;
const slugs = new Map();

for (const file of fs.readdirSync(posts.path).filter(name => name.endsWith('.md'))) {
  const fail = message => { throw new Error(`${file}: ${message}`); };
  const { data, content } = matter(fs.readFileSync(path.join(posts.path, file)));
  for (const field of posts.fields) {
    const value = field.name === 'body' ? content : data[field.name];
    if (field.required && (typeof value !== 'string' || !value.trim())) {
      fail(`Missing or invalid ${field.name}`);
    }
    if (field.pattern && !new RegExp(field.pattern.regex).test(value)) {
      fail(field.pattern.message);
    }
  }
  if (slugs.has(data.slug)) fail(`URL already used by ${slugs.get(data.slug)}`);
  slugs.set(data.slug, file);
  if (data.featured !== undefined && typeof data.featured !== 'boolean') {
    fail('Featured must be true or false');
  }
  const date = new Date(data.date);
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== data.date) {
    fail('Use a valid YYYY-MM-DD date');
  }
  const relative = data.image.slice(output.length + 1);
  if (!data.image.startsWith(output + '/') || relative.split('/').includes('..') ||
      !extensions.includes(path.extname(relative).slice(1).toLowerCase()) ||
      !fs.statSync(path.join(input, relative), { throwIfNoEntry: false })?.isFile()) {
    fail(`Missing or invalid cover image: ${data.image}`);
  }
}

if (!slugs.size) throw new Error('No blog posts found');
console.log(`Checked ${slugs.size} posts and cover images.`);
