import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { aboutData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import "./About.css";

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const phrases = aboutData.typedPhrases;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const currentPhrase = phrases[phraseIndex];

    let timeoutMs = isDeleting ? 34 : 58;
    if (!isDeleting && charCount === currentPhrase.length) {
      timeoutMs = 1700;
    } else if (isDeleting && charCount === 0) {
      timeoutMs = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charCount < currentPhrase.length) {
        setCharCount((prev) => prev + 1);
      } else if (!isDeleting && charCount === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex, phrases, prefersReducedMotion]);

  const typedText = prefersReducedMotion
    ? phrases[0]
    : phrases[phraseIndex].slice(0, charCount);

  return (
    <section id="about" className="portfolio-section">
      <ScrollReveal className="container">
        <SectionHeader
          badge="About Me"
          icon="bi-person-badge"
          title="Background & Engineering Focus"
          subtitle="Grounded in computer science fundamentals and focused on shipping dependable full-stack and AI-enabled software."
        />

        <ScrollReveal delay={0.08} yOffset={24}>
          <div className="bento-card about-terminal-card mb-4">
            <div className="about-terminal-bar">
              <span className="terminal-prompt font-mono-tech">sreenath@portfolio:~$</span>
              <span className="font-mono-tech about-typed-text">
                {typedText}
                <span className="about-cursor" aria-hidden="true" />
              </span>
            </div>
          </div>
        </ScrollReveal>

        <div className="row g-4">
          {aboutData.highlights.map((item, idx) => (
            <div
              key={item.id}
              className={idx < 2 ? "col-lg-6" : "col-lg-4 col-md-6"}
            >
              <ScrollReveal delay={0.06 * (idx + 1)} yOffset={24} className="h-100">
                <article className="bento-card about-bento-card h-100">
                  <div className="bento-icon-badge mb-3">
                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                  </div>
                  <h3 className="about-card-title">{item.title}</h3>
                  <p className="about-card-text mb-0">{item.text}</p>
                </article>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
