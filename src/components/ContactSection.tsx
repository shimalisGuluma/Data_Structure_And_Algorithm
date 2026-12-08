"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

interface SubmitFeedback {
  type: "success" | "error";
  mode?: "demo" | "live";
  text: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateClient(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback not needed if blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setFeedback({
        type: "error",
        text: "Please review the highlighted fields below.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "demo" | "live";
        message?: string;
        errors?: FormErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setFeedback({
          type: "error",
          text: data.message || "Something went wrong. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        mode: data.mode,
        text:
          data.message ||
          "Message validated in Demo Mode (no email backend configured).",
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while submitting the form. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together."
          description="Open to internship opportunities, freelance web development projects, and remote full-stack engineering roles. Feel free to reach out!"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Details & Demo Mode Info */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-semibold">Contact Form Demo Mode</p>
                  <p className="mt-1 opacity-90">
                    Submissions are validated on the client and via{" "}
                    <code className="font-mono">/api/contact</code>. Without email
                    credentials in <code className="font-mono">.env.local</code>,
                    the endpoint runs in Demo Mode instead of pretending to send
                    an email.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200/90 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Direct Channels (Placeholders)
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Prefer direct outreach? Use the placeholder links below—easy to
                swap in <code className="font-mono text-xs">src/data/portfolio.ts</code>.
              </p>

              <div className="mt-6 space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <a
                    href={SITE_CONFIG.socials.email}
                    className="flex min-w-0 items-center gap-3 text-sm text-zinc-800 hover:text-indigo-600 dark:text-zinc-200 dark:hover:text-indigo-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-indigo-500" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {SITE_CONFIG.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy placeholder email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 text-sm text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
                  <MapPin className="h-4 w-4 shrink-0 text-indigo-500" />
                  <span>{SITE_CONFIG.location}</span>
                </div>

                {/* GitHub & LinkedIn */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-indigo-300"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={SITE_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-indigo-300"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`mt-1.5 w-full rounded-xl border bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:outline-none dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-900 ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500/30"
                        : "border-zinc-200 focus:border-indigo-500 focus:ring-indigo-500/25 dark:border-white/10"
                    }`}
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-1.5 text-xs text-red-500">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`mt-1.5 w-full rounded-xl border bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:outline-none dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-900 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500/30"
                        : "border-zinc-200 focus:border-indigo-500 focus:ring-indigo-500/25 dark:border-white/10"
                    }`}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-1.5 text-xs text-red-500">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="Internship inquiry, freelance project, or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className={`mt-1.5 w-full rounded-xl border bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:outline-none dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-900 ${
                    errors.subject
                      ? "border-red-500 focus:ring-red-500/30"
                      : "border-zinc-200 focus:border-indigo-500 focus:ring-indigo-500/25 dark:border-white/10"
                  }`}
                />
                {errors.subject ? (
                  <p id="subject-error" className="mt-1.5 text-xs text-red-500">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell me a little about your project, role, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`mt-1.5 w-full resize-y rounded-xl border bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:outline-none dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-900 ${
                    errors.message
                      ? "border-red-500 focus:ring-red-500/30"
                      : "border-zinc-200 focus:border-indigo-500 focus:ring-indigo-500/25 dark:border-white/10"
                  }`}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 text-xs text-red-500">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {feedback ? (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    feedback.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-200"
                      : "border-red-500/30 bg-red-500/10 text-red-800 dark:border-red-400/25 dark:bg-red-400/10 dark:text-red-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Validated client &amp; server-side
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
