import { contactData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="portfolio-section contact-section">
      <div className="container">
        <ScrollReveal>
          <div className="bento-card contact-card text-center mx-auto">
            <SectionHeader
              badge="Contact"
              icon="bi-send"
              title="Let's Connect"
              subtitle={contactData.message}
              centered
            />

            <div className="d-flex flex-wrap justify-content-center gap-3 mt-2">
              {contactData.links.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={idx === 0 ? "btn-cta contact-btn" : "btn-outline-subtle contact-btn"}
                >
                  <i className={`bi ${item.icon}`} aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>

            <p className="font-mono-tech contact-email-hint mb-0 mt-4">
              {contactData.links[0].value}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
