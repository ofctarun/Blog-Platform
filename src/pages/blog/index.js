import Head from 'next/head';
import { getSortedPostsData } from '@/lib/mdx';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

const POSTS_PER_PAGE = 10;

export async function getStaticProps() {
    const allPostsData = getSortedPostsData();
    // Pass all posts to the page, or handle pagination here if we want strictly static paths for pages
    // For /blog, we show the first 10.
    const posts = allPostsData.slice(0, POSTS_PER_PAGE);
    const totalPosts = allPostsData.length;
    const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

    return {
        props: {
            posts,
            currentPage: 1,
            totalPages,
        },
    };
}

export default function BlogIndex({ posts, currentPage, totalPages }) {
    return (
        <>
            <Head>
                <title>DevBlog - All Posts</title>
            </Head>
            <section>
                <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">All Blog Posts</h1>
                <div data-testid="post-list">
                    {posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>

                {totalPages > 1 && (
                    <div className="flex justify-center mt-8 space-x-4" data-testid="pagination">
                        {/* Previous - Disabled on first page */}
                        <button disabled className="px-4 py-2 border rounded opacity-50 cursor-not-allowed text-gray-500 border-gray-300 dark:border-gray-700">
                            Previous
                        </button>
                        <span className="px-4 py-2 text-gray-700 dark:text-gray-300">
                            Page {currentPage} of {totalPages}
                        </span>
                        {/* Next */}
                        <Link href="/blog/page/2" className="px-4 py-2 border rounded bg-blue-600 text-white hover:bg-blue-700 border-transparent" data-testid="pagination-next">
                            Next
                        </Link>
                    </div>
                )}
            </section>
        </>
    );
}
