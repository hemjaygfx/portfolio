// src/pages/index.tsx
// Home page — route: /
//
// Demonstrates Server-Side Rendering (SSR) via getServerSideProps.
// The greeting message and current timestamp are generated on the SERVER
// before the page is sent to the browser.

import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import styles from '../styles/Home.module.css';

type HomeProps = {
  serverMessage: string;
  serverTime: string;
};

// ── Page Component ─────────────────────────────────────────
// Receives props from getServerSideProps below
const Home = ({ serverMessage, serverTime }: HomeProps) => {
  return (
    <>
      {/* next/head lets you set <head> tags per page */}
      <Head>
        <title>hemjaygfx — Portfolio</title>
        <meta name="description" content="Full-Stack Developer portfolio" />
      </Head>

      <div className={styles.page}>

        {/* ── Hero Section ── */}
        <section className={styles.hero}>

          {/* Profile image using next/image */}
          <div className={styles.avatarWrap}>
            <Image
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80"
              alt="Suleiman Abdulmajeed"
              width={120}
              height={120}
              className={styles.avatar}
              priority // load immediately — above the fold
            />
          </div>

          <p className={styles.eyebrow}>Full-Stack Developer</p>
          <h1 className={styles.heroTitle}>
            Suleiman <span className={styles.gold}>Abdulmajeed</span>
          </h1>
          <p className={styles.heroSub}>
            Building performant web apps with React & Next.js.
            Crafting stunning visual experiences.
          </p>

          {/* CTA buttons */}
          <div className={styles.ctaRow}>
            <Link href="/projects" className={styles.ctaPrimary}>
              View Projects
            </Link>
            <Link href="/contact" className={styles.ctaSecondary}>
              Get In Touch
            </Link>
          </div>
        </section>

        {/* ── SSR Demo Section ── */}
        {/*
          This section demonstrates getServerSideProps.
          serverMessage and serverTime were generated on the server
          before this HTML was sent to the browser.
        */}
        <section className={styles.ssrBanner}>
          <p className={styles.ssrLabel}>Server-Side Rendering Demo</p>
          <p className={styles.ssrMessage}>{serverMessage}</p>
          <p className={styles.ssrTime}>Page rendered at: {serverTime}</p>
        </section>

        {/* ── Skills Section ── */}
        <section className={styles.skills}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.skillsGrid}>
            {[
              'React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)',
              'Redux Toolkit', 'Tailwind CSS', 'HTML & CSS',
              'Adobe Photoshop', 'Premiere Pro', 'Git & GitHub',
            ].map((skill) => (
              <span key={skill} className={styles.skillTag}>{skill}</span>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

// ── getServerSideProps ─────────────────────────────────────
// This function runs on the SERVER on every request.
// It never runs in the browser — it's server-only code.
// Whatever it returns in `props` is passed to the Home component above.
export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  // Generate a timestamp on the server
  const serverTime = new Date().toLocaleString('en-GB', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  return {
    props: {
      serverMessage: 'This page was pre-rendered on the server using getServerSideProps.',
      serverTime,
    },
  };
};

export default Home;