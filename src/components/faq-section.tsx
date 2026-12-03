import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/lib/constants";

const FAQSection = () => (
  <section id="faq" className="section">
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <h2 className="h2">Common questions</h2>
      <Accordion type="single" collapsible className="w-full border-t border-ink/10">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question} className="border-b border-ink/10 last:border-b">
            <AccordionTrigger className="py-6 text-left text-lg font-bold hover:text-cobalt hover:no-underline">{faq.question}</AccordionTrigger>
            <AccordionContent className="max-w-[60ch] pb-6 text-base leading-relaxed text-body">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
