"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { CONTACT_EMAIL } from "@/lib/site";
import { useI18n } from "@/components/i18n/i18n-provider";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const { dict, isRtl } = useI18n();
  const c = dict.contact;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = c.validation.nameRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = c.validation.emailInvalid;
    }
    if (subject.trim().length < 3) next.subject = c.validation.subjectRequired;
    if (message.trim().length < 10) next.message = c.validation.messageMin;
    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const apiBase = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
      if (apiBase) {
        const res = await fetch(`${apiBase}/leads`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            source: "contact-v2",
            website_hp: honeypot,
          }),
        });
        if (!res.ok) throw new Error("API rejected submission");
      } else {
        // Phase 1 has no backend attached yet: open a pre-filled mailto draft cleanly
        const mailto = new URL(`mailto:${CONTACT_EMAIL}`);
        mailto.searchParams.set("subject", subject.trim());
        mailto.searchParams.set(
          "body",
          `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
        );
        window.location.href = mailto.toString();
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      const mailto = new URL(`mailto:${CONTACT_EMAIL}`);
      mailto.searchParams.set("subject", subject.trim());
      mailto.searchParams.set(
        "body",
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      );
      window.location.href = mailto.toString();
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface/60 p-8 text-center sm:p-10">
        <div className="flex size-14 items-center justify-center rounded-full bg-accent text-primary">
          <CheckCircle2 size={28} aria-hidden />
        </div>
        <h3 className="mt-4 text-xl">{c.successTitle}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {c.successBody}
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          {c.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl border border-border bg-background p-6 sm:p-8"
    >
      <div className="border-b border-border pb-4">
        <h2 className="text-xl">{c.formTitle}</h2>
        <p className="mt-1 text-xs text-muted-foreground">{c.formSubtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-medium text-foreground"
          >
            {c.nameLabel} *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={c.namePlaceholder}
            className={cn(
              "min-h-11 w-full rounded-md border bg-surface/50 px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none",
              errors.name ? "border-red-600" : "border-border",
            )}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle size={12} aria-hidden /> {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-medium text-foreground"
          >
            {c.emailLabel} *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={c.emailPlaceholder}
            className={cn(
              "min-h-11 w-full rounded-md border bg-surface/50 px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none",
              errors.email ? "border-red-600" : "border-border",
            )}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle size={12} aria-hidden /> {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-xs font-medium text-foreground"
        >
          {c.subjectLabel} *
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={c.subjectPlaceholder}
          className={cn(
            "min-h-11 w-full rounded-md border bg-surface/50 px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none",
            errors.subject ? "border-red-600" : "border-border",
          )}
        />
        {errors.subject && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
            <AlertCircle size={12} aria-hidden /> {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-medium text-foreground"
        >
          {c.messageLabel} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={c.messagePlaceholder}
          className={cn(
            "w-full rounded-md border bg-surface/50 p-3.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none",
            errors.message ? "border-red-600" : "border-border",
          )}
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
            <AlertCircle size={12} aria-hidden /> {errors.message}
          </p>
        )}
      </div>

      <input
        type="text"
        name="website_hp"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <Loader2 size={15} className="animate-spin" aria-hidden />
          ) : (
            <Send
              size={15}
              className={cn(isRtl && "rotate-180")}
              aria-hidden
            />
          )}
          <span>{submitting ? c.sendingButton : c.sendButton}</span>
        </Button>
      </div>
    </form>
  );
}
