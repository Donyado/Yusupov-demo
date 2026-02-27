import { useState } from 'react';
import { PROJECTS } from '../../data/constructionData';
import ScreenHeader from '../shared/ScreenHeader';
import styles from './construction.module.css';

export default function ConstructionProjects({ onBack }) {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className={styles.screen}>
      <ScreenHeader title="Наши проекты" onBack={onBack} />
      <div className={`${styles.projectsGrid} scroll-y`}>
        {PROJECTS.map(project => (
          <button key={project.id} className={styles.projectCard} onClick={() => setLightbox(project)}>
            <img src={project.image} alt={project.title} className={styles.projectImg} />
            <div className={styles.projectInfo}>
              <div className={styles.projectTitle}>{project.title}</div>
              <div className={styles.projectMeta}>{project.area} м² · {project.location}</div>
              <div className={styles.projectPrice}>от {project.price.toLocaleString('ru')} ₽</div>
              <div className={styles.projectTags}>
                {project.tags.map(t => (
                  <span key={t} className={styles.projectTag}>{t}</span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div className={styles.lightboxOverlay} onClick={() => setLightbox(null)}>
          <div className={styles.lightbox} onClick={e => e.stopPropagation()}>
            <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox.image} alt={lightbox.title} className={styles.lightboxImg} />
            <div className={styles.lightboxBody}>
              <h3 className={styles.lightboxTitle}>{lightbox.title}</h3>
              <div className={styles.lightboxMeta}>{lightbox.area} м² · {lightbox.location}</div>
              <p className={styles.lightboxDesc}>{lightbox.description}</p>
              <div className={styles.lightboxPrice}>от {lightbox.price.toLocaleString('ru')} ₽</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
