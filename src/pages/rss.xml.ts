import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE, withBase } from '../site.config';
import { getPublishedPosts } from '../utils/blog';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site || 'https://ginger-yu.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      categories: post.data.tags,
      link: withBase(`/blog/${post.id}/`),
    })),
    customData: '<language>zh-cn</language>',
  });
};
