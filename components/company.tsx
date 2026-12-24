import Image from "next/image";

const Company = () => (
  <section id="company" className="section bg-mist">
    <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="h2">Why Mel exists</h2>
        <p className="lead mt-6">
          Bethlehem Tesfaye founded Mel to help prevent vitamin C deficiency
          with something children look forward to: a sweet, sugar-free gummy.
        </p>
        <p className="lead mt-4">
          We are starting in Ethiopia, with the rest of East Africa next.
        </p>
      </div>
      <figure className="flex flex-col items-center gap-5 self-center rounded-2xl bg-surface p-6 text-center sm:flex-row sm:gap-7 sm:text-left">
        <Image src="/assets/team/bethlehem-tesfaye.webp" alt="Bethlehem Tesfaye" width={348} height={348} sizes="176px" quality={75} className="size-44 shrink-0 rounded-2xl rounded-tr-[3.5rem] object-cover" />
        <figcaption>
          <h3 className="text-2xl font-bold">Bethlehem Tesfaye</h3>
          <p className="mt-1 text-body">Founder and CEO</p>
          <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-12 rounded-full bg-citrus sm:mx-0" />
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Company;
