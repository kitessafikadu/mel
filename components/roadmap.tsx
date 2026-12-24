const STEPS = [
  { title: "Prototype", text: "Our first sugar-free vitamin C gummy has been developed.", status: "Done" },
  { title: "Pre-production", text: "We are looking for a research partner, funding and a manufacturer.", status: "Current stage" },
  { title: "Production", text: "Manufacturing begins once research and required approvals are complete.", status: "" },
  { title: "Market", text: "Sales start in Ethiopia, then East Africa, once the product is cleared for sale.", status: "" },
];

const Roadmap = () => (
  <section id="roadmap" className="on-dark section bg-ink text-white">
    <div className="wrap">
      <h2 className="h2 text-white">The path to market</h2>
      <ol className="mt-14 grid md:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.title} aria-current={step.status === "Current stage" ? "step" : undefined} className={`relative border-l-2 pb-10 pl-8 last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-10 md:pt-9 ${step.status ? "border-citrus" : "border-white/20"}`}>
            <span aria-hidden="true" className={`absolute -left-[0.6rem] top-1 size-[1.1rem] rounded-full border-2 md:-top-[0.6rem] md:left-0 ${step.status ? "border-citrus bg-citrus" : "border-white/40 bg-ink"}`} />
            <h3 className="text-xl font-bold">{step.title}</h3>
            {step.status && <p className="mt-1 text-sm font-bold text-citrus">{step.status}</p>}
            <p className="mt-3 max-w-[34ch] leading-relaxed text-white/75">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Roadmap;
