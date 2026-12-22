"use client";

import { motion } from "framer-motion";
import TrustBar from "@/components/sections/TrustBar";
import { ArrowRight, Check, FileText, Cpu, Database, MessageCircle } from "lucide-react";

const flow = [
  { icon: FileText, title: "Website form submitted", sub: "Trigger · webhook" },
  { icon: Cpu, title: "AI agent qualifies the lead", sub: "Claude · scores intent", ai: true },
  { icon: Database, title: "Saved to your CRM", sub: "Contact + deal created" },
  { icon: MessageCircle, title: "WhatsApp reply sent", sub: "Personal message in 30 sec" },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden bg-dot-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 -right-32 h-160 w-160 rounded-full bg-accent opacity-30 blur-[120px]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-10 px-6 pt-24 pb-6 lg:flex-row lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-[1.4] min-w-0"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-4 py-2 text-sm text-slate-200">
            <span className="h-2 w-2 rounded-full bg-primary-light animate-blink" />
            Software &amp; AI studio
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
            AI agents and automations that{" "}
            <span className="text-primary-light">run your business on autopilot</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
            We build AI chatbots, AI phone receptionists, AI agents and n8n workflows that answer
            customers, follow up on leads and move data between your apps, plus the websites
            and mobile apps they power.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group animate-ring inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent"
            >
              Automate My Business
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#automation"
              className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/5"
            >
              See an Automation Run
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="w-full flex-1 min-w-0 max-w-md"
        >
          <div className="animate-float rounded-2xl border border-white/10 bg-surface/85 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur">
            <div className="flex items-center justify-between pb-4">
              <span className="font-mono text-[13px] text-slate-300">workflow: new-lead.n8n</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-400">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-blink" />
                Running
              </span>
            </div>
            {flow.map((n, i) => (
              <div key={n.title} className="flex flex-col">
                <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                  <div
                    className={`flex h-9.5 w-9.5 flex-none items-center justify-center rounded-lg ${
                      n.ai ? "bg-primary text-white" : "bg-orange-100 text-primary"
                    }`}
                  >
                    <n.icon size={20} aria-hidden="true" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="text-sm font-semibold text-white">{n.title}</span>
                    <span className="text-xs text-slate-400">{n.sub}</span>
                  </div>
                  <Check size={18} className="text-green-400" aria-hidden="true" />
                </div>
                {i < flow.length - 1 && (
                  <div className="flow-v ml-8 h-5.5 w-0.5 text-primary-light" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="relative">
        <TrustBar />
      </div>
    </section>
  );
}
