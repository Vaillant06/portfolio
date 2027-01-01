import { useState } from "react";
import "./Navbar.css";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#internships", label: "Internships" },
  { href: "#certifications", label: "Certifications" },
  { href: "#leadership", label: "Leadership" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="portfolio-navbar-wrap">
      <nav className="container portfolio-navbar" aria-label="Primary navigation">
        <a href="#hero" className="navbar-brand-text" onClick={() => setMenuOpen(false)}>
          <span className="brand-dot" aria-hidden="true" />
          <span>Sreenath</span>
          <span className="font-mono-tech brand-tag">.dev</span>
        </a>

        <button
          type="button"
          className="navbar-toggle-btn d-lg-none"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
        </button>

        <ul className={`navbar-links ${menuOpen ? "is-open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar-link-item"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
