import { motion as Motion, useReducedMotion } from "framer-motion";
import { skillCategories } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import "./Skills.css";

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="portfolio-section">
      <ScrollReveal className="container">
        <SectionHeader
          badge="Skills"
          icon="bi-wrench-adjustable-circle"
          title="Technical Toolkit"
          subtitle="Languages, frameworks, databases, and engineering workflows I am comfortable working with..."
        />

        <div className="row g-4">
          {skillCategories.map((category, catIndex) => (
            <div key={category.id} className={category.spanClass}>
              <ScrollReveal delay={catIndex * 0.06} yOffset={24} className="h-100">
                <div className="bento-card skill-category-card h-100">
                  <div className="skill-category-header">
                    <span className="bento-icon-badge bento-icon-badge--sm">
                      <i className={`bi ${category.icon}`} aria-hidden="true" />
                    </span>
                    <h3 className="skill-category-title mb-0">{category.title}</h3>
                  </div>

                  <div className="skill-badges-grid">
                    {category.items.map((skill, idx) => (
                      <Motion.span
                        key={skill.name}
                        className="skill-badge font-mono-tech"
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 10 }
                        }
                        whileInView={
                          prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                        }
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.35,
                          delay: prefersReducedMotion ? 0 : idx * 0.05,
                          ease: "easeOut"
                        }}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      >
                        <i
                          className={`bi ${skill.icon} skill-badge-icon`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </Motion.span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
