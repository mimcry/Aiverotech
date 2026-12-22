"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Loader2 } from "lucide-react";
import { bookingLink } from "@/lib/site";

const namespace = "free-call";
const loadTimeoutMs = 20000;

type Status = "loading" | "ready" | "failed";

export default function BookingCalendar() {
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let active = true;
    const onReady = () => setStatus("ready");
    const onFailed = () => setStatus("failed");
    // Ad blockers can stop the calendar script without raising any event.
    const timer = setTimeout(
      () => setStatus((current) => (current === "loading" ? "failed" : current)),
      loadTimeoutMs,
    );

    const api = getCalApi({ namespace });
    api.then((cal) => {
      if (!active) return;
      cal("ui", {
        theme: "dark",
        layout: "month_view",
        cssVarsPerTheme: {
          light: { "cal-brand": "#c2410c" },
          dark: { "cal-brand": "#fb923c" },
        },
      });
      cal("on", { action: "linkReady", callback: onReady });
      cal("on", { action: "linkFailed", callback: onFailed });
    });

    return () => {
      active = false;
      clearTimeout(timer);
      api.then((cal) => {
        cal("off", { action: "linkReady", callback: onReady });
        cal("off", { action: "linkFailed", callback: onFailed });
      });
    };
  }, []);

  if (status === "failed") {
    return (
      <div role="alert" className="rounded-2xl glass-strong p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold text-white">The calendar didn&apos;t load</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          Send us a message with a day and time that suits you, and we&apos;ll reply within 24
          hours.
        </p>
        <Link
          href="/#contact"
          className="mt-6 inline-flex items-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent"
        >
          Send a Message
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-128">
      {status === "loading" && (
        <div
          role="status"
          className="absolute inset-x-0 top-0 flex h-128 items-center justify-center gap-3 rounded-2xl glass-strong text-muted"
        >
          <Loader2 size={20} className="animate-spin" aria-hidden="true" />
          Loading available times…
        </div>
      )}
      <Cal
        namespace={namespace}
        calLink={bookingLink}
        config={{ layout: "month_view", theme: "dark" }}
        className="relative w-full"
      />
    </div>
  );
}
