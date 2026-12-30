import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/content/portfolio";
import { Section, SectionHeading } from "./Section";

export function Education() {
  return (
    <Section id="education" className="bg-mist/50">
      <SectionHeading id="education" eyebrow="Education" title="Where I studied" />
      <ol className="space-y-6">
        {education.map((e) => (
          <li key={e.school} className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-1 rounded-full bg-mist p-2">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{e.school}</h3>
                  <p className="mt-1 text-sm font-medium text-muted">{e.credential}</p>
                </div>
              </div>
              <p className="chip whitespace-nowrap">{e.period}</p>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-faint">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {e.location}
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted">
              {e.details.map((d) => (
                <li key={d.slice(0, 32)}>{d}</li>
              ))}
            </ul>
            {e.coursework && (
              <div className="mt-4 flex flex-wrap gap-2">
                {e.coursework.map((c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}