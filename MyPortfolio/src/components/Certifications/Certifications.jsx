import { useState } from "react";
import { certificationsData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import ImageModal from "../ImageModal/ImageModal";
import "./Certifications.css";

/**
 * Displays certifications in a 3-column bento grid with a light modal preview on image click.
 */
export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certifications" className="portfolio-section">
      <ScrollReveal className="container">
        <SectionHeader
          badge="Certifications"
          icon="bi-patch-check"
          title="Certifications & Recognition"
          subtitle="Verified technical coursework, memberships, and competition recognitions. Click any certificate to enlarge."
        />

        <div className="row g-4">
          {certificationsData.map((cert, index) => (
            <div key={cert.id} className="col-lg-4 col-md-6">
              <ScrollReveal delay={index * 0.06} yOffset={24} className="h-100">
                <article className="bento-card certification-card h-100">
                  <button
                    type="button"
                    className="certification-image-btn"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`View enlarged certificate for ${cert.name}`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.imageAlt}
                      className="certification-image"
                      loading="lazy"
                    />
                    <span className="certification-zoom-hint" aria-hidden="true">
                      <i className="bi bi-arrows-angle-expand" />
                    </span>
                  </button>

                  <div className="certification-body">
                    <span className="font-mono-tech certification-issuer">
                      {cert.issuer}
                    </span>
                    <h3 className="certification-name mb-0">{cert.name}</h3>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ImageModal
        isOpen={Boolean(activeCert)}
        image={activeCert?.image}
        imageAlt={activeCert?.imageAlt}
        title={activeCert?.name ?? ""}
        subtitle={activeCert?.issuer}
        onClose={() => setActiveCert(null)}
        closeLabel="Close certificate preview"
      />
    </section>
  );
}
