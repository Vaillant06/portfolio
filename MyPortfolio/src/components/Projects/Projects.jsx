import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import projectContent from "../../constants/ProjectContent";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import SectionHeader from "../SectionHeader/SectionHeader";
import ProjectCard from "../ProjectCard/ProjectCard";
import ProjectDetail from "../ProjectDetail/ProjectDetail";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const detailRef = useRef(null);

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 120);
  };

  return (
    <section id="projects" className="portfolio-section">
      <ScrollReveal className="container">
        <SectionHeader
          badge="Projects"
          icon="bi-kanban"
          title="Featured Work"
          subtitle="Select View on any project card to inspect implementation details, tech stack, and screenshots."
        />

        <div className="row g-4">
          {projectContent.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={index * 0.06}
              isActive={selectedProject?.id === project.id}
              onView={() => handleViewProject(project)}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {selectedProject && (
            <ProjectDetail
              key={selectedProject.id}
              project={selectedProject}
              refProp={detailRef}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </ScrollReveal>
    </section>
  );
}
