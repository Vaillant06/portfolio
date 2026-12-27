/**
 * Shared header block for portfolio sections.
 */
export default function SectionHeader({
  badge,
  icon,
  title,
  subtitle,
  centered = false
}) {
  return (
    <div className={centered ? "text-center mb-5" : "mb-5"}>
      <span className="section-label">
        {icon && <i className={`bi ${icon}`} aria-hidden="true" />}
        <span>{badge}</span>
      </span>
      <h2 className="section-heading">{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${centered ? "mx-auto" : ""} mb-0`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
