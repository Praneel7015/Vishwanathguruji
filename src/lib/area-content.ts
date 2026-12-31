import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cache } from 'react';
import matter from 'gray-matter';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { toString } from 'mdast-util-to-string';

function readFaqs(content: string) {
  const faqs: { question: string; answer: string }[] = [];
  let inFaqSection = false;

  for (const block of fromMarkdown(content).children) {
    if (block.type === 'heading' && block.depth === 2) {
      inFaqSection = toString(block).startsWith('Frequently Asked Questions');
    } else if (inFaqSection && block.type === 'heading' && block.depth === 3) {
      faqs.push({ question: toString(block).replace(/^\d+\.\s+/, ''), answer: '' });
    } else if (inFaqSection && faqs.length > 0) {
      const faq = faqs[faqs.length - 1];
      faq.answer = [faq.answer, toString(block)].filter(Boolean).join('\n');
    }
  }

  return faqs;
}

export const getAreaContent = cache((slug: string) => {
  const file = join(process.cwd(), 'src/content/areas', `${slug}.md`);
  const { data, content } = matter(readFileSync(file, 'utf8'));
  return {
    title: data.title as string,
    description: data.description as string,
    content,
    faqs: readFaqs(content),
  };
});
