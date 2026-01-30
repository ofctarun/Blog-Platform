import '@/styles/globals.css';
import '@/styles/prism.css';
import { DefaultSeo } from 'next-seo';
import Layout from '@/components/Layout';

export default function App({ Component, pageProps }) {
  return (
    <>
      <DefaultSeo
        title="DevBlog - Next.js Blog Platform"
        description="A high-performance blog platform built with Next.js, MDX, and Tailwind CSS."
        openGraph={{
          type: 'website',
          locale: 'en_IE',
          url: 'https://www.example.com/', // Replace with actual URL
          siteName: 'DevBlog',
        }}
        twitter={{
          handle: '@handle',
          site: '@site',
          cardType: 'summary_large_image',
        }}
      />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
