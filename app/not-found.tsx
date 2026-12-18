import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
        404
      </p>
      <h1 className="mt-3 text-4xl font-extrabold text-forest-deep">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you are looking for is not available. Go back home or contact
        The Helping Hand Community.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Home
        </Link>
        <Link href="/contact" className="btn-outline-dark">
          Contact
        </Link>
      </div>
    </section>
  );
}
