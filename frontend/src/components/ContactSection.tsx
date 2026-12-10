import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactSection() {
  const formStartedAt = useRef<number>(Date.now());
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    refId?: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback not strictly needed when link is clickable
    }
  };

  const validateClient = (): boolean => {
    const errs: FieldErrors = {};
    if (form.name.trim().length < 2) {
      errs.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errs.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      errs.message = "Please enter a message of at least 10 characters.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
          form_started_at: formStartedAt.current,
        }),
      });

      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        if (data.fields) setFieldErrors(data.fields);
        setStatusMessage({
          type: "error",
          text:
            data.error ||
            "Unable to deliver your message right now. Please email lagudubhanukiran77@gmail.com directly.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: data.message || "Message received successfully.",
        refId: data.submission_id,
      });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      setFieldErrors({});
      formStartedAt.current = Date.now();
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error reaching the contact service. Please try again or email lagudubhanukiran77@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
            08 // CONTACT
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s Build Something Meaningful.
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Open to Data Analyst internships, collaborative data projects, and engineering
            opportunities.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Email
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-blue-300"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue("email", PERSONAL_INFO.email)}
                aria-label="Copy email address"
                className="rounded-lg border border-slate-700/80 bg-slate-900/90 p-2 text-slate-400 transition hover:text-white"
              >
                {copiedKey === "email" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Phone
                  </span>
                  <a
                    href="tel:+919502116787"
                    className="block text-sm font-medium text-white hover:text-violet-300"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue("phone", PERSONAL_INFO.phone)}
                aria-label="Copy phone number"
                className="rounded-lg border border-slate-700/80 bg-slate-900/90 p-2 text-slate-400 transition hover:text-white"
              >
                {copiedKey === "phone" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="glass-panel flex items-center gap-3.5 rounded-2xl p-5 transition hover:border-blue-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-blue-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </span>
                  <span className="block truncate text-sm font-medium text-white">
                    bhanu-kiran-lagudu
                  </span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer noopener"
                className="glass-panel flex items-center gap-3.5 rounded-2xl p-5 transition hover:border-violet-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    GitHub
                  </span>
                  <span className="block truncate text-sm font-medium text-white">
                    lagudubhanukiran77-collab
                  </span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Backend-Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot Spam Trap (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050914] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050914] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship inquiry, collaboration, or data project"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-slate-700/80 bg-[#050914] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell Bhanu how you'd like to collaborate..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#050914] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                    statusMessage.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  {statusMessage.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <div>
                    <p>{statusMessage.text}</p>
                    {statusMessage.refId && (
                      <p className="mt-1 font-mono text-xs text-emerald-300/90">
                        Reference ID: {statusMessage.refId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-accent transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? "Sending Message..." : "Send Message"}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
