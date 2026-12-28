import { ArrowDown } from 'lucide-react';
import { globalData, homeData } from '../../data/siteData';
import styles from './Hero.module.css';

export const Hero = () => {
  const { hero } = homeData;
  const { tagline } = globalData;

  return (
    <section className={styles.heroSection} id="top">
      <div className={styles.container}>
        {/* Barra superior de metadatos (01 / INTRODUCTION  ---  TAGLINE) */}
        <div className={styles.topMeta}>
          <span className={styles.eyebrow}>{hero.pretitle}</span>
          <span className={styles.tagline}>{tagline}</span>
        </div>

        {/* Grid principal Mobile-First */}
        <div className={styles.mainGrid}>
          {/* Columna Izquierda: Tipografía y CTA */}
          <div className={styles.contentColumn}>
            {hero.badge && (
              <span className={styles.conceptBadge}>{hero.badge}</span>
            )}

            <h1 className={styles.title}>{hero.title}</h1>

            <p className={styles.description}>{hero.description}</p>

            <div className={styles.actions}>
              <a href={hero.ctaTarget} className={styles.primaryCta}>
                <span>{hero.ctaLabel}</span>
                <ArrowDown size={16} />
              </a>
            </div>
          </div>

          {/* Columna Derecha: Módulo técnico FIG. 01 */}
          <div className={styles.visualColumn}>
            <div className={styles.widgetCard}>
              <div className={styles.widgetHeader}>
                <span>{hero.widget.eyebrow}</span>
                <span>{hero.widget.captionRight}</span>
              </div>

              {/* Diagrama SVG: Círculos concéntricos + Onda */}
              <div className={styles.diagramWrapper} aria-hidden="true">
                <svg
                  viewBox="0 0 320 220"
                  className={styles.waveSvg}
                  fill="none"
                  xmlns="http://w3.org"
                >
                  {/* Ejes guía sutiles */}
                  <line
                    x1="16"
                    y1="110"
                    x2="304"
                    y2="110"
                    stroke="currentColor"
                    strokeOpacity="0.12"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="160"
                    y1="16"
                    x2="160"
                    y2="204"
                    stroke="currentColor"
                    strokeOpacity="0.12"
                    strokeDasharray="3 3"
                  />

                  {/* Círculos concéntricos (Structure) */}
                  <circle
                    cx="160"
                    cy="110"
                    r="84"
                    stroke="currentColor"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />
                  <circle
                    cx="160"
                    cy="110"
                    r="58"
                    stroke="currentColor"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                  <circle
                    cx="160"
                    cy="110"
                    r="32"
                    stroke="#1E6B64"
                    strokeOpacity="0.55"
                    strokeWidth="1.25"
                  />

                  {/* Onda sinusoidal (Expression) */}
                  <path
                    d="M 24 110 C 58 45, 92 45, 126 110 C 160 175, 194 175, 228 110 C 254 60, 276 75, 296 110"
                    stroke="#1E6B64"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className={styles.wavePath}
                  />

                  {/* Nodos de intersección */}
                  <circle cx="126" cy="110" r="3.5" fill="#181816" />
                  <circle cx="160" cy="110" r="4" fill="#1E6B64" />
                  <circle cx="228" cy="110" r="3.5" fill="#181816" />
                </svg>
              </div>

              <div className={styles.widgetFooter}>
                <span>{hero.widget.labelLeft}</span>
                <span className={styles.widgetDivider}>—</span>
                <span>{hero.widget.labelRight}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
