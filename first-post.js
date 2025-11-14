import Head from 'next/head';
import Link from 'next/link';
import Layout from './nextjs-blog/components/layout';
import Script from 'next/script';


export default function FirstPost() {
  return (
    <Layout>
      <Head>
        <title>First Post</title>
      </Head>
      <Script 
        src="https://connect.facebook.net/en_US/sdk.js" 
        strategy="beforeInteractive"
        onLoad={() => {
          console.log('Script loaded and ready');
        }}
      />
      <h1>First Post</h1>
      <h2>
        <Link href="/">Back to home</Link>
      </h2>
    </Layout>
  );
}