import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="content-section page-width">
      <h2>Selected projects</h2>
      <ul className="project-list">
        {projectsData.map((project, index) => (
          <li key={project.id}>
            <Link href={`/projects/${project.slug}`}>
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{project.title}</h3>
              <span className="project-type">{project.category}</span>
              <ArrowUpRight />
              <p>{project.listingSummary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
