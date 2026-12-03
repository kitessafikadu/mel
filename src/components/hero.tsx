import GummyArt from "@/components/gummy-art";

const Hero = () => (
  <section id="home" className="bg-zest">
    <div className="wrap grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <h1 className="text-[2.6rem] font-extrabold leading-[1.08] tracking-tight md:text-6xl">
          A vitamin C gummy, now in pre-production
        </h1>
        <p className="lead mt-6">
          Mel Medicated Confectionery PLC is preparing its first product and
          looking for partners to help bring it to production.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#partners" className="btn btn-primary">Partner with us</a>
          <a href="#roadmap" className="btn btn-secondary">View the roadmap</a>
        </div>
        <p className="mt-6 flex items-center gap-2.5 text-sm font-semibold text-body">
          <span className="size-2.5 rounded-full bg-citrus-deep" aria-hidden="true" />
          Not yet on sale
        </p>
      </div>
      <GummyArt />
    </div>
  </section>
);

export default Hero;
