// src/pages/about.tsx
// About page — route: /about
// File-based routing: creating this file automatically registers the /about route.
// No router configuration needed — that's Next.js's file-based routing system.

import Head from 'next/head';
import Image from 'next/image';
import styles from '../styles/About.module.css';

const About = () => {
  return (
    <>
      <Head>
        <title>About — hemjaygfx</title>
        <meta name="description" content="About Suleiman Abdulmajeed — Full-Stack Developer" />
      </Head>

      <div className={styles.page}>

        {/* ── Header ── */}
        <div className={styles.pageHeader}>
          <p className={styles.eyebrow}>Get to know me</p>
          <h1 className={styles.pageTitle}>About Me</h1>
        </div>

        {/* ── Bio Section ── */}
        <section className={styles.bioSection}>

          {/* Profile image */}
          <div className={styles.imageWrap}>
            <Image
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&q=80"
              alt="Suleiman Abdulmajeed"
              width={280}
              height={280}
              className={styles.profileImg}
            />
          </div>

          {/* Bio text */}
          <div className={styles.bioText}>
            <h2 className={styles.bioName}>Suleiman Abdulmajeed</h2>
            <p className={styles.bioRole}>Full-Stack Developer</p>
            <div className={styles.divider} />
            <p className={styles.bioPara}>
              I'm a Full-Stack developer based in Abuja, Nigeria,
              currently completing my programme at GoMyCode. I build
              performant, accessible web applications with React and Next.js,
              and bring strong visual sensibilities from my background in
              Adobe Photoshop and Premiere Pro.
            </p>
            <p className={styles.bioPara}>
              My approach combines clean, well-structured code with purposeful
              design — every project I build is both functional and visually
              considered. I'm passionate about the intersection of engineering
              and aesthetics.
            </p>

            {/* Quick facts */}
            <div className={styles.factsGrid}>
              {[
                { label: 'Location',   value: 'Abuja, Nigeria' },
                { label: 'Focus',      value: 'Web Development' },
                { label: 'Education',  value: 'GoMyCode Nigeria'     },
                { label: 'Handle',     value: 'hemjaygfx'            },
              ].map(({ label, value }) => (
                <div key={label} className={styles.factItem}>
                  <span className={styles.factLabel}>{label}</span>
                  <span className={styles.factValue}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Experience Timeline ── */}
        <section className={styles.timeline}>
          <h2 className={styles.sectionTitle}>Journey</h2>
          <div className={styles.timelineList}>
            {[
              { year: '2024 – Present', title: 'Full-Stack Development Programme', place: 'GoMyCode Nigeria' },
              { year: '2023 – Present', title: 'Freelance UI Designer',          place: 'Remote'          },
              { year: '2022',          title: 'Started Web Development',         place: 'Self-taught'     },
            ].map(({ year, title, place }) => (
              <div key={year} className={styles.timelineItem}>
                <span className={styles.timelineYear}>{year}</span>
                <div className={styles.timelineContent}>
                  <p className={styles.timelineTitle}>{title}</p>
                  <p className={styles.timelinePlace}>{place}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default About;