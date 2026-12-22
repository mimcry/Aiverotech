"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  { num: "01", title: "Map your workflow", body: "A free call to find the repetitive tasks that cost you the most time." },
  { num: "02", title: "Design the automation", body: "We plan the AI, the triggers and the apps it connects, and you approve it." },
  { num: "03", title: "Build & test", body: "We build in n8n and code, then test on your real data with weekly demos." },
  { num: "04", title: "Launch & improve", body: "It goes live, and we monitor, tune the AI and add new automations." },
];

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-sm font-bold uppercase tracking-[0.08em] text-primary-light">How we work</span>
        <h2 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-[42px]">
          From manual work to automated in four steps
        </h2>
      </div>
      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.li
            key={s.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="flex flex-col gap-2.5 border-t-2 border-primary-light pt-5"
          >
            <span className="font-mono text-sm text-primary-light">{s.num}</span>
            <h3 className="text-[21px] font-bold text-white">{s.title}</h3>
            <p className="text-[15px] leading-relaxed text-slate-300">{s.body}</p>
          </motion.li>
        ))}
      </ol>
      <Link
        href="/how-we-work"
        className="group mt-10 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-primary-light hover:text-primary-light"
      >
        See exactly how we work
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </section>
  );
}
