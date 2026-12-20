"use client";

import { motion } from "framer-motion";

const steps = [
  { num: "01 · Trigger", title: "Lead fills a form", body: "Website, Facebook or WhatsApp." },
  { num: "02 · AI", title: "AI reads and scores it", body: "Hot, warm or cold, with a summary." },
  { num: "03 · CRM", title: "Contact is saved", body: "Deal created, owner assigned." },
  { num: "04 · Reply", title: "Instant follow-up", body: "Personal email and WhatsApp." },
  { num: "05 · Report", title: "Team gets notified", body: "Daily summary in Slack or email." },
];

export default function Automation() {
  return (
    <section id="automation" className="relative bg-dot-grid">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.08em] text-primary-light">
            Automation in action
          </span>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-[42px]">
            One lead comes in. Everything else happens by itself.
          </h2>
        </div>

        <div className="flex flex-col items-stretch lg:flex-row lg:items-center">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.12 }}
              className="flex flex-1 min-w-0 flex-col items-stretch lg:flex-row lg:items-center"
            >
              <div className="flex flex-1 min-w-0 flex-col gap-2.5 rounded-2xl border border-white/10 bg-surface p-5">
                <span className="font-mono text-xs text-primary-light">{s.num}</span>
                <span className="text-[17px] font-semibold text-white">{s.title}</span>
                <span className="text-sm leading-normal text-slate-300">{s.body}</span>
              </div>
              {i < steps.length - 1 && (
                <>
                  <div className="flow-h hidden h-0.5 w-7 flex-none text-primary-light lg:block" aria-hidden="true" />
                  <div className="flow-v ml-8 h-6 w-0.5 text-primary-light lg:hidden" aria-hidden="true" />
                </>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          <div className="flex-1 min-w-0">
            <h3 className="text-3xl font-bold leading-tight text-white">
              An AI assistant that knows your business
            </h3>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300">
              Trained on your services, prices and FAQs. It answers on your website, WhatsApp or
              Messenger, books appointments and hands hot leads to your team.
            </p>
          </div>
          <div className="flex flex-[1.3] min-w-0 flex-col gap-3 rounded-2xl border border-white/10 bg-surface p-5">
            <div className="max-w-[80%] self-end rounded-[14px_14px_4px_14px] bg-white/8 px-3.5 py-3 text-sm leading-normal text-slate-200">
              Do you have a slot for a consultation on Friday?
            </div>
            <div className="max-w-[85%] self-start rounded-[14px_14px_14px_4px] bg-primary px-3.5 py-3 text-sm leading-normal text-white">
              Yes, Friday at 11:00 or 15:30. Which works for you? I&apos;ll send a confirmation on
              WhatsApp.
            </div>
            <div className="flex gap-1.5 self-end rounded-[14px] bg-white/8 px-4 py-3.5" aria-label="Typing">
              {[0, 0.2, 0.4].map((d) => (
                <span
                  key={d}
                  className="h-1.75 w-1.75 rounded-full bg-slate-300 animate-blink"
                  style={{ animationDelay: `${d}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
