import { Play, ArrowUpRight } from 'lucide-react';
import { homeData } from '../../data/siteData';
import styles from './About.module.css';

export const About = () => {
  const { aboutSection } = homeData;
  const { pillars, mediaLinks } = aboutSection;

  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.container}>
        <div className={styles.topMeta}>
          <span className={styles.eyebrow}>{aboutSection.eyebrow}</span>
          <span className={styles.eyebrowRight}>{aboutSection.eyebrowRight}</span>
        </div>

        <header className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{aboutSection.title}</h2>
        </header>

        <div className={styles.pillarsGrid}>
          {pillars.map((pillar) => (
            <article key={pillar.number} className={styles.pillarCard}>
              <div className={styles.pillarMeta}>
                <span className={styles.pillarNumber}>{pillar.number}</span>
                <span className={styles.pillarTag}>{pillar.tag}</span>
              </div>

              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDescription}>{pillar.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.mediaGrid}>
          {mediaLinks.map((item) => (
            <a
              key={item.trackTitle}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.playerBar}
              aria-label={`Escuchar ${item.trackTitle} en YouTube`}
            >
              <div className={styles.playerLeft}>
                <span className={styles.playButton} aria-hidden="true">
                  <Play size={15} />
                </span>

                <div className={styles.trackInfo}>
                  <span className={styles.trackStatus}>{item.statusLabel}</span>
                  <span className={styles.trackTitle}>{item.trackTitle}</span>
                </div>
              </div>

              <div className={styles.playerRight}>
                <div className={`${styles.equalizer} ${styles.isPlaying}`} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <span className={styles.playerBadge}>
                  {item.badgeRight} <ArrowUpRight size={13} style={{ display: 'inline' }} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};