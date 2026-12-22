"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CalendarDays, Send, CheckCircle, Loader2, AlertCircle, X, Mail } from "lucide-react";
import {
  type ContactErrors,
  type ContactInput,
  normalize,
  suggestDomain,
  validateContact,
  validateEmail,
  validateMessage,
  validateName,
} from "@/lib/contactValidation";

const validators: Record<keyof ContactInput, (v: string) => string | undefined> = {
  name: validateName,
  email: validateEmail,
  message: validateMessage,
};

const inputBase =
  "w-full rounded-xl bg-white/4 border px-4 py-3 text-sm text-white placeholder-muted/40 outline-none transition-colors";

function fieldClass(error?: string) {
  return `${inputBase} ${error ? "border-red-400/70 focus:border-red-400" : "border-white/6 focus:border-primary/40"}`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-xs text-red-400">
      <AlertCircle size={13} className="mt-px shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

type Status = "idle" | "loading" | "success" | "error";

function SuccessDialog({ onClose }: { onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", duration: 0.4 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-2xl glass-strong p-8 text-center overflow-hidden"
        >
          {/* Glow blobs */}
          <div className="absolute -top-12 -left-12 w-40 h-40 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-accent/20 rounded-full blur-[60px] pointer-events-none" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <X size={14} className="text-muted" />
          </button>

          {/* Icon */}
          <div className="relative mx-auto mb-6 w-20 h-20 rounded-full bg-linear-to-br from-primary/30 to-accent/30 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-primary/20 to-accent/20 animate-ping" style={{ animationDuration: "2s" }} />
            <Mail size={32} className="text-primary-light relative z-10" />
          </div>

          <h3 className="text-2xl font-bold mb-2">Message Received!</h3>
          <p className="text-muted text-sm leading-relaxed mb-1">
            Thanks for reaching out. We&apos;ve got your message and
          </p>
          <p className="text-primary-light font-semibold text-base mb-6">
            we&apos;ll get in touch with you shortly.
          </p>

          <div className="flex items-center justify-center gap-2 text-xs text-muted bg-white/4 rounded-full px-4 py-2 w-fit mx-auto mb-8">
            <CheckCircle size={13} className="text-emerald-400" />
            Typically respond within 24 hours
          </div>

          <button
            onClick={onClose}
            className="w-full rounded-xl bg-linear-to-r from-primary to-accent px-6 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            Got it
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function CTA() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [website, setWebsite] = useState("");

  const updateField = (field: keyof ContactInput, value: string) => {
    setFormData((d) => ({ ...d, [field]: value }));
    if (touched[field] || errors[field]) {
      const v = normalize({ ...formData, [field]: value })[field];
      setErrors((er) => ({ ...er, [field]: validators[field](v) }));
    }
  };

  const blurField = (field: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const v = normalize(formData)[field];
    if (v) setErrors((er) => ({ ...er, [field]: validators[field](v) }));
  };

  const emailDomain = formData.email.trim().toLowerCase().split("@")[1] ?? "";
  const emailSuggestion =
    errors.email && emailDomain ? suggestDomain(emailDomain) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const clean = normalize(formData);
    const found = validateContact(clean);
    setTouched({ name: true, email: true, message: true });
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (["name", "email", "message"] as const).find((f) => found[f]);
      if (first) document.getElementById(first)?.focus();
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, website }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          const first = (["name", "email", "message"] as const).find((f) => data.fieldErrors[f]);
          if (first) document.getElementById(first)?.focus();
          setStatus("idle");
          return;
        }
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
      setTouched({});
      setShowDialog(true);
      setTimeout(() => setStatus("idle"), 500);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to send.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <>
      {showDialog && <SuccessDialog onClose={() => setShowDialog(false)} />}

      <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-primary/3 to-primary/5" />
        <div className="absolute top-0 left-1/3 w-150 h-150 bg-primary/6 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-1/3 w-100 h-100 bg-accent/6 rounded-full blur-[200px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block mb-4 px-4 py-1.5 text-xs font-medium tracking-wider uppercase rounded-full bg-primary/10 text-primary-light border border-primary/20">
                Get Started
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
                What could you
                <br />
                <span className="text-gradient">automate this month?</span>
              </h2>
              <p className="text-lg text-muted leading-relaxed mb-8 max-w-md">
                Book a free call. We&apos;ll map one workflow AI can take off your
                plate. Prefer to write? Send the form and we&apos;ll reply within 24 hours.
              </p>

              <Link
                href="/book"
                className="group mb-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent"
              >
                <CalendarDays size={18} aria-hidden="true" />
                See Open Times
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>

              <div className="space-y-4">
                {[
                  "Free automation consultation",
                  "Detailed technical proposal",
                  "Transparent pricing — no hidden fees",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle size={12} className="text-primary-light" />
                    </div>
                    <span className="text-sm text-muted">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl glass-strong p-8 space-y-6"
              >
                <div aria-hidden="true" className="absolute -left-2500 h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={80}
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    onBlur={() => blurField("name")}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={fieldClass(errors.name)}
                    placeholder="Your name"
                  />
                  <FieldError id="name-error" message={errors.name} />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    maxLength={254}
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    onBlur={() => blurField("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={fieldClass(errors.email)}
                    placeholder="you@company.com"
                  />
                  <FieldError id="email-error" message={errors.email} />
                  {emailSuggestion && (
                    <button
                      type="button"
                      onClick={() => {
                        const fixed = `${formData.email.trim().split("@")[0]}@${emailSuggestion}`;
                        setFormData((d) => ({ ...d, email: fixed }));
                        setErrors((er) => ({ ...er, email: validateEmail(fixed.toLowerCase()) }));
                      }}
                      className="mt-1.5 text-xs font-medium text-primary-light underline underline-offset-2"
                    >
                      Yes, use {formData.email.trim().split("@")[0]}@{emailSuggestion}
                    </button>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    maxLength={5000}
                    value={formData.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    onBlur={() => blurField("message")}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`${fieldClass(errors.message)} resize-none`}
                    placeholder="Tell us about your project..."
                  />
                  <FieldError id="message-error" message={errors.message} />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 rounded-xl px-4 py-3">
                    <AlertCircle size={15} />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary to-accent px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <><Loader2 size={16} className="animate-spin" /> Sending…</>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-muted">
                  We only use your details to reply to you. See our{" "}
                  <Link href="/privacy" className="underline underline-offset-2 hover:text-primary-light">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
