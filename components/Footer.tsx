import { footer, nav, site, socials } from "@/content/portfolio";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-mist/50">
      <div className="container-page flex flex-col gap-8 py-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold">{site.logo}</p>
            <p className="mt-1 text-sm text-muted">{footer.tagline}</p>
          </div>
          <div className="flex gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.icon === "mail" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                aria-label={s.label}
                className="text-muted hover:text-ink"
              >
                <SocialIcon name={s.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-muted hover:text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-xs text-faint">{footer.copyright}</p>
      </div>
    </footer>
  );
}