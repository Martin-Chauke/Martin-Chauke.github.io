import { Briefcase, ExternalLink, MapPin } from "lucide-react";
import { experience } from "@/content/portfolio";
import { Section, SectionHeading } from "./Section";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading id="experience" eyebrow="Experience" title="Where I've worked" />
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
        {experience.map((e) => (
          <li key={`${e.org}-${e.period}`} className="relative">
            <span
              className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-paper bg-ink sm:-left-[39px]"
              aria-hidden="true"
            />
            <article className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-1 rounded-full bg-mist p-2">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{e.role}</h3>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {e.href ? (
                        <a
                          href={e.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-ink hover:underline"
                        >
                          {e.org}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        e.org
                      )}
                    </p>
                  </div>
                </div>
                <p className="chip whitespace-nowrap">{e.period}</p>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-faint">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {e.location}
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted">
                {e.bullets.map((b) => (
                  <li key={b.slice(0, 32)}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}