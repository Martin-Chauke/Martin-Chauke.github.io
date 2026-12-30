import Image from "next/image";
import { ArrowUpRight, ImagePlus, Trophy } from "lucide-react";
import { projects, type Project } from "@/content/portfolio";
import { Section, SectionHeading } from "./Section";

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        className="aspect-[16/9] w-full border-b border-line object-cover"
      />
    );
  }
  return (
    <div
      className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 border-b border-dashed border-line bg-mist px-6 text-center"
      role="img"
      aria-label={`${project.placeholder?.label}: ${project.placeholder?.hint}`}
    >
      <ImagePlus className="h-8 w-8 text-faint" aria-hidden="true" />
      <p className="text-sm font-semibold text-muted">{project.placeholder?.label}</p>
      <p className="text-xs text-faint">{project.placeholder?.hint}</p>
    </div>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        id="projects"
        eyebrow="Projects"
        title="Things I've built"
        intro="A selection of products, models and experiments — from fleet operations to medical imaging."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="card flex flex-col overflow-hidden">
            <ProjectVisual project={p} />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="chip whitespace-nowrap">{p.period}</p>
              </div>
              {p.badge && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  {p.badge}
                </p>
              )}
              <p className="mt-3 text-sm text-muted">{p.description}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
                {p.bullets.map((b) => (
                  <li key={b.slice(0, 32)}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                >
                  Visit project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}