import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * GitHub Pages 部署说明：
 * 1. 若部署到个人主页仓库 <username>.github.io：
 *    保持 base: '/'，将 site 改为 'https://<username>.github.io'（或自定义域名）。
 * 2. 若部署到子路径项目仓库 <username>.github.io/<repo-name>：
 *    将 base 改为 '/<repo-name>'，同时更新 site。
 * 也可通过环境变量 SITE_URL / BASE_PATH 注入（.github/workflows/deploy.yml 已预设）。
 */
const site = process.env.SITE_URL || 'https://ginger-yu.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/projects/'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
