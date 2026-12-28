import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { caseStudies } from '../../data/siteData';
import styles from './CaseStudy.module.css';

export const CaseStudy = () => {
  const { projectId } = useParams();
  const project = caseStudies[projectId];

  // Regresa al inicio de la página al cambiar de caso de estudio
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
        {/* 1. Barra superior de regreso */}
        <div className={styles.topBar}>
          <Link to="/#case-studies" className={styles.backLink}>
            <ArrowLeft size={15} />
            <span>{project.backLabel.replace('← ', '')}</span>
          </Link>
          <span className={styles.headerContext}>{project.headerContext}</span>
        </div>

        {/* 2. Hero del Caso de Estudio */}
        <header className={styles.heroHeader}>
          <div className={styles.metaRow}>
            <span>{project.pretitle}</span>
            <span>{project.eyebrowRight}</span>
          </div>

          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>

          {/* Fila de 4 metadatos (Role, Stack, Scope, Year) */}
          <dl className={styles.specsGrid}>
            {project.meta.map((item) => (
              <div key={item.label} className={styles.specItem}>
                <dt className={styles.specLabel}>{item.label}</dt>
                <dd className={styles.specValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* 3. Escenario del Mockup Principal */}
        {project.mockup && (
          <section className={styles.mockupSection} aria-label="Vista previa del producto">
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

        {/* 4. Sección Problema y Regla de Negocio */}
        {project.problemSection && (
          <section className={styles.sectionBlock}>
            <div className={styles.metaRow}>
              <span>{project.problemSection.pretitle}</span>
              <span>{project.problemSection.eyebrowRight}</span>
            </div>

            <div className={styles.problemGrid}>
              {/* Columna Izquierda: El Problema */}
              <div className={styles.problemColumn}>
                <h2 className={styles.blockTitle}>
                  {project.problemSection.problem.title}
                </h2>
                <p className={styles.blockText}>
                  {project.problemSection.problem.description}
                </p>
              </div>

              {/* Columna Derecha: Tarjeta destacada Core Rule */}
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

        {/* 5. Sección UX Flow & Architecture */}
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

        {/* 6. Navegación al Siguiente Proyecto */}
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
