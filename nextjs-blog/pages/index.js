import Layout from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import Image from 'next/image';
import Head from 'next/head';
import { siteTitle } from '../components/layout';
import Link from 'next/link';
import Date from '../components/date';



const name = 'Juwara Solutions';
export async function getStaticProps() {
  const { getSortedPostsData } = await import('../lib/posts');
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
     <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <Image src="/images/solutionJ.png" alt={name} height={144} width={144}  className={utilStyles.borderCircle }/>
        <h1 className={utilStyles.headingXl}>{name}</h1>
        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>Blog</h2>
          <ul className={utilStyles.list}>
            {allPostsData.map(({ id, date, title }) => (
              <li className={utilStyles.listItem} key={id}>
                <Link href={`/blog/${id}`}>{title}</Link>
                <br />
                <small className={utilStyles.lightText}>
                  <Date dateString={date} />
                </small>
              </li>
            ))}
          </ul>
        </section>
     </section>
    </Layout>
  );
}
 