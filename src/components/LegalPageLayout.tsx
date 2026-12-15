import Link from "next/link";

interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPageLayout({
  eyebrow,
  title,
  lastUpdated,
  intro,
  sections,
}: LegalPageLayoutProps) {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16 lg:px-12 lg:py-24">
      <header className="border-b border-hairline pb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Last Updated: {lastUpdated}
        </p>
        <p className="mt-6 text-base leading-relaxed text-ink/85">{intro}</p>
      </header>

      <div className="mt-12 space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-2xl font-semibold text-ink">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink/80">
              {section.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8 text-xs text-muted">
        <span>Questions? Reach our Paris &amp; Grasse concierge at concierge@galderi.com</span>
        <Link
          href="/"
          className="font-semibold uppercase tracking-[0.16em] text-espresso hover:text-ink"
        >
          ← Return to Maison
        </Link>
      </footer>
    </article>
  );
}
