const DETAILS = [
  ["Made for", "Children first"],
  ["First markets", "Ethiopia and East Africa"],
  ["Key ingredient", "Vitamin C"],
  ["Sugar", "Designed to be sugar-free"],
  ["Stage", "Prototype developed"],
  ["Formulation and dosage", "Not yet final"],
];

const Product = () => (
  <section id="product" className="section">
    <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="h2">Our first product</h2>
        <p className="lead mt-6">
          Children need vitamin C, and a gummy is a form they already know. We
          want to offer it as a sweet they enjoy, without the added sugar
          parents worry about.
        </p>
        <p className="lead mt-4">
          We have developed a prototype. Next, research will settle the
          formulation, dosage and age guidance before anything goes on sale.
        </p>
      </div>
      <dl className="border-t-4 border-cobalt">
        {DETAILS.map(([term, value]) => (
          <div key={term} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-fg/10 py-4">
            <dt className="text-body">{term}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Product;
