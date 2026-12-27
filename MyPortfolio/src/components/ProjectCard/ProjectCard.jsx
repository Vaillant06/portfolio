import ScrollReveal from "../ScrollReveal/ScrollReveal";
import "./ProjectCard.css";

export default function ProjectCard({ project, delay = 0, isActive, onView }) {
  return (
    <div className="col-lg-4 col-md-6">
      <ScrollReveal delay={delay} className="h-100">
        <article
          className={`bento-card project-card h-100 ${isActive ? "active-card" : ""}`}
        >
          <div className="project-card-body">
            <div>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.summary}</p>
            </div>

            <div className="project-card-footer">
              <button
                type="button"
                className="btn-cta project-view-btn"
                onClick={onView}
                aria-expanded={isActive}
              >
                <i className="bi bi-eye" aria-hidden="true" />
                <span>View</span>
              </button>
            </div>
          </div>
        </article>
      </ScrollReveal>
    </div>
  );
}
