import Company from "@/components/company";
import Enquiry from "@/components/enquiry";
import Faq from "@/components/faq";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Product from "@/components/product";
import Roadmap from "@/components/roadmap";

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <a href="#main" className="sr-only z-[60] rounded bg-surface p-3 font-bold focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Product />
        <Roadmap />
        <Enquiry>
          <Company />
          <Faq />
        </Enquiry>
      </main>
      <Footer />
    </div>
  );
}
