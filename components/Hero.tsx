import Image from "next/image";
import { Download, User } from "lucide-react";
import { hero, socials } from "@/content/portfolio";
import { SocialIcon } from "./SocialIcon";

export function Hero() {
  return (
    <section id="home" className="scroll-mt-24 pb-16 pt-28 sm:pt-32">
      <div className="container-page">
        <div className="flex flex-col items-center gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl xl:text-7xl">
              {hero.name}
            </h1>
            <p className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{hero.headline}</p>
            <p className="mt-4 max-w-xl text-lg text-muted">{hero.intro}</p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={hero.primaryCta.href} download className="btn btn-primary w-full sm:w-auto">
                <Download className="h-4 w-4" aria-hidden="true" />
                {hero.primaryCta.label}
              </a>
              <a href={hero.secondaryCta.href} className="btn btn-secondary w-full sm:w-auto">
                <User className="h-4 w-4" aria-hidden="true" />
                {hero.secondaryCta.label}
              </a>
            </div>

            <div className="mt-10 hidden w-full max-w-md grid-cols-3 gap-4 lg:grid">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.icon === "mail" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="card flex flex-col items-center gap-1 px-3 py-4 transition-colors hover:bg-mist"
                >
                  <SocialIcon name={s.icon} className="h-6 w-6 text-muted" />
                  <span className="text-sm font-semibold">{s.label}</span>
                  <span className="text-xs text-muted">{s.sublabel}</span>
                </a>
              ))}
            </div>

            <div className="mt-8 flex gap-6 lg:hidden">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.icon === "mail" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  aria-label={`${s.label} — ${s.sublabel}`}
                  className="text-muted hover:text-ink"
                >
                  <SocialIcon name={s.icon} className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              width={hero.portrait.width}
              height={hero.portrait.height}
              priority
              className="h-56 w-56 rounded-full border border-line object-cover object-top sm:h-72 sm:w-72 lg:h-96 lg:w-96"
            />
          </div>
        </div>
      </div>
    </section>
  );
}