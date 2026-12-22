import Link from "next/link";
import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <article className="relative bg-dot-grid">
      <div className="mx-auto max-w-3xl px-6 pt-32 pb-24 lg:px-8">
        <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary-light">
          Legal
        </span>
        <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
        <div className="mt-8 text-lg leading-relaxed text-muted">{intro}</div>

        <nav aria-label="On this page" className="mt-10 rounded-2xl border border-border bg-surface/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-white">On this page</p>
          <ol className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="transition-colors hover:text-primary-light">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-12">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="text-2xl font-semibold tracking-tight">
                <span className="text-primary-light">{i + 1}.</span> {s.title}
              </h2>
              <div className="legal-body mt-4 space-y-4 leading-relaxed text-muted">{s.body}</div>
            </section>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-surface/60 p-6 text-muted">
          Questions about this page? Send us a message through the{" "}
          <Link href="/#contact" className="font-medium text-primary-light underline underline-offset-4">
            contact form
          </Link>{" "}
          and we&apos;ll reply within 24 hours.
        </div>
      </div>
    </article>
  );
}
