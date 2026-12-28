import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { homeData } from '../../data/siteData';
import styles from './SelectedWork.module.css';

export const SelectedWork = () => {
  const { dualSection } = homeData;

  return (
    <section className={styles.workSection} id="case-studies">
      <div className={styles.container}>
        {/* Top metadata bar (02 / PROJECT INDEX --- 01-02 / FEATURED) */}
        <div className={styles.topMeta}>
          <span className={styles.eyebrow}>{dualSection.pretitle}</span>
          <span className={styles.eyebrowRight}>{dualSection.eyebrowRight}</span>
        </div>

        {/* Section title */}
        <header className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{dualSection.title}</h2>
        </header>

        {/* Projects grid Mobile-First */}
        <div className={styles.cardsGrid}>
          {dualSection.cards.map((project) => {
            const themeClass =
              project.theme === 'terracotta'
                ? styles.themeTerracotta
                : styles.themeTeal;

            return (
              <article
                key={project.id}
                className={`${styles.projectCard} ${themeClass}`}
              >
                {/* Internal header of the card */}
                <div className={styles.cardHeader}>
                  <span className={styles.cardEyebrow}>{project.eyebrow}</span>
                  <span className={styles.cardNumber}>{project.number}</span>
                </div>

                {/* Visual container / Mockup */}
                <Link to={project.link} className={styles.imageWrapper}>
                  <div className={styles.mockupStage}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className={styles.projectImage}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div className={styles.imageFallback} style={{ display: 'none' }}>
                      <span>{project.title}</span>
                      <small>Preview / {project.number}</small>
                    </div>
                  </div>
                </Link>

                {/* Card body */}
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>
                    <Link to={project.link} className={styles.titleLink}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className={styles.cardDescription}>{project.description}</p>

                  {/* Technical tags */}
                  <ul className={styles.tagsList} aria-label="Tecnologías usadas">
                    {project.tags.map((tag) => (
                      <li key={tag} className={styles.tagItem}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer with CTA */}
                <div className={styles.cardFooter}>
                  <Link to={project.link} className={styles.ctaLink}>
                    <span>{project.ctaLabel}</span>
                    <ArrowUpRight size={16} className={styles.ctaIcon} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
