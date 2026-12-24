import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { EMAIL, LOCATION, PHONE, PHONE_HREF } from "@/data/site";
import SocialLinks from "./social-links";

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about-us", label: "About Us" },
  { href: "/work", label: "Work" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact-us", label: "Contact Us" },
];

const LINK = "ax-focus inline-block rounded-sm py-1.5 text-ink-2 transition-colors hover:text-ink";

/** Always dark: the `dark` class re-scopes the theme tokens. */
function Footer() {
  return (
    <footer className="dark border-t border-line bg-canvas font-manrope text-ink">
      <div className="ax-container grid grid-cols-2 gap-x-6 gap-y-10 pb-12 pt-16 lg:grid-cols-[1.5fr_0.7fr_1.5fr_1.1fr] lg:gap-14 lg:pt-20">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="ax-focus inline-flex items-center gap-3 rounded-md" aria-label="Austelix home">
            <Image src="/logo-on-dark.png" width={76} height={44} alt="" className="h-10 w-auto" />
            <span className="text-2xl font-extrabold tracking-[-0.03em]">Austelix</span>
          </Link>
          <p className="mt-5 max-w-[32ch] leading-relaxed text-ink-2">
            Intelligent Core, Powerful Brands. We build digital products that solve real
            problems.
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Footer">
          <h2 className="font-bold">Company</h2>
          <ul className="mt-3">
            {PAGES.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-bold">Services</h2>
          <ul className="mt-3 xl:columns-2 xl:gap-8">
            {services.map(({ title }) => (
              <li key={title} className="break-inside-avoid">
                <Link href="/services" className={LINK}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-bold">Let&apos;s talk</h2>
          <ul className="mt-3">
            <li>
              <a href={`mailto:${EMAIL}`} className={LINK}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={PHONE_HREF} className={LINK}>
                {PHONE}
              </a>
            </li>
            <li className="py-1.5 text-ink-2">{LOCATION}</li>
          </ul>
        </div>
      </div>

      <div className="ax-container">
        <p className="border-t border-line py-6 text-sm text-ink-2">
          © 2026 Austelix. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
