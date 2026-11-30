import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Github,
  X,
  CheckCircle2,
  Info,
  Maximize2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import './Projects.css';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [placeholderNotice, setPlaceholderNotice] = useState('');

  const openPhotoLightbox = (project, startIndex = 0) => {
    const imgs = project.images?.length ? project.images : project.imagePath ? [project.imagePath] : [];
    if (!imgs.length) return;
    setLightbox({
      images: imgs,
      index: startIndex,
      title: project.title,
    });
  };

  const handleGithubClick = (project) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      setPlaceholderNotice(
        `GitHub link for "${project.title}" is a placeholder. Add the repository URL in src/data/portfolioData.js.`
      );
      setTimeout(() => setPlaceholderNotice(''), 4000);
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Hardware &amp; Systems</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Selected engineering prototypes spanning biomedical instrumentation, IoMT, Verilog RTL design, and embedded automation.
          </p>
        </div>

        {placeholderNotice && (
          <div className="projects__notice" role="status">
            <Info size={16} />
            <span>{placeholderNotice}</span>
          </div>
        )}

        <div className="projects__grid">
          {projects.map((project) => {
            const photoCount = project.images?.length || (project.imagePath ? 1 : 0);
            return (
            <motion.article
              key={project.id}
              className="glass-card project-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectVisual
                type={project.visualType}
                code={project.code}
                imagePath={project.imagePath}
                title={project.title}
                photoCount={photoCount}
                onImageClick={project.imagePath ? () => openPhotoLightbox(project, 0) : undefined}
              />

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="project-card__code">{project.code}</span>
                  <span className="project-card__domain">{project.domain}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.shortDescription}</p>

                <div className="project-card__tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card__actions">
                <button
                  type="button"
                  className="btn btn-primary project-card__btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <Eye size={16} />
                  View Details
                </button>
                <button
                  type="button"
                  className="btn btn-ghost project-card__btn"
                  onClick={() => handleGithubClick(project)}
                  title="GitHub Repository (Placeholder)"
                >
                  <Github size={16} />
                  GitHub
                </button>
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="glass-card modal-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-panel__header">
                <div>
                  <span className="project-card__code">{selectedProject.code} • {selectedProject.domain}</span>
                  <h3 id="modal-project-title" className="modal-panel__title">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-panel__close"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                >
                  <X size={20} />
                </button>
              </div>

              {selectedProject.imagePath ? (
                <div className="modal-gallery">
                  {(selectedProject.images?.length ? selectedProject.images : [selectedProject.imagePath]).map(
                    (imgSrc, idx) => (
                      <button
                        key={imgSrc}
                        type="button"
                        className="modal-gallery__item"
                        onClick={() => openPhotoLightbox(selectedProject, idx)}
                        aria-label={`Open full photo ${idx + 1} for ${selectedProject.title}`}
                      >
                        <img src={imgSrc} alt={`${selectedProject.title} (${idx + 1})`} />
                        <span className="modal-gallery__zoom">
                          <Maximize2 size={14} />
                          Full View
                        </span>
                      </button>
                    )
                  )}
                </div>
              ) : (
                <ProjectVisual
                  type={selectedProject.visualType}
                  code={selectedProject.code}
                  title={selectedProject.title}
                />
              )}

              {selectedProject.subtitle && (
                <p className="modal-panel__subtitle">{selectedProject.subtitle}</p>
              )}

              {selectedProject.projectType && (
                <p className="modal-panel__type">
                  <strong>Project Type:</strong> {selectedProject.projectType}
                </p>
              )}

              <div className="modal-panel__section">
                {selectedProject.keyFeatures && <h4>Project Overview</h4>}
                <p className="modal-panel__desc">{selectedProject.shortDescription}</p>
              </div>

              {selectedProject.keyFeatures ? (
                <>
                  <div className="modal-panel__section">
                    <h4>Key Features</h4>
                    <ul className="modal-panel__list">
                      {selectedProject.keyFeatures.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-panel__section">
                    <h4>Hardware Components</h4>
                    <div className="project-card__tech">
                      {selectedProject.hardwareComponents.map((comp) => (
                        <span key={comp} className="tech-chip">
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="modal-panel__section">
                    <h4>Software and Technologies</h4>
                    <div className="modal-tech-grid">
                      {selectedProject.softwareTech.map((row) => (
                        <div key={row.label} className="modal-tech-row">
                          <span className="modal-tech-row__label">{row.label}</span>
                          <span className="modal-tech-row__value">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="modal-panel__section">
                    <h4>My Contributions</h4>
                    <ul className="modal-panel__list">
                      {selectedProject.contributions.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-panel__section">
                    <h4>Project Outcome</h4>
                    <p className="modal-panel__desc">{selectedProject.outcome}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="modal-panel__section">
                    <h4>Key Engineering Highlights</h4>
                    <ul className="modal-panel__list">
                      {selectedProject.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-panel__section">
                    <h4>Technologies &amp; Hardware Stack</h4>
                    <div className="project-card__tech">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="modal-panel__footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleGithubClick(selectedProject)}
                >
                  <Github size={16} />
                  {selectedProject.githubUrl ? 'Open Repository' : 'GitHub Repo (Placeholder)'}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="modal-backdrop photo-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="photo-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={`Photo viewer for ${lightbox.title}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="photo-lightbox__bar">
                <span className="photo-lightbox__title">
                  {lightbox.title}
                  {lightbox.images.length > 1 && ` (${lightbox.index + 1} / ${lightbox.images.length})`}
                </span>
                <button
                  type="button"
                  className="modal-panel__close"
                  aria-label="Close photo viewer"
                  onClick={() => setLightbox(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="photo-lightbox__stage">
                {lightbox.images.length > 1 && (
                  <button
                    type="button"
                    className="photo-lightbox__nav"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index: (prev.index - 1 + prev.images.length) % prev.images.length,
                      }))
                    }
                  >
                    <ChevronLeft size={22} />
                  </button>
                )}

                <img
                  src={lightbox.images[lightbox.index]}
                  alt={lightbox.title}
                  className="photo-lightbox__img"
                />

                {lightbox.images.length > 1 && (
                  <button
                    type="button"
                    className="photo-lightbox__nav"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightbox((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.images.length,
                      }))
                    }
                  >
                    <ChevronRight size={22} />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
