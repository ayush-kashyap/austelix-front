"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import ButtonLink from "@/components/button-link";
import ThemeSwitcher from "@/components/theme-switcher";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { key: "home", href: "/", label: "Home" },
  { key: "services", href: "/services", label: "Services" },
  { key: "about", href: "/about-us", label: "About Us" },
  { key: "work", href: "/work", label: "Work" },
  { key: "blog", href: "/blogs", label: "Blog" },
  { key: "contact", href: "/contact-us", label: "Contact Us" },
];

function NavLink({ item, active, onNavigate, mobile = false }) {
  const isActive = active === item.key;

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "ax-focus relative transition-colors",
        mobile
          ? "flex items-center justify-between border-b border-line py-4 text-2xl font-bold tracking-tight text-ink"
          : "flex h-full items-center px-3.5 text-[15px] font-semibold text-ink-2 hover:text-ink",
        isActive && !mobile && "text-ink",
        isActive && mobile && "text-brand-text"
      )}
    >
      {item.label}
      {/* Slanted at the same angle as the AX mark */}
      {isActive && (
        <span
          aria-hidden="true"
          className={cn(
            "-skew-x-[28deg] bg-brand",
            mobile ? "mr-1.5 h-5 w-2" : "absolute inset-x-3.5 bottom-0 h-[3px]"
          )}
        />
      )}
    </Link>
  );
}

function Header({ active }) {
  const pathname = usePathname();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(64);
  const [menuState, setMenuState] = useState({ open: false, path: pathname });
  const menuOpen = menuState.open && menuState.path === pathname;

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    function updateHeight() {
      setHeaderHeight(header.offsetHeight);
    }

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setMenuState((prev) => ({ ...prev, open: false }));

    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  function toggleMenu() {
    setMenuState((prev) =>
      prev.open && prev.path === pathname
        ? { open: false, path: pathname }
        : { open: true, path: pathname }
    );
  }

  function closeMenu() {
    setMenuState({ open: false, path: pathname });
  }

  return (
    <>
      <a
        href="#main"
        className="ax-focus fixed left-4 top-3 z-[60] -translate-y-24 rounded-[10px] bg-ink px-5 py-3 font-manrope font-bold text-canvas focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-50 border-b border-line font-manrope text-ink transition-colors duration-200",
          menuOpen ? "bg-surface" : "bg-surface/97 backdrop-blur-md"
        )}
      >
        <div className="ax-container flex h-16 items-center justify-between gap-6 lg:h-[76px]">
          <Link
            href="/"
            aria-label="Austelix home"
            onClick={closeMenu}
            className="ax-focus flex items-center gap-3 rounded-md"
          >
            <Image
              src="/logo-transparent.png"
              width={76}
              height={44}
              alt=""
              loading="eager"
              className="h-8 w-auto dark:hidden lg:h-10"
            />
            <Image
              src="/logo-on-dark.png"
              width={76}
              height={44}
              alt=""
              loading="eager"
              className="hidden h-8 w-auto dark:block lg:h-10"
            />
            <span className="text-[22px] font-extrabold tracking-[-0.03em] lg:text-2xl">Austelix</span>
          </Link>

          <nav className="hidden h-full lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.key} item={item} active={active} />
            ))}
          </nav>

          <div className="flex items-center gap-1 lg:gap-3">
            <ThemeSwitcher />
            <ButtonLink href="/contact-us" size="md" className="hidden lg:inline-flex">
              Start a project
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              className="ax-focus -mr-2.5 grid h-11 w-11 cursor-pointer place-items-center rounded-[10px] transition-colors hover:bg-surface-2 lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={toggleMenu}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        style={{ top: headerHeight }}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-surface px-5 pb-8 pt-2 font-manrope transition-[opacity,visibility] duration-200 ease-out md:px-8 lg:hidden",
          menuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        )}
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.key}
            item={item}
            active={active}
            onNavigate={closeMenu}
            mobile
          />
        ))}
        <ButtonLink href="/contact-us" onClick={closeMenu} className="mt-8 w-full shrink-0">
          Start a project
        </ButtonLink>
      </nav>
    </>
  );
}

export default Header;
