"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, PhoneCall, Workflow, MonitorSmartphone } from "lucide-react";

const services = [
  {
    icon: MessageSquare,
    href: "/ai-chatbots",
    title: "AI chatbots & agents",
    body: "Assistants for your website and WhatsApp that answer questions, take bookings and capture leads around the clock.",
  },
  {
    icon: PhoneCall,
    href: "/ai-phone-receptionist",
    title: "AI phone receptionists",
    body: "An AI voice that picks up every call, answers questions, books meetings and sends your team a summary.",
  },
  {
    icon: Workflow,
    href: "/n8n-automation",
    title: "n8n workflow automation",
    body: "Connect your CRM, email, sheets, payments and WhatsApp so repetitive work runs by itself.",
  },
  {
    icon: MonitorSmartphone,
    href: "/web-mobile-apps",
    title: "AI-ready web & mobile apps",
    body: "Next.js websites and React Native apps built with AI and automation wired in from day one.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.08em] text-primary">
            AI-first services
          </span>
          <h2 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-[42px]">
            Put AI to work in every part of your business
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-primary">
                <s.icon size={24} aria-hidden="true" />
              </div>
              <h3 className="text-[21px] font-bold">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{s.body}</p>
              <Link
                href={s.href}
                aria-label={`Learn more about ${s.title}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[15px] font-semibold text-primary hover:text-primary-dark"
              >
                Learn more
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-[15px] text-slate-600">
          By industry:{" "}
          <Link href="/ai-booking-for-limo-companies" className="font-semibold text-primary hover:text-primary-dark">
            limo companies
          </Link>{" "}
          and{" "}
          <Link href="/ai-receptionist-for-clinics" className="font-semibold text-primary hover:text-primary-dark">
            clinics
          </Link>
        </p>
      </div>
    </section>
  );
}
