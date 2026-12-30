import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Play  } from 'lucide-react';
import { caseStudies } from '../../data/siteData';
import styles from './CaseStudy.module.css';

export const CaseStudy = () => {
  const { projectId } = useParams();
  const project = caseStudies[projectId];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [projectId]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const isTerracotta = project.id === 'fleetsoul';

  return (
    <article className={styles.casePage}>
      <div className={styles.container}>
        {/* 1. Top bar */}
        <div className={styles.topBar}>
          <Link to="/#case-studies" className={styles.backLink}>
            <ArrowLeft size={15} />
            <span>{project.backLabel.replace('← ', '')}</span>
          </Link>
          <span className={styles.headerContext}>{project.headerContext}</span>
        </div>

        {/* 2. Case study hero */}
        <header className={styles.heroHeader}>
          <div className={styles.metaRow}>
            <span>{project.pretitle}</span>
            <span>{project.eyebrowRight}</span>
          </div>

          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>

          <dl className={styles.specsGrid}>
            {project.meta.map((item) => (
              <div key={item.label} className={styles.specItem}>
                <dt className={styles.specLabel}>{item.label}</dt>
                <dd className={styles.specValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* 3. Principal Mockup Scenario */}
        {project.mockup && (
          <section className={styles.mockupSection} aria-label="Principal Mockup Scenario">
            <div className={styles.mockupMeta}>
              <span>{project.mockup.captionLeft}</span>
              <span>{project.mockup.captionRight}</span>
            </div>

            <div
              className={`${styles.mockupFrame} ${
                isTerracotta ? styles.frameTerracotta : styles.frameTeal
              }`}
            >
              <img
                src={project.mockup.image}
                alt={project.title}
                className={styles.mockupImage}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className={styles.mockupFallback} style={{ display: 'none' }}>
                <span>{project.mockup.captionLeft}</span>
                <small>Coloca tu captura en: public{project.mockup.image}</small>
              </div>
            </div>
          </section>
        )}

                {/* 3.2 Interactive Video Walkthrough (Opcional - solo se renderiza si existe videoSection) */}
        {project.videoSection && (
          <section className={styles.sectionBlock} aria-label="Product Video Walkthrough">
            <div className={styles.metaRow}>
              <span>{project.videoSection.pretitle}</span>
              <span>{project.videoSection.eyebrowRight}</span>
            </div>

            <div className={styles.videoHeader}>
              <h2 className={styles.sectionHeading}>{project.videoSection.title}</h2>
              <p className={`${styles.blockText} ${styles.brandIntro}`}>
                {project.videoSection.description}
              </p>
            </div>

            <div className={styles.videoWrapper}>
              {project.videoSection.youtubeId ? (
                <iframe
                  src={`https://www.${'youtube.com'}/embed/${project.videoSection.youtubeId}?rel=0`}
                  title={project.videoSection.title}
                  className={styles.videoIframe}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className={styles.videoPlaceholder}>
                  <div className={styles.playBadge}>
                    <Play size={22} fill="currentColor" />
                  </div>
                  <span className={styles.placeholderTitle}>
                    {project.videoSection.placeholderTitle}
                  </span>
                  <p className={styles.placeholderSubtitle}>
                    {project.videoSection.placeholderSubtitle}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}


               {/* 3.5 Brand Identity & Design Tokens (Opcional - solo se renderiza si existe en el JSON) */}
        {project.brandSystemSection && (
          <section className={styles.sectionBlock}>
            <div className={styles.metaRow}>
              <span>{project.brandSystemSection.pretitle}</span>
              <span>{project.brandSystemSection.eyebrowRight}</span>
            </div>

            <h2 className={styles.sectionHeading}>
              {project.brandSystemSection.title}
            </h2>
            <p className={`${styles.blockText} ${styles.brandIntro}`}>
              {project.brandSystemSection.description}
            </p>

            {/* Paleta de Color */}
            <div className={styles.colorGrid}>
              {project.brandSystemSection.colors.map((color) => (
                <div key={color.hex} className={styles.colorCard}>
                  <div
                    className={styles.colorSwatch}
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className={styles.colorInfo}>
                    <span className={styles.colorName}>{color.name}</span>
                    <span className={styles.colorHex}>{color.hex}</span>
                    <small className={styles.colorRole}>{color.role}</small>
                  </div>
                </div>
              ))}
            </div>

            {/* Vistas lado a lado (/cafe vs /club) */}
            {project.brandSystemSection.showcaseImages && (
              <div className={styles.showcaseGrid}>
                {project.brandSystemSection.showcaseImages.map((item) => (
                  <figure key={item.caption} className={styles.showcaseFigure}>
                    <img
                      src={item.image}
                      alt={item.caption}
                      className={styles.showcaseImage}
                    />
                    <figcaption className={styles.showcaseCaption}>
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        )}


        {/* 4. Problem and Core Rule Section */}
        {project.problemSection && (
          <section className={styles.sectionBlock}>
            <div className={styles.metaRow}>
              <span>{project.problemSection.pretitle}</span>
              <span>{project.problemSection.eyebrowRight}</span>
            </div>

            <div className={styles.problemGrid}>
              <div className={styles.problemColumn}>
                <h2 className={styles.blockTitle}>
                  {project.problemSection.problem.title}
                </h2>
                <p className={styles.blockText}>
                  {project.problemSection.problem.description}
                </p>
              </div>

              <aside
                className={`${styles.ruleCard} ${
                  isTerracotta ? styles.ruleTerracotta : styles.ruleTeal
                }`}
              >
                <span className={styles.ruleEyebrow}>
                  {project.problemSection.rule.eyebrow}
                </span>
                <h3 className={styles.ruleTitle}>
                  {project.problemSection.rule.title}
                </h3>
                <p className={styles.ruleDescription}>
                  {project.problemSection.rule.description}
                </p>
              </aside>
            </div>
          </section>
        )}

        {/* 5. UX Flow & Architecture Section */}
        {project.architectureSection && (
          <section className={styles.sectionBlock}>
            <div className={styles.metaRow}>
              <span>{project.architectureSection.pretitle}</span>
              <span>{project.architectureSection.eyebrowRight}</span>
            </div>

            <h2 className={styles.sectionHeading}>
              {project.architectureSection.title}
            </h2>

            <div className={styles.stepsGrid}>
              {project.architectureSection.steps.map((step) => (
                <div key={step.number} className={styles.stepCard}>
                  <div className={styles.stepHeader}>
                    <span className={styles.stepNumber}>{step.number}</span>
                    <span className={styles.stepTag}>{step.tag}</span>
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Navigation to Next Project */}
        {project.nextProject && (
          <nav className={styles.nextSection} aria-label="Siguiente proyecto">
            <Link to={project.nextProject.link} className={styles.nextCard}>
              <div className={styles.nextTextGroup}>
                <span className={styles.nextEyebrow}>
                  {project.nextProject.eyebrow}
                </span>
                <span className={styles.nextTitle}>
                  {project.nextProject.title.replace(' →', '')}
                </span>
              </div>
              <span className={styles.nextCircle}>
                <ArrowRight size={20} />
              </span>
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
};
