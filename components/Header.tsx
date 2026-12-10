"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      {/* Top bar */}
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Logo />

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/contact"
              className="text-sm font-medium text-ink/70 transition hover:text-forest"
            >
              Contact Us
            </Link>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="text-sm font-medium text-ink/70 transition hover:text-forest"
            >
              {SITE.phone}
            </a>
            <Link href="/donate" className="btn-gold !rounded-md !px-5 !py-2.5 text-sm">
              Donate Now
            </Link>
            <SocialLinks variant="dark" className="!gap-2" />
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-forest lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Nav bar */}
      <div className="bg-forest">
        <nav className="mx-auto hidden max-w-7xl items-center gap-1 px-4 sm:px-6 lg:flex lg:px-8">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-forest-deep text-gold-light"
                    : "text-white/90 hover:bg-forest-deep/60 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {open && (
        <div className="border-b border-line bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-forest-soft"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-forest-soft">
              Contact Us
            </Link>
            <Link href="/donate" className="btn-gold mt-2 text-center text-sm">
              Donate Now
            </Link>
            <SocialLinks variant="dark" className="mt-3" />
          </nav>
        </div>
      )}
    </header>
  );
}
