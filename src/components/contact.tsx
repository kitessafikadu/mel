import React, { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const FIELDS = [
  { id: "name", name: "Full Name", type: "text", autoComplete: "name" },
  { id: "email", name: "Email Address", type: "email", autoComplete: "email" },
  { id: "subject", name: "Subject", type: "text", autoComplete: "off" },
];

interface ContactProps {
  subject: string;
  onSubjectChange: (subject: string) => void;
}

const INPUT = "h-12 rounded-lg border-ink/20 bg-white text-ink";

export default function Contact({ subject, onSubjectChange }: ContactProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      toast.success("Message sent. Thank you.");
      form.reset();
      onSubjectChange("");
    } catch (error) {
      toast.error("Your message was not sent. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="on-dark section bg-ink">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="text-white">
          <h2 className="h2 text-white">Start a conversation</h2>
          <p className="mt-6 max-w-[45ch] text-lg leading-relaxed text-white/85">
            Tell us who you are and how you would like to work with Mel.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="[&_:focus-visible]:outline-cobalt grid gap-5 rounded-2xl bg-white p-6 sm:grid-cols-2 md:p-9">
          {FIELDS.map((field) => (
            <div key={field.id} className={field.id === "subject" ? "sm:col-span-2" : ""}>
              <label htmlFor={field.id} className="mb-2 block text-sm font-bold">{field.name}</label>
              <Input
                id={field.id} name={field.name} type={field.type} autoComplete={field.autoComplete} maxLength={200} required className={INPUT}
                {...(field.id === "subject" ? { value: subject, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onSubjectChange(e.target.value) } : {})}
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label htmlFor="message" className="mb-2 block text-sm font-bold">Message</label>
            <Textarea id="message" name="Message" maxLength={5000} required className="min-h-36 rounded-lg border-ink/20 bg-white" />
          </div>
          {/* Spam trap: hidden from people, often filled in by bots. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" disabled={isSubmitting} className="btn btn-primary h-14 disabled:opacity-60 sm:col-span-2">
            {isSubmitting ? "Sending message" : "Send message"}
          </button>
          <p className="text-sm text-body sm:col-span-2">
            The details you enter are saved to a Google Sheet and used to respond to your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
}
