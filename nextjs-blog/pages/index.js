import Layout from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import Image from 'next/image';
import Head from 'next/head';
import { siteTitle } from '../components/layout';
const name = 'Juwara Solutions';
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <Image src="/images/solutionJ.png" alt={name} height={144} width={144}  className={utilStyles.borderCircle }/>
      <section className={utilStyles.headingMd}>
        <p>Hello, I'm Juwara Solutions. I'm a software development company that provides software development services to businesses.</p>
      </section>
    </Layout>
  );
}