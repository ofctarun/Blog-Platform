import fs from 'fs';
import path from 'path';
import RSS from 'rss';
import matter from 'gray-matter';

async function generateRssFeed() {
    const siteUrl = 'https://example.com';
    const postsDirectory = path.join(process.cwd(), 'posts');
    const fileNames = fs.readdirSync(postsDirectory);

    const feed = new RSS({
        title: 'DevBlog - Next.js Blog Platform',
        description: 'A high-performance blog platform built with Next.js.',
        site_url: siteUrl,
        feed_url: `${siteUrl}/rss.xml`,
        language: 'en',
        pubDate: new Date(),
        copyright: `All rights reserved ${new Date().getFullYear()}, DevBlog`,
    });

    fileNames.map((fileName) => {
        const slug = fileName.replace(/\.mdx$/, '');
        const fullPath = path.join(postsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data } = matter(fileContents);

        feed.item({
            title: data.title,
            description: data.excerpt,
            url: `${siteUrl}/posts/${slug}`,
            date: data.date,
            author: data.author,
        });
    });

    fs.writeFileSync('public/rss.xml', feed.xml({ indent: true }));
    console.log('✅ RSS Feed generated successfully');
}

generateRssFeed();
