import { PARTNERS } from "@/lib/constants";

const Partners = ({ onSelect }: { onSelect: (subject: string) => void }) => (
  <section id="partners" className="section">
    <div className="wrap">
      <h2 className="h2">Help us bring Mel to children</h2>
      <p className="lead mt-5">We need three kinds of partner to move from prototype to production. Choose yours, and we will fill in the subject of your message.</p>
      <ul className="mt-12 border-t border-fg/10">
        {PARTNERS.map((p) => (
          <li key={p.title} className="grid gap-3 border-b border-fg/10 py-7 md:grid-cols-[14rem_1fr_auto] md:items-center md:gap-8">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="max-w-[56ch] leading-relaxed text-body">{p.text}</p>
            <a href="#contact" onClick={() => onSelect(p.subject)} className="btn btn-secondary min-h-11 justify-self-start px-5 text-sm" aria-label={`Send an enquiry: ${p.title}`}>
              Send an enquiry
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Partners;
