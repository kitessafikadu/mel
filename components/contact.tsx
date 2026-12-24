import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/constants";

interface ContactProps {
  subject: string;
  onSubjectChange: (subject: string) => void;
}

type Status = "idle" | "sending" | "sent" | "invalid" | "limited" | "failed";

const MESSAGES: Partial<Record<Status, string>> = {
  sent: "Message sent. Thank you.",
  invalid: "Your message was not sent. Check your email address and try again.",
  limited: "Your message was not sent. Too many messages came from your network. Please try again in 10 minutes.",
  failed: `Your message was not sent. Please try again or email ${CONTACT_EMAIL}.`,
};

export default function Contact({ subject, onSubjectChange }: ContactProps) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", { method: "POST", body });
      if (response.status === 400) return setStatus("invalid");
      if (response.status === 429) return setStatus("limited");
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      onSubjectChange("");
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  }

  return (
    <section id="contact" className="on-dark section bg-ink">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="text-white">
          <h2 className="h2">Start a conversation</h2>
          <p className="mt-6 max-w-[45ch] text-lg leading-relaxed text-white/85">
            Tell us who you are and how you would like to work with Mel.
          </p>
          <p className="mt-6 text-white/85">
            Or email us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-words font-bold text-citrus underline">{CONTACT_EMAIL}</a>
          </p>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl bg-surface p-6 sm:grid-cols-2 md:p-9">
          <label className="grid gap-2 text-sm font-bold">
            Full Name
            <input className="field" name="Full Name" autoComplete="name" maxLength={200} required />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Email Address
            <input className="field" name="Email Address" type="email" autoComplete="email" maxLength={200} required />
          </label>
          <label className="grid gap-2 text-sm font-bold sm:col-span-2">
            Subject
            <input className="field" name="Subject" value={subject} onChange={(e) => onSubjectChange(e.target.value)} maxLength={200} required />
          </label>
          <label className="grid gap-2 text-sm font-bold sm:col-span-2">
            Message
            <textarea className="field min-h-36" name="Message" maxLength={5000} required />
          </label>
          {/* Spam trap: hidden from people, often filled in by bots. */}
          <div className="hidden" aria-hidden="true">
            <input name="website" tabIndex={-1} autoComplete="off" aria-label="Website" />
          </div>
          <button type="submit" disabled={status === "sending"} className="btn btn-primary h-14 sm:col-span-2">
            {status === "sending" ? "Sending message" : "Send message"}
          </button>
          <p role="status" className={`rounded-lg font-bold sm:col-span-2 ${MESSAGES[status] ? "p-4" : "sr-only"} ${status === "sent" ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100" : "bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-100"}`}>
            {MESSAGES[status]}
          </p>
          <p className="text-sm text-body sm:col-span-2">
            The details you enter are saved to a Google Sheet and used to respond to your enquiry.{" "}
            <Link href="/privacy" className="font-semibold text-cobalt underline">Privacy policy</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
