import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Cpu,
  Database,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "How AiveroTech works with clients, builds AI agents and automates business workflows with n8n, step by step from the first call to launch and support.",
  alternates: { canonical: "/how-we-work" },
};

const journey = [
  {
    title: "Free discovery call",
    us: "We learn how your business runs today and where time is lost.",
    you: "Tell us about the tasks you repeat every day.",
  },
  {
    title: "Workflow map & proposal",
    us: "We map the process, show what AI and automation will take over, and send a clear scope and quote.",
    you: "Review the plan and tell us what matters most.",
  },
  {
    title: "Design & approval",
    us: "We design the agent's conversations and the automation flow, so you can see exactly how it will work.",
    you: "Approve the design before anything is built.",
  },
  {
    title: "Build with regular demos",
    us: "We build in stages and show you working demos along the way.",
    you: "Try the demos and share feedback.",
  },
  {
    title: "Test on real data",
    us: "We test with your real questions, bookings and records, including the tricky cases.",
    you: "Give us sample data and check the results.",
  },
  {
    title: "Launch & handover",
    us: "We go live, walk your team through it and hand over full access.",
    you: "Start using it with real customers.",
  },
  {
    title: "Support & improve",
    us: "We watch how it performs, fix issues and add new automations as you grow.",
    you: "Tell us what to automate next.",
  },
];

const agentSteps = [
  {
    title: "Define one clear job",
    body: "Every agent starts with a single job, like answering calls or booking appointments, and a clear picture of what success looks like.",
  },
  {
    title: "Teach it your business",
    body: "We give it your services, prices, FAQs and policies, so it answers like someone who knows your company.",
  },
  {
    title: "Connect its tools",
    body: "The agent gets access to the tools it needs to act, like your calendar, CRM, WhatsApp, phone line or email.",
  },
  {
    title: "Set the guardrails",
    body: "We decide what it must never say or do, and when it should hand the conversation to a real person on your team.",
  },
  {
    title: "Test with real conversations",
    body: "We run it through real and unusual questions until the answers are right and it handles mistakes calmly.",
  },
  {
    title: "Go live and keep improving",
    body: "After launch we review its conversations and keep tuning it, so it gets better over time.",
  },
];

const agentParts = [
  { icon: BookOpen, title: "Knowledge", body: "Your services, prices, FAQs and policies" },
  { icon: CalendarDays, title: "Tools", body: "Calendar, CRM, WhatsApp, phone and email" },
  { icon: ShieldCheck, title: "Guardrails", body: "What it must never say or do" },
  { icon: UserRound, title: "Human handoff", body: "Passes tricky cases to your team" },
];

const automationSteps = [
  {
    title: "Map the manual process",
    body: "We write down every step your team does by hand today, who does it and which apps they use.",
  },
  {
    title: "Find the trigger and the rules",
    body: "We decide what starts the automation, like a new form, email or payment, and what should happen next.",
  },
  {
    title: "Build the workflow in n8n",
    body: "We connect your apps in n8n so data moves between them by itself, with no copy and paste.",
  },
  {
    title: "Add AI where decisions are needed",
    body: "Where a person used to read and decide, AI reads, sorts, summarises or replies.",
  },
  {
    title: "Add alerts and logs",
    body: "If something fails, your team gets an alert, and every run is logged so nothing goes missing.",
  },
  {
    title: "Hand over and document",
    body: "You get access to the workflows and a walkthrough of how they work and how to change them.",
  },
];

const before = [
  "Copy each new lead from the form into the CRM",
  "Reply to every enquiry by hand",
  "Chase the team for project updates",
  "Check the calendar before every booking",
];

const after = [
  "Leads land in the CRM by themselves",
  "AI replies in seconds, day or night",
  "A status report arrives every morning",
  "Customers book a free slot in the chat",
];

const needFromYou = [
  "Access to the tools we connect, like your CRM, calendar or WhatsApp Business",
  "Your FAQs, prices and policies for the AI to learn from",
  "Sample data, like past enquiries or bookings, for testing",
  "One person on your side to answer questions and try the demos",
];

const youGet = [
  "A working system, live with your real customers",
  "Full admin access to everything we build",
  "A walkthrough of how it works and how to change it",
  "Support after launch, and help adding the next automation",
];

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`text-sm font-bold uppercase tracking-[0.08em] ${
        dark ? "text-primary-light" : "text-primary"
      }`}
    >
      {children}
    </span>
  );
}

