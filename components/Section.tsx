export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 id={`${id}-heading`} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-base text-muted">{intro}</p>}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-24 py-16 sm:py-20 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}