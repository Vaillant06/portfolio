import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import "./ImageCarousel.css";

/**
 * Reusable image carousel with smooth transitions, hover zoom, and Bootstrap Icon controls.
 */
export default function ImageCarousel({
  images = [],
  label = "Showcase images",
  aspectRatio = "16 / 10",
  autoPlayMs = 4500
}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const normalizedImages = images.map((item, idx) =>
    typeof item === "string"
      ? { src: item, alt: `${label} slide ${idx + 1}` }
      : item
  );

  const count = normalizedImages.length;
  const activeIndex = count > 0 ? index % count : 0;

  useEffect(() => {
    if (count <= 1 || isPaused || !autoPlayMs) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [count, isPaused, autoPlayMs]);

  if (count === 0) return null;

  const current = normalizedImages[activeIndex];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % count);
  };

  return (
    <div
      className="image-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="image-carousel-frame" style={{ aspectRatio }}>
        <AnimatePresence mode="wait">
          <Motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="image-carousel-img"
            initial={{ opacity: 0.25, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              className="carousel-nav-btn carousel-nav-prev"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-nav-btn carousel-nav-next"
              onClick={handleNext}
              aria-label="Next image"
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>

            <span className="carousel-counter font-mono-tech">
              {activeIndex + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="carousel-dots" role="tablist" aria-label="Slide indicators">
          {normalizedImages.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`View slide ${i + 1}`}
              className={`carousel-dot ${i === activeIndex ? "active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
