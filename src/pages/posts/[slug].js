import Head from 'next/head';
import { getAllPostIds, getPostData } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import rehypePrism from 'rehype-prism-plus';
import { NextSeo } from 'next-seo';
import Image from 'next/image';

const components = {
    img: (props) => (
        <div className="my-8">
            <Image
                {...props}
                width={800}
                height={500}
                alt={props.alt || 'Blog Image'}
                className="rounded-lg shadow-md"
                data-testid="optimized-image"
            />
        </div>
    ),
    h2: (props) => <h2 className="text-3xl font-bold mt-12 mb-4 text-gray-900 dark:text-white" {...props} />,
    h3: (props) => <h3 className="text-2xl font-bold mt-8 mb-3 text-gray-900 dark:text-white" {...props} />,
    p: (props) => <p className="leading-relaxed mb-6 text-gray-700 dark:text-gray-300 text-lg" {...props} />,
    ul: (props) => <ul className="list-disc list-inside mb-6 text-gray-700 dark:text-gray-300" {...props} />,
    ol: (props) => <ol className="list-decimal list-inside mb-6 text-gray-700 dark:text-gray-300" {...props} />,
    code: (props) => <code className="bg-gray-100 dark:bg-gray-800 rounded px-1 py-0.5 font-mono text-sm text-pink-500" {...props} />,
    pre: (props) => (
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto mb-8 text-sm" data-testid="code-block" {...props} />
    ),
};

export async function getStaticPaths() {
    const paths = getAllPostIds();
    return {
        paths,
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    const postData = await getPostData(params.slug);
    const mdxSource = await serialize(postData.content, {
        mdxOptions: {
            rehypePlugins: [rehypePrism],
        },
    });

    return {
        props: {
            postData,
            mdxSource,
        },
    };
}

export default function Post({ postData, mdxSource }) {
    return (
        <>
            <NextSeo
                title={`${postData.title} - DevBlog`}
                description={postData.excerpt}
                openGraph={{
                    title: postData.title,
                    description: postData.excerpt,
                    type: 'article',
                    article: {
                        publishedTime: postData.date,
                        authors: [postData.author],
                        tags: postData.tags,
                    },
                }}
            />

            <article className="max-w-3xl mx-auto" data-testid="blog-post">
                <header className="mb-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white leading-tight" data-testid="post-title">
                        {postData.title}
                    </h1>
                    <div className="flex justify-center items-center text-gray-500 dark:text-gray-400 space-x-4">
                        <time dateTime={postData.date}>{postData.date}</time>
                        <span>•</span>
                        <span data-testid="reading-time">{postData.readingTime}</span>
                        <span>•</span>
                        <span>{postData.author}</span>
                    </div>
                </header>

                <div className="prose prose-lg dark:prose-invert max-w-none" data-testid="post-content">
                    <MDXRemote {...mdxSource} components={components} />
                </div>
            </article>
        </>
    );
}
