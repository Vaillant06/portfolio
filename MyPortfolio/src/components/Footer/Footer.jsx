import { footerData } from "../../constants/portfolioData";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="portfolio-footer text-center">
      <ScrollReveal yOffset={16} duration={0.85} className="container">
        <p className="font-mono-tech portfolio-footer-text mb-0">
          {footerData.text}
        </p>
      </ScrollReveal>
    </footer>
  );
}
