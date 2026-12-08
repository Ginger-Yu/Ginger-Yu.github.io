export interface NavItem {
  label: string;
  href: string;
}

export interface SocialItem {
  id: 'email' | 'github' | 'wechat' | 'xiaohongshu' | 'douyin';
  label: string;
  href?: string;
  handle: string;
  copyText?: string;
}

export const SITE = {
  title: 'Ginger Yu',
  shortTitle: 'Ginger Yu',
  author: 'Ginger Yu',
  authorEn: 'Ginger Yu',
  role: '内容增长与品牌营销实践者',
  tagline: '内容增长与品牌营销实践者，探索数据、内容、SEO/GEO 与 AI 工作流。',
  description:
    'Ginger Yu 的个人网站与数字花园。聚焦内容增长、品牌营销、SEO/GEO 搜索实验、AI 工作流以及社会科学数据观察。',
  location: '上海 · Shanghai',
  status: 'SEO / GEO 实验进行中',
  email: 'yujingjie0120@126.com',
  lang: 'zh-CN',
  defaultOgImage: '/images/og-default.png',
  socials: [
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:yujingjie0120@126.com',
      handle: 'yujingjie0120@126.com',
      copyText: 'yujingjie0120@126.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Ginger-Yu',
      handle: 'github.com/Ginger-Yu',
      copyText: 'https://github.com/Ginger-Yu',
    },
    {
      id: 'wechat',
      label: '公众号',
      handle: '公众号 ID 待补充',
      copyText: '公众号 ID 待补充',
    },
    {
      id: 'xiaohongshu',
      label: '小红书',
      handle: '小红书号 待补充',
      copyText: '小红书号 待补充',
    },
    {
      id: 'douyin',
      label: '抖音',
      handle: '抖音号 待补充',
      copyText: '抖音号 待补充',
    },
  ] as SocialItem[],
  nav: [
    { label: '首页', href: '/' },
    { label: '博客', href: '/blog/' },
    { label: '作品集', href: '/projects/' },
    { label: '关于我', href: '/about/' },
  ] as NavItem[],
} as const;

export function getSameAsUrls(): string[] {
  return SITE.socials
    .map((item) => item.href)
    .filter((href): href is string => Boolean(href && /^https?:\/\//i.test(href)));
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (!path || path === '/') return normalizedBase;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}
