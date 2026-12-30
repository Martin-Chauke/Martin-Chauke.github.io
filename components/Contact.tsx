import { Mail } from "lucide-react";
import { contact, site, socials } from "@/content/portfolio";
import { ContactForm } from "./ContactForm";
import { Section, SectionHeading } from "./Section";
import { SocialIcon } from "./SocialIcon";

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading id="contact" eyebrow="Contact" title={contact.heading} intro={contact.text} />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <a href={`mailto:${site.email}`} className="btn btn-primary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            {site.email}
          </a>
          <ul className="mt-8 space-y-4">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.icon === "mail" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="card flex items-center gap-4 px-5 py-4 transition-colors hover:bg-mist"
                >
                  <SocialIcon name={s.icon} className="h-6 w-6 text-muted" />
                  <span>
                    <span className="block text-sm font-semibold">{s.label}</span>
                    <span className="block text-xs text-muted">{s.sublabel}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}