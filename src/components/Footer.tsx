// src/components/Footer.js
// Reusable footer rendered on every page via _app.js.

import styles from '../styles/Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        © {new Date().getFullYear()} Suleiman Abdulmajeed · hemjaygfx
      </p>
      <p className={styles.sub}>Built with Next.js</p>
    </footer>
  );
};

export default Footer;