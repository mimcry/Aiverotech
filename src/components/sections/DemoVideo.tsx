"use client";

import { useRef, useState } from "react";
import { getImageProps } from "next/image";
import { CalendarDays, FileSpreadsheet, Globe, Mail, Phone, Play, Users } from "lucide-react";

const yourTools = [
  { icon: Users, label: "CRM" },
  { icon: CalendarDays, label: "Calendar" },
  { icon: Mail, label: "Email" },
  { icon: FileSpreadsheet, label: "Sheets" },
  { icon: Phone, label: "Phone line" },
  { icon: Globe, label: "Website" },
];

const alt = "Demo video: one day at an online shop, run by AI";

export default function DemoVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const {
    props: { srcSet: wide },
  } = getImageProps({
    src: "/demo/one-day-run-by-ai-poster.jpg",
    alt,
    width: 1920,
    height: 1080,
    sizes: "(min-width: 1100px) 1024px, 100vw",
  });
  const {
    props: { srcSet: tall, ...img },
  } = getImageProps({
    src: "/demo/one-day-run-by-ai-poster-mobile.jpg",
    alt,
    width: 1080,
    height: 1350,
    sizes: "100vw",
  });

  const start = () => {
    setStarted(true);
    video.current?.play().catch(() => {});
    video.current?.focus();
  };

  return (
    <section id="demo" className="scroll-mt-16 border-y border-white/10 bg-surface/40">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-24 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.08em] text-primary-light">
            Watch a demo
          </span>
          <h2 className="mt-3 text-balance text-4xl font-bold leading-tight text-white sm:text-[42px]">
            See a whole business day run by AI
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-300">
            An example online shop, from the first WhatsApp message to the evening report. AI handles the
            messages, calls, stock, invoices, deliveries and supplier emails.
          </p>
        </div>

        <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-white/10 bg-background shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:aspect-video">
          <video
            ref={video}
            className="absolute inset-0 h-full w-full"
            controls={started}
            playsInline
            preload="none"
            tabIndex={started ? 0 : -1}
            aria-label={alt}
          >
            <source media="(min-width: 768px)" src="/demo/one-day-run-by-ai.mp4" type="video/mp4" />
            <source src="/demo/one-day-run-by-ai-mobile.mp4" type="video/mp4" />
          </video>

          {!started && (
            <button
              type="button"
              onClick={start}
              aria-label="Play the demo video, with sound"
              className="group absolute inset-0 cursor-pointer"
            >
              <picture>
                <source media="(min-width: 768px)" srcSet={wide} sizes="(min-width: 1100px) 1024px, 100vw" />
                <source srcSet={tall} sizes="100vw" />
                {/* eslint-disable-next-line jsx-a11y/alt-text */}
                <img {...img} className="h-full w-full object-cover" />
              </picture>
              <span className="absolute inset-x-0 bottom-6 flex justify-center md:bottom-10">
                <span className="animate-ring inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white transition-colors group-hover:bg-accent">
                  <Play size={18} fill="currentColor" aria-hidden="true" />
                  Play with sound
                </span>
              </span>
            </button>
          )}
        </div>

        <div className="grid items-center gap-8 rounded-2xl border border-primary/25 bg-linear-to-br from-primary/10 via-background/40 to-background/60 p-7 sm:p-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <h3 className="text-balance text-2xl font-bold leading-tight text-white sm:text-3xl">
              Worried it won&apos;t connect to your tools?{" "}
              <span className="text-gradient">Don&apos;t be.</span>
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              We build your own system around the apps you already use, and set it up for you.
              No new app for your team to learn.
            </p>
          </div>

          <div className="relative" aria-label="Your existing tools connected to one system built for you">
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {yourTools.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-surface/80 px-3 py-2.5 text-sm text-slate-200"
                >
                  <Icon size={15} className="shrink-0 text-primary-light" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mx-auto h-6 w-0.5 flow-v text-primary-light" aria-hidden="true" />
            <div className="mx-auto flex w-fit items-center gap-2.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25">
              <span className="h-2 w-2 rounded-full bg-accent-light animate-blink" aria-hidden="true" />
              Your own system, built by AiveroTech
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
