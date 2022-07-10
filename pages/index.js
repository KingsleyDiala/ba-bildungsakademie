import Head from 'next/head';
import styles from '../styles/Home.module.css';
import FrontPage from './front-page';


export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>BA Bildungsakademie</title>
        <link rel='icon' href='/assests/logo.png' />
      </Head>
      <div className={styles.body}>

        <FrontPage />
        
      </div>
    </div>
  )
}


