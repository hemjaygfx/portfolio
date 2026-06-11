// src/pages/_app.js
// Next.js custom App component.
// This file wraps EVERY page in the application.
// Any component rendered here appears on all pages — perfect for
// the Navbar and Footer, and for importing global CSS.

import type { AppProps } from 'next/app';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import '../styles/globals.css';

// Component = the current page being rendered
// pageProps = props pre-fetched by getServerSideProps or getStaticProps
const App = ({ Component, pageProps }: AppProps) => {
  return (
    <div className="site-wrapper">
      {/* Navbar renders on every page */}
      <Navbar />

      {/* Main content — the current page component */}
      <main className="main-content">
        <Component {...pageProps} />
      </main>

      {/* Footer renders on every page */}
      <Footer />
    </div>
  );
};

export default App;