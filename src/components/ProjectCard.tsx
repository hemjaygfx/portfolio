// src/components/ProjectCard.tsx
// Reusable card component for displaying a single project.
// Receives all project data as props — used in projects.tsx page.
// Uses Next.js <Image> for optimised image loading.

import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
};

const ProjectCard = ({ title, description, tech, imageUrl, liveUrl, repoUrl }: ProjectCardProps) => {
  return (
    <div className={styles.card}>

      {/* Project image — next/image handles lazy loading + optimisation */}
      <div className={styles.imageWrap}>
        <Image
          src={imageUrl}
          alt={title}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <div className={styles.imageOverlay} />
      </div>

      {/* Card body */}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        {/* Tech stack tags */}
        <div className={styles.techRow}>
          {tech.map((t) => (
            <span key={t} className={styles.techTag}>{t}</span>
          ))}
        </div>

        {/* Action links */}
        <div className={styles.links}>
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer"
              className={styles.liveBtn}>
              Live Demo
            </a>
          )}
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer"
              className={styles.repoBtn}>
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;