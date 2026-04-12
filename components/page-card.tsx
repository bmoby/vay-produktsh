import Link from "next/link";

type PageCardProps = {
  label: string;
  title: string;
  description: string;
  buttonHref: string;
  buttonText: string;
  secondaryButtonHref?: string;
  secondaryButtonText?: string;
  thirdButtonHref?: string;
  thirdButtonText?: string;
  tags: string[];
  panelLabel: string;
  panelTitle: string;
  panelDescription: string;
  buttonVariant?: "primary" | "secondary";
};

export default function PageCard({
  label,
  title,
  description,
  buttonHref,
  buttonText,
  secondaryButtonHref,
  secondaryButtonText,
  thirdButtonHref,
  thirdButtonText,
  tags,
  panelLabel,
  panelTitle,
  panelDescription,
  buttonVariant = "primary",
}: PageCardProps) {
  // Swap only the button treatment so the page content can stay reusable.
  const buttonClassName =
    buttonVariant === "primary"
      ? "inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent-coral),var(--accent-sun))] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_36px_rgba(239,122,83,0.28)] transition duration-200 hover:-translate-y-0.5"
      : "inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white/75 px-6 py-3 text-sm font-semibold text-[var(--ink)] transition duration-200 hover:-translate-y-0.5 hover:bg-white";

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[var(--surface)] px-6 py-8 shadow-[0_24px_60px_rgba(88,61,25,0.14)] backdrop-blur md:px-8 md:py-10">
      <div className="pointer-events-none absolute -left-16 top-10 h-44 w-44 rounded-full bg-[rgba(244,182,61,0.26)] blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[rgba(47,159,147,0.18)] blur-3xl" />
      <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] lg:items-end">
        <div>
          <p className="inline-flex rounded-full border border-white/80 bg-white/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.32em] text-[var(--ink-muted)]">
            {label}
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.92] tracking-tight text-[var(--ink)] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--ink-muted)]">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={buttonHref} className={buttonClassName}>
              {buttonText}
            </Link>
            {secondaryButtonHref && secondaryButtonText ? (
              <Link
                href={secondaryButtonHref}
                className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white/75 px-6 py-3 text-sm font-semibold text-[var(--ink)] transition duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                {secondaryButtonText}
              </Link>
            ) : null}
            {thirdButtonHref && thirdButtonText ? (
              <Link
                href={thirdButtonHref}
                className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white/75 px-6 py-3 text-sm font-semibold text-[var(--ink)] transition duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                {thirdButtonText}
              </Link>
            ) : null}
            <span className="inline-flex items-center rounded-full border border-white/70 bg-white/60 px-4 py-3 text-sm text-[var(--ink-muted)]">
              Playful palette with strong contrast
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[var(--ink)] shadow-[0_10px_24px_rgba(255,255,255,0.45)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Decorative panel with the color story for the current page. */}
        <aside className="rounded-[1.75rem] bg-[linear-gradient(160deg,#15343d_0%,#1e5b62_58%,#2f9f93_100%)] p-6 text-white shadow-[0_24px_50px_rgba(24,54,63,0.26)]">
          <p className="text-[11px] font-mono uppercase tracking-[0.32em] text-white/70">
            {panelLabel}
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight">
            {panelTitle}
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/78">
            {panelDescription}
          </p>

          <div className="mt-6 grid gap-3">
            {[
              ["Saffron glow", "bg-[var(--accent-sun)]"],
              ["Coral spark", "bg-[var(--accent-coral)]"],
              ["Lagoon balance", "bg-[var(--accent-lagoon)]"],
            ].map(([name, colorClassName]) => (
              <div
                key={name}
                className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3"
              >
                <span
                  className={`h-4 w-4 rounded-full ${colorClassName}`}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-white">{name}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
