import { leadershipData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import ImageCarousel from "../ImageCarousel/ImageCarousel";
import "./Leadership.css";

export default function Leadership() {
  return (
    <section id="leadership" className="portfolio-section">
      <ScrollReveal className="container">
        <SectionHeader
          badge="Leadership & Volunteering"
          icon="bi-people"
          title="Community & Club Involvement"
          subtitle="Leading technical peer initiatives and contributing to social outreach programs on campus and beyond."
        />

        <div className="row g-4 align-items-center">
          {/* Left: Carousel of images */}
          <div className="col-lg-6">
            <ScrollReveal delay={0.08} yOffset={24}>
              <div className="bento-card leadership-carousel-card">
                <ImageCarousel
                  images={leadershipData.images}
                  label="Leadership and YRC volunteer activities"
                  aspectRatio="4 / 3"
                  autoPlayMs={4000}
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Roles */}
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-4">
              {leadershipData.roles.map((role, idx) => (
                <ScrollReveal key={role.id} delay={0.12 + idx * 0.08} yOffset={24}>
                  <article className="bento-card leadership-role-card">
                    <div className="d-flex align-items-start gap-3">
                      <span className="bento-icon-badge">
                        <i className={`bi ${role.icon}`} aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono-tech leadership-org">
                          {role.organization}
                        </span>
                        <h3 className="leadership-role-title mt-1 mb-2">
                          {role.title}
                        </h3>
                        <p className="leadership-role-desc mb-0">
                          {role.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
