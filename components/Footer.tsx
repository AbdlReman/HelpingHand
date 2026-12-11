import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
import { NAV_LINKS, PROJECTS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto bg-forest-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="text-lg font-bold text-gold-light">{SITE.shortName}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            {SITE.tagline}. Grassroots community work focused only on Pakistan —
            clean water, education, healthcare, food support & livelihoods.
          </p>
          <SocialLinks className="mt-5" />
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
          <p>
            © 2026 {SITE.name}. All rights reserved.
            <span className="mx-2 text-white/25">·</span>
            <a
              href="https://devtyx.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/45 hover:text-white/80"
            >
              Design by DEVTYX
            </a>
          </p>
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
