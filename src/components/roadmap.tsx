const STEPS = [
  { title: "Pre-production", text: "Preparing the product and the route to making it.", current: true },
  { title: "Production", text: "Manufacturing begins once preparation and required approvals are complete.", current: false },
  { title: "Market", text: "Sales begin only after the product is cleared for sale.", current: false },
];

const Roadmap = () => (
  <section id="roadmap" className="on-dark section bg-ink text-white">
    <div className="wrap">
      <h2 className="h2 text-white">The path to market</h2>
      <ol className="mt-14 grid md:grid-cols-3">
        {STEPS.map((step) => (
          <li key={step.title} aria-current={step.current ? "step" : undefined} className={`relative border-l-2 pb-10 pl-8 last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-10 md:pt-9 ${step.current ? "border-citrus" : "border-white/20"}`}>
            <span aria-hidden="true" className={`absolute -left-[0.6rem] top-1 size-[1.1rem] rounded-full border-2 md:-top-[0.6rem] md:left-0 ${step.current ? "border-citrus bg-citrus" : "border-white/40 bg-ink"}`} />
            <h3 className="text-xl font-bold">{step.title}</h3>
            {step.current && <p className="mt-1 text-sm font-bold text-citrus">Current stage</p>}
            <p className="mt-3 max-w-[34ch] leading-relaxed text-white/75">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Roadmap;
