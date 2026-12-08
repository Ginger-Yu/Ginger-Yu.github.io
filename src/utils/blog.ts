import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    if (a.data.featured !== b.data.featured) {
      return a.data.featured ? -1 : 1;
    }
    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

export function getAllTagsWithCount(posts: BlogPost[]): Array<{ tag: string; count: number }> {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      map.set(tag, (map.get(tag) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'));
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function estimateReadingTime(body: string | undefined): { words: number; minutes: number } {
  if (!body) return { words: 0, minutes: 1 };
  const clean = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*`_\-\[\]()]/g, ' ')
    .trim();
  const cjkCount = (clean.match(/[\u4e00-\u9fff]/g) || []).length;
  const enWords = (clean.replace(/[\u4e00-\u9fff]/g, ' ').match(/[a-zA-Z0-9]+/g) || []).length;
  const words = cjkCount + enWords;
  const minutes = Math.max(1, Math.ceil(words / 360));
  return { words, minutes };
}
