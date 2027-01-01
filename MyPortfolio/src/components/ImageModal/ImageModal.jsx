import { useEffect } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import "./ImageModal.css";

/**
 * Reusable light modal for enlarged certificate and document previews.
 * Closes via top-right close button, Escape key, or clicking outside the dialog.
 */
export default function ImageModal({
  isOpen,
  image,
  imageAlt,
  title,
  subtitle,
  onClose,
  closeLabel = "Close enlarged preview"
}) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          className="light-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="light-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <Motion.div
            className="light-modal-dialog"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="light-modal-header">
              <div>
                {subtitle && (
                  <span className="font-mono-tech light-modal-subtitle">
                    {subtitle}
                  </span>
                )}
                <h3 id="light-modal-title" className="light-modal-title mb-0">
                  {title}
                </h3>
              </div>

              <button
                type="button"
                className="light-modal-close-btn"
                onClick={onClose}
                aria-label={closeLabel}
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>

            <div className="light-modal-image-wrap">
              <img src={image} alt={imageAlt} className="light-modal-image" />
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
