import { ArrowUpRight } from 'lucide-react';
import { globalData } from '../../data/siteData';
import styles from './Footer.module.css';

export const Footer = () => {
  const { contactSection, footer } = globalData;

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.container}>
        {/* Metadatos superiores */}
        <div className={styles.topMeta}>
          <span className={styles.eyebrow}>{contactSection.pretitle}</span>
          <span className={styles.eyebrowRight}>{contactSection.eyebrowRight}</span>
        </div>

        {/* Bloque principal de llamado a la acción */}
        <div className={styles.ctaRow}>
          <h2 className={styles.title}>{contactSection.title}</h2>

          <ul className={styles.linksList}>
            {footer.links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.url}
                  target={item.external && !item.url.startsWith('mailto:') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} className={styles.linkIcon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Barra inferior de créditos */}
        <div className={styles.bottomBar}>
          <span>{contactSection.footerLeft}</span>
          <span>{contactSection.footerRight}</span>
        </div>
      </div>
    </footer>
  );
};
