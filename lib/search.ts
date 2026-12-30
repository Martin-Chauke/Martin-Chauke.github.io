import {
  about,
  awards,
  certificates,
  education,
  experience,
  otherCertificates,
  projects,
  skills,
} from "@/content/portfolio";

export type SearchItem = {
  id: string;
  title: string;
  subtitle: string;
  section: string;
  href: string;
  haystack: string;
};

function item(
  id: string,
  title: string,
  subtitle: string,
  section: string,
  href: string,
  extra: readonly string[] = [],
): SearchItem {
  return {
    id,
    title,
    subtitle,
    section,
    href,
    haystack: [title, subtitle, section, ...extra].join(" ").toLowerCase(),
  };
}

export const searchIndex: SearchItem[] = [
  item("about", about.heading, "Who I am and what I work on", "About", "#about", about.paragraphs),
  ...education.map((e, i) =>
    item(`edu-${i}`, e.school, e.credential, "Education", "#education", [
      e.period,
      e.location,
      ...e.details,
      ...(e.coursework ?? []),
    ]),
  ),
  ...experience.map((e, i) =>
    item(`exp-${i}`, e.role, e.org, "Experience", "#experience", [
      e.period,
      e.location,
      ...e.bullets,
      ...e.tags,
    ]),
  ),
  ...skills.map((s, i) =>
    item(`skill-${i}`, s.name, s.items.join(", "), "Skills", "#skills", s.items),
  ),
  ...projects.map((p, i) =>
    item(`proj-${i}`, p.title, p.description, "Projects", "#projects", [
      p.period,
      ...p.bullets,
      ...p.tags,
      p.badge ?? "",
    ]),
  ),
  ...certificates.map((c, i) =>
    item(`cert-${i}`, c.title, c.issuer, "Certificates", "#certificates", [c.date ?? ""]),
  ),
  ...otherCertificates.map((c, i) =>
    item(`othercert-${i}`, c.title, c.issuer, "Certificates", "#certificates", [
      c.date ?? "",
      c.note ?? "",
    ]),
  ),
  ...awards.map((a, i) =>
    item(`award-${i}`, a.title, a.issuer, "Awards", "#certificates", [a.date]),
  ),
  item("contact", "Contact", "Email, LinkedIn and GitHub", "Contact", "#contact"),
];

export function search(query: string): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return searchIndex.slice(0, 8);
  const terms = q.split(/\s+/);
  return searchIndex
    .map((it) => {
      let score = 0;
      for (const t of terms) {
        if (it.title.toLowerCase().includes(t)) score += 3;
        else if (it.subtitle.toLowerCase().includes(t)) score += 2;
        else if (it.haystack.includes(t)) score += 1;
        else return null;
      }
      return { it, score };
    })
    .filter((x): x is { it: SearchItem; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.it);
}