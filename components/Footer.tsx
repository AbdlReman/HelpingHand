import Link from "next/link";
import { Logo } from "@/components/Logo";
import { NAV_LINKS, PROJECTS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto bg-forest-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="rounded-xl bg-white/95 p-2 inline-block">
            <Logo />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            {SITE.tagline}. Grassroots community work focused only on Pakistan —
            clean water, education, healthcare, food support & livelihoods.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-gold-light transition hover:bg-gold hover:text-ink"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.98.58 3.82 1.58 5.38L2 22l4.95-1.63a9.84 9.84 0 0 0 5.09 1.4h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.75 13.99c-.24.68-1.4 1.25-1.93 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.4-.14-.2-1.16-1.54-1.16-2.94 0-1.4.73-2.08 1-2.36.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.2-.15.31-.3.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.56.16.28.73 1.2 1.57 1.95 1.08.96 1.98 1.26 2.26 1.4.28.14.44.12.6-.07.17-.2.7-.81.89-1.09.19-.28.38-.23.64-.14.26.1 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.7-.17 1.38z" />
              </svg>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-gold-light transition hover:bg-gold hover:text-ink"
              aria-label="Email"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16v12H4z" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-[0.14em] text-gold uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-gold-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-[0.14em] text-gold uppercase">
            Our Projects
          </h3>
          <ul className="mt-4 space-y-2.5">
            {PROJECTS.slice(0, 5).map((project) => (
              <li key={project.id}>
                <Link
                  href={`/donate?project=${project.id}`}
                  className="text-sm text-white/70 transition hover:text-gold-light"
                >
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-[0.14em] text-gold uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex gap-3">
              <span className="mt-0.5 text-gold">☎</span>
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-gold-light">
                {SITE.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 text-gold">✉</span>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-gold-light">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 text-gold">📍</span>
              <span>{SITE.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/contact" className="hover:text-white/80">
              Privacy
            </Link>
            <Link href="/admin" className="hover:text-white/80">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
