import { skills } from "@/content/portfolio";
import { Section, SectionHeading } from "./Section";

export function Skills() {
  return (
    <Section id="skills" className="bg-mist/50">
      <SectionHeading id="skills" eyebrow="Skills" title="Tools I work with" />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {skills.map((cat) => (
          <div key={cat.name} className="card p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide">{cat.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}