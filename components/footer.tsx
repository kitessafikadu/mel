import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

const Footer = () => (
  <footer className="on-dark bg-night py-14 text-white/75">
    <div className="wrap">
      <div className="flex flex-col justify-between gap-8 md:flex-row">
        <div>
          <Image src="/assets/logos/logo-reversed.svg" alt="Mel" width={332} height={138} unoptimized className="h-12 w-auto" />
          <p className="mt-4 text-lg font-bold text-white">Mel Medicated Confectionery PLC</p>
          <p className="mt-2">Sweetening the path to better health</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap content-start gap-x-7 gap-y-3">
          {[...NAV_LINKS, { name: "Contact", href: "/#contact" }, { name: "Privacy", href: "/privacy" }].map((link) => (
            <Link key={link.name} href={link.href} className="font-semibold hover:text-white">{link.name}</Link>
          ))}
        </nav>
      </div>
      <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-sm md:flex-row">
        <p>No product described here is on sale. Nothing on this site is medical advice.</p>
        <p>© {new Date().getFullYear()} Mel Medicated Confectionery PLC</p>
      </div>
    </div>
  </footer>
);

export default Footer;
