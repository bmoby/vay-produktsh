import ContactForm from "@/components/contact-form";

export default function FormPage() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[var(--surface)] px-6 py-8 shadow-[0_24px_60px_rgba(88,61,25,0.14)] backdrop-blur md:px-8 md:py-10">
      <div className="pointer-events-none absolute -right-12 top-0 h-56 w-56 rounded-full bg-[rgba(239,122,83,0.16)] blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-0 h-48 w-48 rounded-full bg-[rgba(47,159,147,0.14)] blur-3xl" />
      <div className="relative grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
        <div>
          <p className="inline-flex rounded-full border border-white/80 bg-white/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.32em] text-[var(--ink-muted)]">
            Contact Form
          </p>
          <h1 className="mt-6 max-w-xl font-display text-5xl leading-[0.94] tracking-tight text-[var(--ink)] sm:text-6xl">
            A form page that stays colorful without losing clarity.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--ink-muted)]">
            The inputs use warm surfaces and clearer focus states, while the
            page keeps the same bright visual tone as the rest of the website.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            <div className="rounded-[1.5rem] border border-white/70 bg-white/70 p-5">
              <p className="text-sm font-semibold text-[var(--ink)]">
                Auto-save
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
                Text stays in the browser while you type.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/70 bg-white/70 p-5">
              <p className="text-sm font-semibold text-[var(--ink)]">
                Better focus
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
                Active fields now stand out immediately.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/70 bg-white/70 p-5">
              <p className="text-sm font-semibold text-[var(--ink)]">
                Same palette
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
                The form matches the header and page cards.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-white/80 bg-[rgba(255,255,255,0.82)] p-6 shadow-[0_24px_50px_rgba(88,61,25,0.12)] sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
