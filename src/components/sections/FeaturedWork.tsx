"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Clock,
  ListChecks,
  Cpu,
  Send,
  MessageCircle,
  CalendarDays,
  CheckCircle2,
  Phone,
  Car,
  CreditCard,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";
import type { ReactNode } from "react";

type Node = { icon: LucideIcon; title: string; sub: string; ai?: boolean };

const trackFlow: Node[] = [
  { icon: Clock, title: "Every morning", sub: "Schedule trigger" },
  { icon: ListChecks, title: "Get tasks", sub: "ClickUp, Trello or Sheets" },
  { icon: Cpu, title: "AI agent", sub: "Finds delays", ai: true },
  { icon: Send, title: "Send report", sub: "Slack or email" },
];

const bookFlow: Node[] = [
  { icon: MessageCircle, title: "New message", sub: "WhatsApp or website" },
  { icon: Cpu, title: "AI agent", sub: "Understands request", ai: true },
  { icon: CalendarDays, title: "Calendar", sub: "Checks and books" },
  { icon: CheckCircle2, title: "Confirm", sub: "Reply + reminder" },
];

const wave = [10, 18, 26, 14, 22, 28, 12, 20, 26, 16, 24, 10, 18, 14];

function N8nFlow({ name, nodes }: { name: string; nodes: Node[] }) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-background bg-dot-grid p-6 text-slate-200">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[13px] text-slate-300">n8n · {name}</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-400">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-blink" />
          Active
        </span>
      </div>
      <div className="flex flex-wrap items-start justify-center gap-y-5">
        {nodes.map((n, i) => (
          <div key={n.title} className="flex items-start">
            <div className="flex w-26 flex-col items-center gap-2 text-center">
              <div
                className={`flex h-15 w-15 items-center justify-center rounded-[14px] border border-white/15 ${
                  n.ai ? "bg-primary text-white" : "bg-orange-100 text-primary"
                }`}
              >
                <n.icon size={26} aria-hidden="true" />
              </div>
              <span className="text-[13px] font-semibold text-white">{n.title}</span>
              <span className="text-[11px] text-slate-400">{n.sub}</span>
            </div>
            {i < nodes.length - 1 && (
              <div className="flow-h mt-7.5 h-0.5 w-6 text-primary-light" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PhoneCard() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-background p-7 text-slate-200">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="animate-ring flex h-11 w-11 items-center justify-center rounded-full bg-primary">
            <Phone size={20} className="text-white" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold text-white">Incoming call</span>
            <span className="text-xs text-slate-400">AI receptionist on the line</span>
          </div>
        </div>
        <div className="flex h-7 items-center gap-0.75" aria-hidden="true">
          {wave.map((h, i) => (
            <span
              key={i}
              className="w-0.75 rounded-sm bg-primary-light animate-blink"
              style={{ height: h, animationDelay: `${(i * 0.09).toFixed(2)}s` }}
            />
          ))}
        </div>
      </div>
      <div className="max-w-[80%] self-start rounded-[14px_14px_14px_4px] bg-white/8 px-3.5 py-3 text-sm leading-normal">
        Hi, I&apos;d like to know if you can help with our lab&apos;s paperwork.
      </div>
      <div className="max-w-[85%] self-end rounded-[14px_14px_4px_14px] bg-primary px-3.5 py-3 text-sm leading-normal text-white">
        Of course! I can explain how it works and book a quick call with our team. What day suits
        you?
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        {["Call answered 24/7", "Meeting booked", "Summary sent to team"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-green-400/35 px-2.5 py-1.5 text-xs font-semibold text-green-400"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function HiluxCard() {
  const items = [
    { icon: Car, label: "Online booking" },
    { icon: Smartphone, label: "Driver app with OTP" },
    { icon: CreditCard, label: "Stripe payments" },
    { icon: LayoutDashboard, label: "Admin dashboard" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 rounded-2xl bg-background bg-dot-grid p-6">
      {items.map((it) => (
        <div
          key={it.label}
          className="flex flex-col gap-3 rounded-xl border border-white/10 bg-surface p-5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-primary">
            <it.icon size={20} aria-hidden="true" />
          </div>
          <span className="text-sm font-semibold text-white">{it.label}</span>
        </div>
      ))}
    </div>
  );
}

type Case = {
  tag: string;
  title: string;
  pitch: string;
  steps?: string[];
  link?: { href: string; label: string };
  caseStudy?: string;
  visual: ReactNode;
};

const cases: Case[] = [
  {
    tag: "AI phone receptionist · Life Science AI",
    title: "An AI that answers every phone call",
    pitch:
      "No more missed calls. The AI picks up day or night, talks like a real receptionist and makes sure nothing slips through.",
    steps: [
      "A customer calls. The AI answers in a friendly, natural voice.",
      "It answers questions, takes details and books a time if needed.",
      "Your team gets a short summary of every call.",
    ],
    link: { href: "https://www.lifescienceaiagents.com/", label: "Visit lifescienceaiagents.com" },
    visual: <PhoneCard />,
  },
  {
    tag: "Project tracking agent · n8n",
    title: "Know where every project stands, without asking",
    pitch:
      "The agent checks your projects every morning and tells the team what's done, what's next and what's late.",
    steps: [
      "Every morning, n8n collects tasks from your project tool.",
      "AI reads them and spots delays and blockers.",
      "A clear status report lands in Slack or email.",
    ],
    visual: <N8nFlow name="project-tracker" nodes={trackFlow} />,
  },
  {
    tag: "Booking agent · n8n",
    title: "Customers book in a chat, the calendar fills itself",
    pitch:
      "Customers ask for a time on WhatsApp or your website. The agent finds a free slot, books it and sends reminders.",
    steps: [
      "A customer writes \u201cCan I book for Friday?\u201d",
      "AI understands the request and checks your calendar.",
      "The booking is confirmed, with a reminder the day before.",
    ],
    visual: <N8nFlow name="booking-agent" nodes={bookFlow} />,
  },
  {
    tag: "Web platform · New York City",
    title: "HiLux Limo: booking and dispatch for a NYC chauffeur service",
    pitch:
      "Customers book and pay online, drivers get jobs in their own app, and the owner runs it all from one dashboard.",
    link: { href: "https://www.nychiluxlimo.com", label: "Visit nychiluxlimo.com" },
    caseStudy: "/case-studies/hilux-limo",
    visual: <HiluxCard />,
  },
];

export default function FeaturedWork() {
  return (
    <section id="work" className="bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-18 px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.08em] text-primary">Our work</span>
          <h2 className="mt-3 text-4xl font-bold leading-tight sm:text-[42px]">
            AI agents and automations, live for real clients
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
            Each one explained in plain words: what it does, and how it works behind the scenes.
          </p>
        </div>

        {cases.map((c, i) => (
          <motion.article
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col gap-10 lg:items-center lg:gap-12 ${
              i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"
            }`}
          >
            <div className="flex flex-1 min-w-0 flex-col gap-4">
              <span className="self-start rounded-full bg-orange-100 px-3 py-1.5 text-[13px] font-semibold text-primary">
                {c.tag}
              </span>
              <h3 className="text-3xl font-bold leading-tight sm:text-[32px]">{c.title}</h3>
              <p className="text-base leading-relaxed text-slate-600">{c.pitch}</p>
              {c.steps && (
                <ol className="flex list-decimal flex-col gap-2 pl-5 text-[15px] leading-normal text-slate-700">
                  {c.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              )}
              {c.caseStudy && (
                <Link
                  href={c.caseStudy}
                  className="self-start text-[15px] font-semibold text-primary hover:text-primary-dark"
                >
                  Read the case study
                </Link>
              )}
              {c.link && (
                <a
                  href={c.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 self-start text-[15px] font-semibold text-primary hover:text-primary-dark"
                >
                  {c.link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="flex-[1.35] min-w-0">{c.visual}</div>
          </motion.article>
        ))}

        <Link
          href="/case-studies"
          className="self-start rounded-full border border-primary px-6 py-3 text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          See our case studies
        </Link>
      </div>
    </section>
  );
}
