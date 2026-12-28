import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { globalData } from '../../data/siteData';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { devName, nav, footer } = globalData;

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Izquierda: Identidad con indicador visual */}
        <Link to="/" className={styles.brandLink} onClick={closeMenu}>
            <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://w3.org"
                className={styles.brandLogo}
                aria-hidden="true"
            >
                {/* Anillo exterior (Estructura / Vinilo) */}
                <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="1.5"
                />
                {/* Aspas en X estilo The xx */}
                <line
                x1="8.2"
                y1="8.2"
                x2="15.8"
                y2="15.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                />
                <line
                x1="15.8"
                y1="8.2"
                x2="8.2"
                y2="15.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                />
                {/* Punto focal central */}
                <circle cx="12" cy="12" r="2.4" fill="currentColor" />
            </svg>
            <span className={styles.devName}>{devName}</span>
        </Link>


        {/* Derecha (Desktop): Enlaces de sección + CV + Badge de disponibilidad */}
        <div className={styles.rightGroup}>
          <nav className={styles.desktopNav} aria-label="Navegación principal">
            <a href="/#case-studies" className={styles.navLink}>
              {nav.workLabel}
            </a>
            <a href="/#about" className={styles.navLink}>
              {nav.aboutLabel}
            </a>
            <a
              href={nav.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navLink}
            >
              {nav.resumeLabel} <ArrowUpRight size={13} />
            </a>
          </nav>

          {/* Píldora de estado */}
          <a href="/#contact" className={styles.statusBadge}>
            <span className={styles.statusPulse} aria-hidden="true" />
            <span>{nav.availableLabel}</span>
          </a>

          {/* Botón menú móvil */}
          <button
            className={styles.menuButton}
            onClick={toggleMenu}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Drawer / Menú desplegable Mobile */}
      {isOpen && (
        <div className={styles.mobileDrawer}>
          <nav className={styles.mobileNavList}>
            <a
              href="/#case-studies"
              className={styles.mobileNavItem}
              onClick={closeMenu}
            >
              {nav.workLabel}
            </a>
            <a
              href="/#about"
              className={styles.mobileNavItem}
              onClick={closeMenu}
            >
              {nav.aboutLabel}
            </a>
            <a
              href={nav.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileNavItem}
              onClick={closeMenu}
            >
              {nav.resumeLabel} <ArrowUpRight size={16} />
            </a>
          </nav>

          {/* Enlaces a los casos de estudio */}
          <div className={styles.drawerProjects}>
            <span className={styles.drawerLabel}>CASOS DE ESTUDIO</span>
            {nav.links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={styles.mobileProjectLink}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Enlaces sociales */}
          <div className={styles.drawerFooter}>
            {footer.links.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target={item.external ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={styles.drawerSocialLink}
              >
                {item.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
