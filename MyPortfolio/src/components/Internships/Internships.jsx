import { useState } from "react";
import { internshipsData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import ImageModal from "../ImageModal/ImageModal";
import "./Internships.css";

/**
 * Displays internship experiences as horizontal rounded cards with certificate image modal,
 * details, and project GitHub / Live Demo links.
 */
export default function Internships() {
  const [activeInternship, setActiveInternship] = useState(null);

  return (
    <section id="internships" className="portfolio-section">
      <ScrollReveal className="container">
        <SectionHeader
          badge="Internships"
          icon="bi-briefcase"
          title="Internship Experience"
          subtitle="Hands-on industry exposure building and deploying full-stack and static web applications. Click any certificate to enlarge."
        />

        <div className="row g-4">
          {internshipsData.map((item, index) => (
            <div key={item.id} className="col-md-6">
              <ScrollReveal delay={index * 0.08} yOffset={24} className="h-100">
                <article className="bento-card internship-card h-100">
                  <button
                    type="button"
                    className="internship-image-btn"
                    onClick={() => setActiveInternship(item)}
                    aria-label={`View enlarged certificate for ${item.company} internship`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="internship-image"
                      loading="lazy"
                    />
                    <span className="internship-zoom-hint" aria-hidden="true">
                      <i className="bi bi-arrows-angle-expand" />
                    </span>
                  </button>

                  <div className="internship-details">
                    <div className="internship-meta">
                      <span className="internship-company">
                        <i className="bi bi-building me-2" aria-hidden="true" />
                        {item.company}
                      </span>
                      <span className="font-mono-tech internship-duration">
                        <i className="bi bi-calendar3 me-2" aria-hidden="true" />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="internship-role">{item.role}</h3>
                    <p className="internship-desc">{item.description}</p>

                    {(item.projectTitle || item.repo || item.liveDemo) && (
                      <div className="internship-project-footer mt-auto pt-3">
                        {item.projectTitle && (
                          <div className="internship-project-title-wrap mb-3">
                            <span className="font-mono-tech internship-project-label">
                              <i
                                className="bi bi-folder2-open me-2"
                                aria-hidden="true"
                              />
                              Project
                            </span>
                            <h4 className="internship-project-title mb-0">
                              {item.projectTitle}
                            </h4>
                          </div>
                        )}

                        {(item.repo || item.liveDemo) && (
                          <div className="internship-actions d-flex flex-wrap gap-3">
                            {item.repo && (
                              <a
                                href={item.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline-subtle internship-link-btn"
                              >
                                <i className="bi bi-github" aria-hidden="true" />
                                <span>GitHub</span>
                              </a>
                            )}

                            {item.liveDemo && (
                              <a
                                href={item.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-cta internship-link-btn"
                              >
                                <i
                                  className="bi bi-box-arrow-up-right"
                                  aria-hidden="true"
                                />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ImageModal
        isOpen={Boolean(activeInternship)}
        image={activeInternship?.image}
        imageAlt={activeInternship?.imageAlt}
        title={
          activeInternship
            ? `${activeInternship.company} — ${activeInternship.role}`
            : ""
        }
        subtitle={activeInternship?.duration}
        onClose={() => setActiveInternship(null)}
        closeLabel="Close internship certificate preview"
      />
    </section>
  );
}
