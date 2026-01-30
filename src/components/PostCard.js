import Link from 'next/link';
import { format, parseISO } from 'date-fns';

export default function PostCard({ post }) {
    return (
        <div className="mb-8 p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-shadow" data-testid={`post-card-${post.id}`}>
            <h2 className="text-2xl font-bold mb-2">
                <Link href={`/posts/${post.id}`} className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                    {post.title}
                </Link>
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                <time dateTime={post.date}>{format(parseISO(post.date), 'LLLL d, yyyy')}</time>
                <span className="mx-2">•</span>
                <span>{post.readingTime}</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{post.excerpt}</p>
            <Link href={`/posts/${post.id}`} className="text-blue-600 dark:text-blue-400 font-medium hover:underline" data-testid={`read-more-${post.id}`}>
                Read More →
            </Link>
        </div>
    );
}
