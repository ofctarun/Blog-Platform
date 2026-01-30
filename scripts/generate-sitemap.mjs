import fs from 'fs';
import path from 'path';
// import { globby } from 'globby';

async function generateSitemap() {
  const postsDirectory = path.join(process.cwd(), 'posts');
  // Since we don't have globby installed, I'll use fs.readdirSync
  // But wait, globby is not in package.json. I should use fs.

  const fileNames = fs.readdirSync(postsDirectory);
  const posts = fileNames.map((name) => {
    const id = name.replace(/\.mdx$/, '');
    return `/posts/${id}`;
  });

  const pages = [
    '/',
    '/blog',
    ...posts
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${pages
      .map((page) => {
        return `
            <url>
              <loc>${`https://example.com${page}`}</loc>
              <lastmod>${new Date().toISOString()}</lastmod>
              <changefreq>weekly</changefreq>
              <priority>0.7</priority>
            </url>
          `;
      })
      .join('')}
    </urlset>
  `;

  fs.writeFileSync('public/sitemap.xml', sitemap);
  console.log('✅ Sitemap generated successfully');
}

generateSitemap();
