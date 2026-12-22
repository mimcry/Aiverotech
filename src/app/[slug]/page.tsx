import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteUrl } from "@/lib/site";
import { getSolution, solutions } from "@/lib/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  if (!solution) return {};
  const { title, description, slug } = solution;
  return {
    title,
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: `${title} | AiveroTech`,
      description,
      url: `/${slug}`,
      siteName: "AiveroTech",
      locale: "en_US",
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | AiveroTech`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function SolutionPage({ params }: Props) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();

  const url = `${siteUrl}/${solution.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: solution.title,
        description: solution.description,
        url,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: ["United States", "Nepal", "Worldwide"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: solution.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: solution.faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="relative overflow-hidden bg-dot-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 -right-32 h-160 w-160 rounded-full bg-accent opacity-25 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex gap-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-slate-200">
                {solution.name}
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {solution.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{solution.intro}</p>
          <Link
            href="/#contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent"
          >
            Book a Free Call
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
            {solution.featuresHeading}
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {solution.features.map((f) => (
              <li key={f.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
                <Check size={22} className="mt-0.5 flex-none text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
          {solution.stepsHeading}
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solution.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2.5 border-t-2 border-primary-light pt-5">
              <span className="font-mono text-sm text-primary-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-bold text-white">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-300">{s.body}</p>
            </li>
          ))}
        </ol>

        {solution.example && (
          <div className="mt-16 rounded-2xl border border-white/10 bg-surface p-7 sm:p-10">
            <span className="text-sm font-bold uppercase tracking-[0.08em] text-primary-light">Our work</span>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{solution.example.heading}</h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">{solution.example.body}</p>
            <a
              href={solution.example.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1 text-[15px] font-semibold text-primary-light hover:text-white"
            >
              {solution.example.link.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        )}
      </section>

      <section className="bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Common questions</h2>
          <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {solution.faqs.map(({ q, a }) => (
              <div key={q} className="border-t border-slate-200 pt-6">
                <h3 className="text-[19px] font-bold leading-snug">{q}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-primary p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Want to see how it would work for you?
            </h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-orange-50">
              Book a free call. Tell us one task that eats your time, and we&apos;ll map how to
              automate it.
            </p>
          </div>
          <Link
            href="/#contact"
            className="group inline-flex flex-none items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-background"
          >
            Book a Free Call
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <h2 className="mt-14 text-lg font-semibold text-white">Related</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {solution.related.map((slug) => {
            const r = getSolution(slug);
            return (
              r && (
                <li key={slug}>
                  <Link
                    href={`/${slug}`}
                    className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-primary-light hover:text-primary-light"
                  >
                    {r.title}
                  </Link>
                </li>
              )
            );
          })}
        </ul>
      </section>
    </>
  );
}
