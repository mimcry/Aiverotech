import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import BookingCalendar from "@/components/BookingCalendar";

export const metadata: Metadata = {
  title: "Book a Free Call",
  description:
    "Pick a time for a free video call with AiveroTech. See live available times in your own time zone and get the meeting link by email.",
  alternates: { canonical: "/book" },
};

const points = [
  "Times are shown in your own time zone",
  "You get the video link by email",
  "Free, with no obligation",
];

export default function BookPage() {
  return (
    <section className="relative overflow-hidden bg-dot-grid">
      <div className="relative mx-auto max-w-5xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Book a <span className="text-primary-light">free call</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Tell us one task your team repeats every day. We&apos;ll show you how AI and
            automation can take it over.
          </p>
          <ul className="mt-6 flex flex-col items-center gap-x-6 gap-y-2 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:justify-center">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check size={16} className="text-primary-light" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <BookingCalendar />
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          No time that works for you?{" "}
          <Link href="/#contact" className="text-primary-light underline underline-offset-4">
            Send us a message
          </Link>{" "}
          instead.
        </p>
      </div>
    </section>
  );
}
