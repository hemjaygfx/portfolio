// src/pages/projects.tsx
// Projects page — route: /projects
// File-based routing: this file = the /projects route automatically.
// Maps through a projects array and renders a ProjectCard for each.

import Head from 'next/head';
import ProjectCard from '../components/ProjectCard';
import styles from '../styles/Projects.module.css';

type Project = {
  id: number;
  title: string;
  description: string;
  tech: string[];
  imageUrl: string;
  liveUrl: string;
  repoUrl: string;
};

// ── Projects Data ─────────────────────────────────────────
// In a real app this could come from getServerSideProps or a CMS.
// Kept here for simplicity — update with your actual projects.
const projects: Project[] = [
  {
    id: 1,
    title: 'Movie Vault',
    description: 'A React movie app with filtering, add/delete functionality, and a detail page with embedded YouTube trailers. Built with React Router and useState hooks.',
    tech: ['React', 'React Router', 'CSS Modules'],
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    liveUrl: '#',
    repoUrl: 'https://github.com/hemjaygfx',
  },
  {
    id: 2,
    title: 'Task Board',
    description: 'A Redux-powered Todo application with global state management. Features add, edit, delete, and filter by done/not done using Redux Toolkit.',
    tech: ['React', 'Redux Toolkit', 'React Redux'],
    imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
    liveUrl: '#',
    repoUrl: 'https://github.com/hemjaygfx',
  },
  {
    id: 3,
    title: 'User Directory',
    description: 'API consumption app that fetches live user data from JSONPlaceholder using Axios inside useEffect. Features loading state, error handling, and responsive card grid.',
    tech: ['React', 'Axios', 'useEffect'],
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80',
    liveUrl: '#',
    repoUrl: 'https://github.com/hemjaygfx',
  },
  {
    id: 4,
    title: 'FIFA Player Cards',
    description: 'A React app displaying FIFA-style player cards with props, defaultProps, .map(), and the spread operator. Styled with a dark cinematic aesthetic.',
    tech: ['React', 'React Bootstrap', 'CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&q=80',
    liveUrl: '#',
    repoUrl: 'https://github.com/hemjaygfx',
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'This portfolio — built with Next.js. Features file-based routing, server-side rendering via getServerSideProps, next/image optimisation, and CSS Modules.',
    tech: ['Next.js', 'CSS Modules', 'SSR'],
    imageUrl: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    liveUrl: '#',
    repoUrl: 'https://github.com/hemjaygfx',
  },
  {
    id: 6,
    title: 'TypeScript Conversion',
    description: 'Converted React JS components to TypeScript — typed functional components with React.FC<Props> and class components with Component<{}, State>.',
    tech: ['TypeScript', 'React', 'TSX'],
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
    liveUrl: '#',
    repoUrl: 'https://github.com/hemjaygfx',
  },
];

// ── Page Component ─────────────────────────────────────────
const Projects = () => {
  return (
    <>
      <Head>
        <title>Projects — hemjaygfx</title>
        <meta name="description" content="Projects by Suleiman Abdulmajeed" />
      </Head>

      <div className={styles.page}>

        {/* ── Page Header ── */}
        <div className={styles.pageHeader}>
          <p className={styles.eyebrow}>What I've built</p>
          <h1 className={styles.pageTitle}>Projects</h1>
          <p className={styles.pageSub}>{projects.length} projects</p>
        </div>

        {/* ── Projects Grid ── */}
        {/* Map through projects array — spread operator passes all props */}
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;