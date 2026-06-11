// src/components/Navbar.tsx
// Reusable navigation component used across all pages via _app.js.
// Uses Next.js <Link> for client-side navigation — no full page reloads.
// Uses next/router's useRouter to highlight the active page link.

import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

type NavLink = {
  href: string;
  label: string;
};

// Navigation links array — adding a new page just means adding an entry here
const navLinks: NavLink[] = [
  { href: '/',          label: 'Home'     },
  { href: '/about',     label: 'About'    },
  { href: '/projects',  label: 'Projects' },
  { href: '/contact',   label: 'Contact'  },
];

const Navbar = () => {
  // useRouter gives us the current route — used to apply active styles
  const router = useRouter();

  return (
    <nav className={styles.navbar}>
      {/* Brand / logo */}
      <Link href="/" className={styles.brand}>
        hemjaygfx
      </Link>

      {/* Navigation links */}
      <ul className={styles.navLinks}>
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            {/*
              Next.js <Link> renders an <a> tag but intercepts the click
              to do client-side navigation — no browser refresh.
              router.pathname === href applies the active class.
            */}
            <Link
              href={href}
              className={`${styles.navLink} ${
                router.pathname === href ? styles.active : ''
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;