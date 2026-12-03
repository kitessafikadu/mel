const Company = () => (
  <section id="company" className="section bg-mist">
    <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="h2">The company</h2>
        <p className="lead mt-6">
          Mel Medicated Confectionery PLC is an early-stage company working to
          bring a vitamin C gummy to production.
        </p>
      </div>
      <div className="flex items-center gap-5 self-center rounded-2xl bg-white p-7">
        <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-cobalt text-2xl font-extrabold text-white">BT</span>
        <div>
          <h3 className="text-xl font-bold">Bethlehem Tesfaye</h3>
          <p className="text-body">Founder and CEO</p>
        </div>
      </div>
    </div>
  </section>
);

export default Company;
