const DETAILS = [
  ["Format", "Gummy"],
  ["Key ingredient", "Vitamin C"],
  ["Stage", "Pre-production"],
  ["Formulation and dosage", "Not yet final"],
  ["Labelling", "Not yet final"],
  ["Availability", "Not yet on sale"],
];

const Product = () => (
  <section id="product" className="section">
    <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="h2">Our first product</h2>
        <p className="lead mt-6">
          We are developing vitamin C in gummy form, a familiar format that is
          simple to take.
        </p>
        <p className="lead mt-4">
          Details will be published as they are confirmed. We would rather show
          what is still open than promise what is not settled.
        </p>
      </div>
      <dl className="border-t-4 border-cobalt">
        {DETAILS.map(([term, value]) => (
          <div key={term} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-ink/10 py-4">
            <dt className="text-body">{term}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Product;
