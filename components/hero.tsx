import GummyArt from "@/components/gummy-art";

const Hero = () => (
  <section id="home" className="bg-zest">
    <div className="wrap grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <h1 className="text-[2.6rem] font-extrabold leading-[1.08] tracking-tight md:text-6xl">
          Vitamin C made sweet, without the sugar
        </h1>
        <p className="lead mt-6">
          Mel is developing sugar-free gummies to help tackle vitamin C
          deficiency, starting with children in Ethiopia and East Africa. Our
          prototype is ready. Now we need partners to take it further.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#partners" className="btn btn-primary">Partner with us</a>
          <a href="#roadmap" className="btn btn-secondary">See our progress</a>
        </div>
      </div>
      <GummyArt />
    </div>
  </section>
);

export default Hero;
