import { educationData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="portfolio-section">
      <ScrollReveal className="container">
        <SectionHeader
          badge="Education"
          icon="bi-mortarboard"
          title="Academic Background"
          subtitle="Consistent academic excellence paired with athletic leadership and merit recognition."
        />

        <div className="row g-4">
          {educationData.map((edu, index) => (
            <div key={edu.id} className="col-lg-4 col-md-6">
              <ScrollReveal delay={index * 0.08} yOffset={24} className="h-100">
                <article className="bento-card education-card h-100">
                  <div className="education-card-top">
                    <span className="bento-icon-badge">
                      <i className={`bi ${edu.icon}`} aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech education-period">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="education-level">{edu.level}</h3>
                  <p className="education-institution">{edu.institution}</p>

                  <div className="education-score-pill font-mono-tech">
                    <span className="score-label">{edu.scoreLabel}:</span>
                    <span className="score-value">{edu.scoreValue}</span>
                  </div>

                  <p className="education-achievement mb-0">
                    <i
                      className="bi bi-check2-circle me-2 text-accent"
                      aria-hidden="true"
                    />
                    <span>{edu.achievement}</span>
                  </p>
                </article>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
