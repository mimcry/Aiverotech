import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  const { title, description, slug, shots } = study;
  return {
    title,
    description,
    alternates: { canonical: `/case-studies/${slug}` },
    openGraph: {
      title: `${title} | AiveroTech`,
      description,
      url: `/case-studies/${slug}`,
      siteName: "AiveroTech",
      locale: "en_US",
      type: "article",
      images: [shots[0].src],
    },
    twitter: { card: "summary_large_image", title: `${title} | AiveroTech`, description, images: [shots[0].src] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const [mainShot, ...otherShots] = study.shots;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Case Studies", href: "/case-studies" },
    { name: study.name, href: `/case-studies/${study.slug}` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteUrl}${c.href}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="bg-dot-grid">
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-20 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-2 text-sm text-slate-400">
              {crumbs.slice(0, -1).map((c) => (
                <li key={c.href} className="flex gap-2">
                  <Link href={c.href} className="transition-colors hover:text-white">
                    {c.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
              <li aria-current="page" className="text-slate-200">
                {study.name}
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {study.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{study.intro}</p>
          <a
            href={study.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1 text-base font-semibold text-primary-light hover:text-white"
          >
            {study.link.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <dl className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
            {study.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-slate-400">{f.label}</dt>
                <dd className="mt-1 text-base font-semibold text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
          <Figure shot={mainShot} priority />
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">What was needed</h2>
            {study.problem.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
          </div>

          <h2 className="mt-20 text-3xl font-bold leading-tight sm:text-4xl">What we built</h2>
          <dl className="mt-8 border-b border-slate-200">
            {study.built.map((b) => (
              <div key={b.title} className="grid gap-2 border-t border-slate-200 py-6 md:grid-cols-[1fr_2fr] md:gap-8">
                <dt className="font-display text-xl font-bold">{b.title}</dt>
                <dd className="max-w-2xl text-base leading-relaxed text-slate-600">{b.body}</dd>
              </div>
            ))}
          </dl>

          {otherShots.map((s) => (
            <Figure key={s.src} shot={s} light />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">Where it stands today</h2>
        <ul className="mt-8 flex max-w-3xl flex-col gap-4">
          {study.today.map((t) => (
            <li key={t} className="flex gap-3 text-lg leading-relaxed text-slate-300">
              <Check size={20} className="mt-1 flex-none text-primary-light" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-3xl bg-primary p-8 sm:p-12">
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">{study.reuse.heading}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-orange-50">{study.reuse.body}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/book"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-background"
            >
              Book a Free Call
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href={study.related.href} className="text-base font-semibold text-white underline underline-offset-4">
              {study.related.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Figure({
  shot,
  priority = false,
  light = false,
}: {
  shot: (typeof caseStudies)[number]["shots"][number];
  priority?: boolean;
  light?: boolean;
}) {
  return (
    <figure className="mt-12">
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes="(min-width: 1280px) 1216px, 100vw"
        priority={priority}
        className={`w-full rounded-2xl border ${light ? "border-slate-200" : "border-white/15"}`}
      />
      <figcaption className={`mt-3 text-sm ${light ? "text-slate-600" : "text-slate-400"}`}>{shot.caption}</figcaption>
    </figure>
  );
}
