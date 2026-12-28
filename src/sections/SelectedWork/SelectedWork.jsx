import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { homeData } from '../../data/siteData';
import styles from './SelectedWork.module.css';

export const SelectedWork = () => {
  const { dualSection } = homeData;

  return (
    <section className={styles.workSection} id="case-studies">
      <div className={styles.container}>
        {/* Barra superior de metadatos (02 / PROJECT INDEX --- 01-02 / FEATURED) */}
        <div className={styles.topMeta}>
          <span className={styles.eyebrow}>{dualSection.pretitle}</span>
          <span className={styles.eyebrowRight}>{dualSection.eyebrowRight}</span>
        </div>

        {/* Título de la sección */}
        <header className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{dualSection.title}</h2>
        </header>

        {/* Grid de Proyectos Mobile-First */}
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
                {/* Encabezado interno de la tarjeta */}
                <div className={styles.cardHeader}>
                  <span className={styles.cardEyebrow}>{project.eyebrow}</span>
                  <span className={styles.cardNumber}>{project.number}</span>
                </div>

                {/* Contenedor visual / Mockup */}
                <Link to={project.link} className={styles.imageWrapper}>
                  <div className={styles.mockupStage}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className={styles.projectImage}
                      onError={(e) => {
                        // Fallback elegante mientras reemplazas los placeholders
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

                {/* Cuerpo de texto */}
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>
                    <Link to={project.link} className={styles.titleLink}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className={styles.cardDescription}>{project.description}</p>

                  {/* Tags técnicos */}
                  <ul className={styles.tagsList} aria-label="Tecnologías usadas">
                    {project.tags.map((tag) => (
                      <li key={tag} className={styles.tagItem}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pie de tarjeta con CTA */}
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
