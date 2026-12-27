import { motion as Motion, useReducedMotion } from "framer-motion";
import ImageCarousel from "../ImageCarousel/ImageCarousel";
import "./ProjectDetail.css";

export default function ProjectDetail({ project, refProp, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Motion.div
      ref={refProp}
      className="bento-card project-detail-container mt-5"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-detail-header">
        <div>
          {project.period && (
            <span className="font-mono-tech project-detail-period">
              <i className="bi bi-calendar3 me-2" aria-hidden="true" />
              {project.period}
            </span>
          )}
          <h3 className="project-detail-title mb-0 mt-2">{project.title}</h3>
        </div>

        <button
          type="button"
          className="project-close-btn"
          onClick={onClose}
          aria-label="Close project details"
        >
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>
      </div>

      <div className="row g-4 align-items-start mt-1">
        {/* Left side: Details, Tech Stack, GitHub | Live Link */}
        <div className="col-lg-5">
          <div className="mb-4">
            <h4 className="project-detail-subhead">Details</h4>
            <ul className="project-detail-list mb-0">
              {project.details.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h4 className="project-detail-subhead">Tech Stack</h4>
            <div className="d-flex flex-wrap gap-2">
              {project.tech.map((techName) => (
                <span key={techName} className="project-tech-tag font-mono-tech">
                  {techName}
                </span>
              ))}
            </div>
          </div>

          <div className="d-flex flex-wrap gap-3 pt-1">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-subtle"
              >
                <i className="bi bi-github" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
              >
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                <span>Live Link</span>
              </a>
            )}
          </div>
        </div>

        {/* Right side: Project Image Carousel */}
        <div className="col-lg-7">
          <ImageCarousel
            images={project.images}
            label={`${project.title} screenshots`}
            aspectRatio="16 / 10"
          />
        </div>
      </div>
    </Motion.div>
  );
}
