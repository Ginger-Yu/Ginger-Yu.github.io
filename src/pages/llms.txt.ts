import type { APIRoute } from 'astro';
import { SITE, withBase } from '../site.config';
import { PROJECTS } from '../data/projects';
import { getPublishedPosts, formatDate } from '../utils/blog';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') || 'https://ginger-yu.github.io';
  const posts = await getPublishedPosts();

  const lines: string[] = [
    `# ${SITE.title}`,
    '',
    `> ${SITE.tagline}`,
    '',
    '## About',
    `- Author: ${SITE.author}`,
    `- Focus: Content Marketing, Brand Growth, SEO/SEM/GEO Experimentation, AI-Native Workflows, Quantitative Social Research`,
    `- Education: M.A. in Demography (Shanghai University, 2026); B.M. in Human Resource Management (Zhejiang University of Technology, 2020)`,
    `- Website: ${origin}${withBase('/')}`,
    `- Contact: ${SITE.email}`,
    '',
    '## Core Pages',
    `- Home: ${origin}${withBase('/')}`,
    `- Blog: ${origin}${withBase('/blog/')}`,
    `- Portfolio (Interactive Cases): ${origin}${withBase('/projects/')}`,
    `- About & Timeline: ${origin}${withBase('/about/')}`,
    `- RSS Feed: ${origin}${withBase('/rss.xml')}`,
    '',
    '## Selected Portfolio Highlights (Desensitized)',
    ...PROJECTS.map(
      (p) =>
        `- [**${p.title}**](${origin}${withBase(`/projects/${p.id}/`)}) (${p.category} · ${p.highlightBadge}): ${p.summary}`
    ),
    '',
    '## Published Articles',
    ...posts.flatMap((post) => {
      const url = `${origin}${withBase(`/blog/${post.id}/`)}`;
      const entry = [
        `### [${post.data.title}](${url})`,
        `- Date: ${formatDate(post.data.pubDate)} | Tags: ${post.data.tags.join(', ')}`,
        `- Summary: ${post.data.description}`,
      ];
      if (post.data.takeaways.length > 0) {
        entry.push(`- Key Takeaways: ${post.data.takeaways.join('；')}`);
      }
      entry.push('');
      return entry;
    }),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
