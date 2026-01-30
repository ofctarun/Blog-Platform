import Head from 'next/head';
import { getSortedPostsData } from '@/lib/mdx';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

const POSTS_PER_PAGE = 10;

export async function getStaticPaths() {
    const allPostsData = getSortedPostsData();
    const totalPosts = allPostsData.length;
    const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

    const paths = [];
    for (let i = 1; i <= totalPages; i++) {
        paths.push({ params: { page: i.toString() } });
    }

    return {
        paths,
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    const allPostsData = getSortedPostsData();
    const currentPage = parseInt(params.page);
    const totalPosts = allPostsData.length;
    const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    const posts = allPostsData.slice(startIndex, endIndex);

    return {
        props: {
            posts,
            currentPage,
            totalPages,
        },
    };
}

export default function BlogPage({ posts, currentPage, totalPages }) {
    return (
        <>
            <Head>
                <title>DevBlog - Page {currentPage}</title>
            </Head>
            <section>
                <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">All Blog Posts (Page {currentPage})</h1>
                <div data-testid="post-list">
                    {posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>

                {totalPages > 1 && (
                    <div className="flex justify-center mt-8 space-x-4" data-testid="pagination">
                        {currentPage > 1 ? (
                            <Link href={currentPage === 2 ? '/blog' : `/blog/page/${currentPage - 1}`} className="px-4 py-2 border rounded bg-white dark:bg-zinc-900 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-zinc-800" data-testid="pagination-prev">
                                Previous
                            </Link>
                        ) : (
                            <span className="px-4 py-2 border rounded opacity-50 cursor-not-allowed text-gray-500 border-gray-300 dark:border-gray-700">Previous</span>
                        )}

                        <span className="px-4 py-2 text-gray-700 dark:text-gray-300">
                            Page {currentPage} of {totalPages}
                        </span>

                        {currentPage < totalPages ? (
                            <Link href={`/blog/page/${currentPage + 1}`} className="px-4 py-2 border rounded bg-blue-600 text-white hover:bg-blue-700 border-transparent" data-testid="pagination-next">
                                Next
                            </Link>
                        ) : (
                            <span className="px-4 py-2 border rounded opacity-50 cursor-not-allowed text-gray-500 border-gray-300 dark:border-gray-700">Next</span>
                        )}
                    </div>
                )}
            </section>
        </>
    );
}
