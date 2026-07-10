"use client";

import ProjectCard from "@/components/ProjectCard";
import { ProjectData } from "@/types";
import ScrollReveal from "./ScrollReveal";

interface ProjectsSectionProps {
  projects: ProjectData[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects"
      aria-label="Featured Projects section"
      className="py-20 px-8">
      <ScrollReveal>
        <h2 className="text-4xl font-semibold mb-12">Featured Projects</h2>
      </ScrollReveal>
      <div className="grid grid-cols-1 gap-6">
        {projects.map((project, index) => (
          <ScrollReveal key={project.slug} delay={index * 100}>
            <ProjectCard
              project={project}
            />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
