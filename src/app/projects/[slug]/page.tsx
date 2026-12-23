import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) notFound();

  return {
    title: `${project.title} — Case Study | Nguyen Thi Anh Vy`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.shortDescription,
    },
  };
}

const resources = [
  ["github", "GitHub"],
  ["figma", "Figma prototype"],
  ["video", "Watch demo"],
  ["demo", "Research materials"],
] as const;

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projectsData.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = projectsData[index];
  const previous = projectsData[index - 1];
  const next = projectsData[index + 1];

  return (
    <main className="case page-width">
      <Link className="back-link" href="/#projects"><ArrowLeft size={18} /> All projects</Link>
      <h1>{project.title}</h1>
      <p className="case-meta">{project.subtitle} · {project.period || project.year}</p>
      <div className="actions">
        {resources.map(([key, label]) => project.links[key] && (
          <a className="pill" key={key} href={project.links[key]} target="_blank" rel="noopener noreferrer">
            {label} <ArrowUpRight />
          </a>
        ))}
      </div>

      <section className="case-section">
        <h2>Overview</h2>
        <div className="prose">
          <p>{project.fullOverview}</p>
          <p>{project.purpose}</p>
          {project.award && <p><strong>{project.award.rank}</strong> · {project.award.name}, {project.award.year}</p>}
        </div>
      </section>
      <section className="case-section">
        <h2>My role</h2>
        <div className="prose">
          <p><strong>{project.role}</strong></p>
          <ul>{project.myContributions.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="case-section">
        <h2>What I learned</h2>
        <div className="prose">
          <ul>{project.keyLearnings.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="case-section">
        <h2>Tools &amp; skills</h2>
        <p className="prose">{project.technologies.map(tech => tech.name).join(" · ")}</p>
      </section>

      <nav className="case-nav" aria-label="Other projects">
        {previous && (
          <Link href={`/projects/${previous.slug}`}><ArrowLeft size={18} /> {previous.title}</Link>
        )}
        {next && (
          <Link className="ml-auto text-right" href={`/projects/${next.slug}`}>{next.title} <ArrowRight size={18} /></Link>
        )}
      </nav>
    </main>
  );
}
