import Head from 'next/head';
import { getSortedPostsData } from '@/lib/mdx';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  // Get latest 3 posts for homepage
  const recentPosts = allPostsData.slice(0, 3);
  return {
    props: {
      recentPosts,
    },
  };
}

export default function Home({ recentPosts }) {
  return (
    <>
      <Head>
        <title>DevBlog - Home</title>
      </Head>
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">
          Welcome to DevBlog
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Exploring the world of web development, one post at a time.
        </p>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Posts</h2>
          <Link href="/blog" className="text-blue-600 dark:text-blue-400 hover:underline">
            View All
          </Link>
        </div>
        <div data-testid="post-list">
          {recentPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