export default function HowWeWorkPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden bg-dot-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 -right-32 h-160 w-160 rounded-full bg-accent opacity-25 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-36 pb-20 lg:px-8">
          <SectionLabel dark>How we work</SectionLabel>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            From your first call to a system that{" "}
            <span className="text-primary-light">runs by itself</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Here is exactly how we work with clients, how we build AI agents and how we automate
            your workflows. No black box: you see and approve every step.
          </p>
          <nav aria-label="On this page" className="mt-9 flex flex-wrap gap-3">
            {[
              ["#with-clients", "Working with us"],
              ["#agents", "How we build AI agents"],
              ["#automation", "How we automate"],
              ["#together", "What we need & what you get"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-primary-light hover:text-primary-light"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Working with clients */}
      <section id="with-clients" className="scroll-mt-24 bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-2xl">
            <SectionLabel>Working with us</SectionLabel>
            <h2 className="mt-3 text-4xl font-bold leading-tight sm:text-[42px]">
              Seven clear steps, and you know what happens at each one
            </h2>
          </div>

          <ol className="mt-12 flex flex-col">
            {journey.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[48px_minmax(0,1fr)] gap-x-5 sm:gap-x-8">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-primary font-display text-base font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < journey.length - 1 && (
                    <span aria-hidden="true" className="flow-v my-2 w-0.5 flex-1 text-primary-light" />
                  )}
                </div>
                <div className="pb-10">
                  <h3 className="pt-2.5 text-2xl font-bold">{s.title}</h3>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <span className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                        What we do
                      </span>
                      <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{s.us}</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-100 p-5">
                      <span className="text-xs font-bold uppercase tracking-[0.08em] text-slate-600">
                        What you do
                      </span>
                      <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{s.you}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Building AI agents */}
      <section id="agents" className="scroll-mt-24 bg-dot-grid">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-2xl">
            <SectionLabel dark>How we build AI agents</SectionLabel>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-[42px]">
              An AI agent is like a new team member. We train it the same way.
            </h2>
          </div>

          <div className="mt-12 flex flex-col gap-12 lg:flex-row lg:items-start">
            <ol className="grid flex-[1.3] min-w-0 gap-4 sm:grid-cols-2">
              {agentSteps.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-surface p-6">
                  <span className="font-mono text-xs text-primary-light">Step {i + 1}</span>
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{s.body}</p>
                </li>
              ))}
            </ol>

            <div className="flex flex-1 min-w-0 flex-col items-center gap-4 rounded-2xl border border-white/10 bg-surface/60 p-6">
              <span className="self-start font-mono text-[13px] text-slate-300">What goes into an agent</span>
              <div className="grid w-full grid-cols-2 gap-3">
                {agentParts.slice(0, 2).map((p) => (
                  <div key={p.title} className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
                    <p.icon size={20} className="text-primary-light" aria-hidden="true" />
                    <span className="text-sm font-semibold text-white">{p.title}</span>
                    <span className="text-xs leading-snug text-slate-400">{p.body}</span>
                  </div>
                ))}
              </div>
              <span aria-hidden="true" className="flow-v h-6 w-0.5 text-primary-light" />
              <div className="animate-ring flex items-center gap-3 rounded-2xl bg-primary px-6 py-4 text-white">
                <Cpu size={24} aria-hidden="true" />
                <span className="font-display text-lg font-bold">Your AI agent</span>
              </div>
              <span aria-hidden="true" className="flow-v h-6 w-0.5 text-primary-light" />
              <div className="grid w-full grid-cols-2 gap-3">
                {agentParts.slice(2).map((p) => (
                  <div key={p.title} className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
                    <p.icon size={20} className="text-primary-light" aria-hidden="true" />
                    <span className="text-sm font-semibold text-white">{p.title}</span>
                    <span className="text-xs leading-snug text-slate-400">{p.body}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {[
                  { icon: MessageCircle, label: "Chat" },
                  { icon: Phone, label: "Phone" },
                  { icon: Mail, label: "Email" },
                  { icon: Database, label: "CRM" },
                ].map((c) => (
                  <span
                    key={c.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300"
                  >
                    <c.icon size={13} aria-hidden="true" />
                    {c.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automation */}
      <section id="automation" className="scroll-mt-24 bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-2xl">
            <SectionLabel>How we automate</SectionLabel>
            <h2 className="mt-3 text-4xl font-bold leading-tight sm:text-[42px]">
              We turn the work you repeat into workflows that run themselves
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-600">
              We build automations in n8n, a workflow tool that connects your apps, and add AI
              wherever a step needs reading or judgement.
            </p>
          </div>

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {automationSteps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2.5 border-t-2 border-primary pt-5">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <h3 className="text-lg font-bold text-slate-500">Before: done by hand</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {before.map((b) => (
                  <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-slate-600">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-background p-7 text-white">
              <h3 className="text-lg font-bold text-primary-light">After: automated</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {after.map((a) => (
                  <li key={a} className="flex gap-3 text-[15px] leading-relaxed text-slate-200">
                    <Check size={18} className="mt-0.5 flex-none text-green-400" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What we need / what you get */}
      <section id="together" className="scroll-mt-24 mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <SectionLabel dark>Working together</SectionLabel>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-[42px]">
            What we need from you, and what you get
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[
            { title: "What we need from you", items: needFromYou },
            { title: "What you get", items: youGet },
          ].map((col) => (
            <div key={col.title} className="rounded-2xl border border-white/10 bg-surface p-7">
              <h3 className="text-xl font-bold text-white">{col.title}</h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {col.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-slate-300">
                    <Check size={18} className="mt-0.5 flex-none text-primary-light" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 rounded-3xl bg-primary p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Ready to start with a free call?
            </h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-orange-50">
              Tell us one task your team repeats every day. We&apos;ll show you how AI can take it
              over.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-background"
            >
              Book a Free Call
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a
              href="https://wa.me/9779860428022"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105"
            >
              <WhatsAppIcon size={28} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
