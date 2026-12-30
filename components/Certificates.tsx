import { Award, BadgeCheck, ScrollText, Trophy } from "lucide-react";
import {
  awards,
  certificates,
  otherCertificates,
  type Certificate,
} from "@/content/portfolio";
import { Section, SectionHeading } from "./Section";

function CertCard({ c }: { c: Certificate }) {
  return (
    <div className="card flex flex-col p-5">
      <Award className="h-6 w-6 text-muted" aria-hidden="true" />
      <h4 className="mt-3 text-base font-bold leading-snug">{c.title}</h4>
      <p className="mt-2 text-sm text-muted">{c.issuer}</p>
      {c.note && <p className="mt-2 text-xs text-faint">{c.note}</p>}
      {c.date && <p className="chip mt-4 self-start">{c.date}</p>}
    </div>
  );
}

export function Certificates() {
  return (
    <Section id="certificates" className="bg-mist/50">
      <SectionHeading
        id="certificates"
        eyebrow="Certificates"
        title="Certificates & awards"
        intro="Credentials and recognitions, verified against my official transcript and certificate record."
      />

      <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
        Certificates
      </h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => (
          <CertCard key={c.title} c={c} />
        ))}
      </div>

      <h3 className="mb-4 mt-12 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
        <ScrollText className="h-4 w-4" aria-hidden="true" />
        Other certificates
      </h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherCertificates.map((c) => (
          <CertCard key={c.title} c={c} />
        ))}
      </div>

      <h3 className="mb-4 mt-12 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
        <Trophy className="h-4 w-4" aria-hidden="true" />
        Awards & recognition
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2">
        {awards.map((a) => (
          <li key={a.title} className="card flex items-start gap-3 p-5">
            <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-bold leading-snug">{a.title}</h4>
              <p className="mt-1 text-sm text-muted">{a.issuer}</p>
              <p className="mt-2 text-xs text-faint">{a.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}