"use client";

import { useState } from "react";

type FieldErrors = Partial<Record<"name" | "email" | "company" | "message", string[]>>;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: company.trim() || undefined,
          message,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        fields?: FieldErrors;
      };

      if (!res.ok) {
        if (res.status === 400 && data.fields) {
          setFieldErrors(data.fields);
        }
        setFormError(data.error ?? "Something went wrong.");
        setStatus("idle");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setFormError("Network error. Check your connection and try again.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/30"
        role="status"
      >
        <p className="font-semibold text-emerald-900 dark:text-emerald-200">
          Message sent
        </p>
        <p className="mt-2 text-sm text-emerald-800 dark:text-emerald-300/90">
          Thanks for reaching out. We&apos;ll get back to you soon.
        </p>
        <button
          type="button"
          className="mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  function err(key: keyof FieldErrors) {
    const v = fieldErrors[key];
    return v?.[0];
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {formError ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
          role="alert"
        >
          {formError}
        </p>
      ) : null}

      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          Name <span className="text-red-600">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-indigo-500/0 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
          aria-invalid={err("name") ? true : undefined}
          aria-describedby={err("name") ? "contact-name-error" : undefined}
        />
        {err("name") ? (
          <p id="contact-name-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {err("name")}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          Email <span className="text-red-600">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
          aria-invalid={err("email") ? true : undefined}
          aria-describedby={err("email") ? "contact-email-error" : undefined}
        />
        {err("email") ? (
          <p id="contact-email-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {err("email")}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-company"
          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          Company <span className="text-zinc-400">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          How can we help? <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your workflow, tools, and what success looks like."
          className="mt-1.5 w-full resize-y rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
          aria-invalid={err("message") ? true : undefined}
          aria-describedby={err("message") ? "contact-message-error" : undefined}
        />
        {err("message") ? (
          <p id="contact-message-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {err("message")}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
