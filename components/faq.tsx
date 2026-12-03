import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/constants";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <h2 className="h2">Common questions</h2>
        <div className="border-t border-ink/10">
          {FAQS.map((faq) => (
            <details key={faq.question} name="faq" className="group border-b border-ink/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-bold hover:text-cobalt [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-[60ch] pb-6 leading-relaxed text-body">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
