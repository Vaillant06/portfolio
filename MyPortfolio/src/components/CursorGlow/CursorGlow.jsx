import { useEffect, useState } from "react";
import "./CursorGlow.css";

/**
 * Subtle cursor-following radial spotlight for desktop pointers.
 */
export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -999, y: -999, visible: false });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isCoarsePointer) return undefined;

    let frameId = null;

    const handleMouseMove = (event) => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setPosition({ x: event.clientX, y: event.clientY, visible: true });
      });
    };

    const handleMouseLeave = () => {
      setPosition((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!position.visible) return null;

  return (
    <div
      className="cursor-glow"
      aria-hidden="true"
      style={{
        transform: `translate3d(${position.x - 240}px, ${position.y - 240}px, 0)`
      }}
    />
  );
}
