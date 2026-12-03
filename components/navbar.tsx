"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" onClick={close}>
          <Image src="/assets/logos/logo.webp" alt="Mel Medicated Confectionery PLC, home" width={640} height={274} priority sizes="131px" className="h-14 w-auto" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} className="text-[0.95rem] font-semibold text-body hover:text-cobalt">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary min-h-11 px-5">Contact us</a>
        </nav>
        <button type="button" className="-mr-2 p-3 lg:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-menu" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      {isOpen && (
        <nav id="mobile-menu" aria-label="Main" className="wrap absolute inset-x-0 flex flex-col border-b border-ink/10 bg-white pb-5 shadow-lg lg:hidden">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} onClick={close} className="border-b border-ink/10 py-4 font-semibold">
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={close} className="btn btn-primary mt-5">Contact us</a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
