import Layout from '../../components/layout';
import Head from 'next/head';
import Date from '../../components/date';
import utilStyles from '../../styles/utils.module.css';
import Image from 'next/image';
export default function Post({ postData }) {
  return (
    <Layout>
    <Head>
        <title>{postData.name || postData.title}</title>
      </Head>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <Image src="/images/solutionJ.png" height={144} width={144} className={utilStyles.borderCircle} />
        <h1 className={utilStyles.heading2Xl}>{postData.name}</h1>
        <h2 className={utilStyles.subtitle}>{postData.title}</h2>
        <p className={utilStyles.headingMd}>{postData.description}</p>
        <div className={utilStyles.lightText}>
          <Date dateString={postData.date} />
        </div>
        <div className={utilStyles.postContent} dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </section>
    </Layout>
  );
}

export async function getStaticPaths() {
  const { getAllPostIds } = await import('../../lib/posts');
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const { getPostData } = await import('../../lib/posts');
  const postData = await getPostData(params.id);
  return {
    props: {
      postData,
    },
  }
}