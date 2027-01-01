import { motion as Motion, useReducedMotion } from "framer-motion";
import { heroData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import "./Hero.css";

const floatingIcons = [
  { icon: "bi-filetype-py", top: "18%", left: "8%", duration: 7.5 },
  { icon: "bi-filetype-jsx", top: "74%", left: "12%", duration: 8.5 },
  { icon: "bi-database", top: "22%", right: "9%", duration: 9 },
  { icon: "bi-box-seam", top: "78%", right: "10%", duration: 8 },
  { icon: "bi-git", top: "48%", left: "4%", duration: 9.5 }
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const textTransition = (delay = 0) => ({
    duration: prefersReducedMotion ? 0 : 0.95,
    delay: prefersReducedMotion ? 0 : delay,
    ease: [0.22, 1, 0.36, 1]
  });

  return (
    <section id="hero" className="hero-section d-flex align-items-center">
      <div className="hero-floating-layer" aria-hidden="true">
        {floatingIcons.map((item, idx) => (
          <Motion.div
            key={item.icon}
            className="hero-floating-badge"
            style={{
              top: item.top,
              left: item.left,
              right: item.right
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                    opacity: [0.16, 0.28, 0.16]
                  }
            }
            transition={{
              duration: item.duration,
              delay: idx * 0.4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <i className={`bi ${item.icon}`} />
          </Motion.div>
        ))}
      </div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <ScrollReveal yOffset={32}>
          <div className="row align-items-center gy-5">
          {/* Left: Welcome message */}
          <div className="col-lg-7 text-center text-lg-start">
            <Motion.span
              className="section-label mb-3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.05)}
            >
              <i className="bi bi-stars" aria-hidden="true" />
              <span>{heroData.greeting}</span>
            </Motion.span>

            <Motion.h1
              className="hero-title mt-3 mb-3"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.15)}
            >
              I am <span className="hero-name-highlight">Sreenath</span>{" "}
              <span role="img" aria-label="orange heart">
                {heroData.emoji}
              </span>
            </Motion.h1>

            <Motion.p
              className="hero-tagline mb-4 mx-auto mx-lg-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.26)}
            >
              {heroData.tagline}
            </Motion.p>

            <Motion.div
              className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={textTransition(0.36)}
            >
              <a
                href={heroData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
              >
                <i className="bi bi-file-earmark-arrow-down" aria-hidden="true" />
                <span>Resume</span>
              </a>

              <a href="#about" className="btn-outline-subtle">
                <span>Let's Explore</span>
                <i className="bi bi-arrow-down-right-square-fill fs-5" aria-hidden="true" />
              </a>
            </Motion.div>

            {heroData.location && (
              <Motion.div
                className="hero-location d-inline-flex align-items-center justify-content-center justify-content-lg-start gap-2 mt-4"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={textTransition(0.44)}
              >
                <i
                  className="bi bi-geo-alt-fill hero-location-icon"
                  aria-hidden="true"
                />
                <span className="font-mono-tech">{heroData.location}</span>
              </Motion.div>
            )}
          </div>

          {/* Right: User Image */}
          <div className="col-lg-5 d-flex justify-content-center justify-content-lg-end">
            <Motion.div
              className="hero-image-frame bento-card"
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={textTransition(0.25)}
            >
              <div className="hero-image-inner">
                <img
                  src={heroData.image}
                  alt="Sreenath portrait"
                  className="hero-portrait"
                />
              </div>
            </Motion.div>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
