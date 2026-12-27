import { motion as Motion, useReducedMotion } from "framer-motion";

/**
 * Scroll-triggered entrance wrapper using Framer Motion.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  duration = 1.1,
  yOffset = 36,
  amount = 0.08,
  className = ""
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </Motion.div>
  );
}
