import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/caseStudies";

const title = "Case Studies";
const description =
  "Real projects by AiveroTech: what was needed, what we built and what it does today, with screenshots of the live products.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: `${title} | AiveroTech`,
    description,
    url: "/case-studies",
    siteName: "AiveroTech",
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-dot-grid">
        <div className="mx-auto max-w-7xl px-6 pt-36 pb-16 lg:px-8">
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Case studies
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Products we have built, with screenshots from the live sites. See what was needed, what
            we made and what it does today.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 text-slate-900">
        <ul className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-2 lg:px-8">
          {caseStudies.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-primary"
              >
                <Image
                  src={c.shots[0].src}
                  width={c.shots[0].width}
                  height={c.shots[0].height}
                  alt={c.shots[0].alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full border-b border-slate-200"
                  priority
                />
                <div className="flex flex-1 flex-col p-7">
                  <span className="text-sm font-semibold text-primary">{c.tag}</span>
                  <h2 className="mt-2 text-2xl font-bold leading-tight">{c.heading}</h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">{c.intro}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-semibold text-primary">
                    Read the {c.name} case study
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
