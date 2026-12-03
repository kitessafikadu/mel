import { useState } from "react";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Product from "@/components/product";
import Roadmap from "@/components/roadmap";
import Partners from "@/components/partners";
import Company from "@/components/company";
import FAQSection from "@/components/faq-section";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

function App() {
  const [subject, setSubject] = useState("");

  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-ink">
      <a href="#main" className="sr-only z-[60] rounded bg-white p-3 font-bold focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Product />
        <Roadmap />
        <Partners onSelect={setSubject} />
        <Company />
        <FAQSection />
        <Contact subject={subject} onSubjectChange={setSubject} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
