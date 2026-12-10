import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { DonateForm } from "@/components/DonateForm";
import { IMAGES, projectImage } from "@/lib/images";
import { PROJECTS, SITE } from "@/lib/constants";

const galleryImages = IMAGES.gallery;

const features = [
  {
    title: "Pakistan Focused",
    text: "All work stays local",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    ),
  },
  {
    title: "Trusted Founder",
    text: SITE.founder,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
  {
    title: "Direct Impact",
    text: "Water · Education · Health",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M5 8l7-4 7 4M5 16l7 4 7-4" />
      </svg>
    ),
  },
  {
    title: "Always Reachable",
    text: SITE.phone,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h2a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16.9Z" />
      </svg>
    ),
  },
];

const services = [
  {
    title: "Clean Water",
    text: "WASH projects & safe drinking water for families.",
    image: IMAGES.wash,
  },
  {
    title: "Education",
    text: "Orphan schooling, books, and learning support.",
    image: IMAGES.education,
  },
  {
    title: "Healthcare",
    text: "Free medical camps and medicine outreach.",
    image: IMAGES.medical,
  },
  {
    title: "Food Support",
    text: "Ration packs and meals for struggling homes.",
    image: IMAGES.food,
  },
];

const impactStats = [
  { value: "6+", label: "Active Projects" },
  { value: "100%", label: "Pakistan Focused" },
  { value: "Islamabad", label: "Community Base" },
  { value: "Open", label: "Volunteer Roles" },
];

const reasons = [
  "Transparent project-based donations",
  "Volunteer-powered community delivery",
  "Focused only on Pakistan",
  "Founder-led accountability from Islamabad",
];

const involveOptions = [
  {
    title: "Donate",
    text: "Support a project with a secure bank transfer. Every amount goes to a clear cause.",
    href: "/donate",
    cta: "Donate Now",
    accent: "gold" as const,
  },
  {
    title: "Volunteer",
    text: "Join food drives, medical camps, education support, and community outreach.",
    href: "/volunteer",
    cta: "Join as Volunteer",
    accent: "forest" as const,
  },
  {
    title: "Partner With Us",
    text: "Collaborate on campaigns, sponsorships, or local community activities.",
    href: "/contact",
    cta: "Contact Us",
    accent: "forest" as const,
  },
];

const steps = [
  {
    n: "01",
    title: "Choose a Cause",
    text: "Pick WASH, education, medical, food, care, or livelihood.",
  },
  {
    n: "02",
    title: "Donate or Join",
    text: "Transfer via Meezan Bank or register as a volunteer.",
  },
  {
    n: "03",
    title: "We Deliver",
    text: "Our team carries out the work on the ground.",
  },
  {
    n: "04",
    title: "Stay Connected",
    text: "Confirm on WhatsApp and follow the impact.",
  },
];

const testimonials = [
  {
    quote:
      "The team showed up with ration packs when our neighborhood needed help the most. Clear, caring, and consistent.",
    name: "Community Neighbor",
    place: "Islamabad",
  },
  {
    quote:
      "Volunteering with Helping Hand felt organized and purposeful. Every weekend activity had a real outcome.",
    name: "Volunteer",
    place: "Rawalpindi",
  },
  {
    quote:
      "Donating to orphan education was simple. Bank details were clear and follow-up was respectful.",
    name: "Donor",
    place: "Pakistan",
  },
];

const faqItems = [
  {
    q: "Where do donations go?",
    a: "You choose a project — WASH, education, medical camps, food, orphan care, or livelihoods — and we route support accordingly.",
  },
  {
    q: "How do I transfer funds?",
    a: "After submitting the form, transfer to HAMZA AFTAB (Meezan Bank) and optionally confirm on WhatsApp.",
  },
  {
    q: "Can students volunteer?",
    a: "Yes. Students, working professionals, and others can register with their availability and skills.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-white to-forest-soft pt-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute bottom-10 left-0 h-56 w-56 rounded-full bg-forest/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
          <div>
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/80 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase shadow-sm">
              Islamabad · Serving Pakistan
            </p>
            <h1 className="animate-fade-up-delay mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-forest-deep sm:text-5xl lg:text-6xl">
              A helping hand for
              <span className="block text-forest">communities in Pakistan</span>
            </h1>
            <p className="animate-fade-up-delay-2 mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              From Blue Area, Islamabad we serve families through clean water,
              education, healthcare, food support, and livelihoods. Start your
              donation in a few simple steps.
            </p>
            <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
              <Link href="/volunteer" className="btn-outline-dark">
                Become a Volunteer
              </Link>
              <Link href="/projects" className="btn-primary">
                View Projects
              </Link>
            </div>
          </div>

          <div className="animate-fade-up-delay-2" id="donate">
            <p className="mb-3 text-center text-sm font-bold tracking-[0.14em] text-forest uppercase lg:text-left">
              Donate in 3 easy steps
            </p>
            <Suspense
              fallback={
                <div className="rounded-3xl border border-line bg-white p-8 text-sm text-muted shadow-xl">
                  Loading donation form…
                </div>
              }
            >
              <DonateForm compact />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Feature bar */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-10">
          {features.map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <span className="icon-circle shrink-0">{item.icon}</span>
              <div>
                <p className="text-sm font-bold text-ink">{item.title}</p>
                <p className="text-xs text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW: Impact stats */}
      <section className="bg-forest-deep py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Our Impact Focus
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Building hope where it matters
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/5 px-6 py-8 text-center backdrop-blur-sm transition hover:border-gold/40 hover:bg-white/10"
              >
                <p className="text-3xl font-extrabold text-gold sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-white/75">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-cream/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              What We Do
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Our Community Services
            </h2>
            <p className="mt-3 text-muted">
              Practical support across the causes that matter most to Pakistani families.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="group overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-forest-deep/20" />
                  <span className="icon-circle absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </div>
                <div className="px-2 py-4 text-center">
                  <h3 className="text-xl font-bold text-forest-deep">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="overflow-hidden bg-forest-deep py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Community work with clarity and care
            </h2>
            <p className="mt-4 max-w-lg text-white/75">
              Founded by {SITE.founder}, The Helping Hand Community keeps every
              project practical, local, and accountable — from first donation to
              final delivery.
            </p>
            <ul className="mt-8 space-y-3">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3 text-sm sm:text-base">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                    ✓
                  </span>
                  <span className="text-white/90">{reason}</span>
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-gold mt-8">
              Learn About Us
            </Link>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
            <div className="absolute inset-6 rounded-full border border-gold/40" />
            <div className="absolute inset-0 overflow-hidden rounded-full border-[6px] border-gold/70 shadow-2xl">
              <Image
                src={IMAGES.about}
                alt="Community service"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Leadership
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Meet the Founder
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-line bg-cream/50 shadow-xl">
              <div className="relative aspect-[3/4]">
                <Image
                  src={IMAGES.founder}
                  alt={`${SITE.founder} — Founder of ${SITE.name}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
              </div>
            </div>

            <div>
              <p className="text-sm font-bold tracking-[0.16em] text-gold uppercase">
                Founder
              </p>
              <h3 className="mt-2 text-3xl font-extrabold text-forest-deep sm:text-4xl">
                {SITE.founder}
              </h3>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Introducing Hamza Aftab, the visionary Founder of The Helping
                Hand Community. With his passion for humanity, dedication and
                commitment to serve those in need, he laid the foundation of
                this community to make a positive difference. His leadership
                inspires us all to work together for a better tomorrow.
              </p>
              <p className="mt-4 text-sm font-semibold text-forest">
                {SITE.name} | Together We Can Make a Difference.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary">
                  About Us
                </Link>
                <Link href="/contact" className="btn-outline-dark">
                  Contact Founder
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Gallery
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Moments from the field
            </h2>
            <p className="mt-3 text-muted">
              A glimpse of our community work, volunteers, and families we serve.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {galleryImages.map((src, index) => (
              <div
                key={src}
                className={`group relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm ${
                  index === 0 || index === 3
                    ? "md:row-span-1 aspect-[4/3]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={src}
                  alt={`Community gallery photo ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-forest-deep/0 transition group-hover:bg-forest-deep/15" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Our Projects
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Causes You Can Support
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PROJECTS.slice(0, 3).map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-3xl border border-line bg-cream/40 p-3 shadow-sm transition hover:shadow-lg"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                  <Image
                    src={projectImage(project.imageKey)}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="px-2 py-4">
                  <h3 className="text-xl font-bold text-forest-deep">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.short}
                  </p>
                  <Link
                    href={`/donate?project=${project.id}`}
                    className="mt-3 inline-flex text-sm font-semibold text-gold-deep hover:text-forest"
                  >
                    Donate to this project →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/projects" className="btn-outline-dark">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* NEW: Get involved */}
      <section className="bg-cream/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Get Involved
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Three ways to lend a hand
            </h2>
            <p className="mt-3 text-muted">
              Whether you give time, funds, or connections — there is a place for you.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {involveOptions.map((option) => (
              <article
                key={option.title}
                className="flex flex-col rounded-3xl border border-line bg-white p-7 shadow-sm"
              >
                <span
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-extrabold ${
                    option.accent === "gold"
                      ? "bg-gold text-ink"
                      : "bg-forest-soft text-forest"
                  }`}
                >
                  {option.title.slice(0, 1)}
                </span>
                <h3 className="text-xl font-bold text-forest-deep">
                  {option.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {option.text}
                </p>
                <Link
                  href={option.href}
                  className={`mt-6 ${
                    option.accent === "gold" ? "btn-gold" : "btn-primary"
                  } !py-2.5 text-sm`}
                >
                  {option.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Volunteer spotlight */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src={IMAGES.founderEvent}
              alt="Volunteers serving the community"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-white/95 p-4 shadow-lg">
              <p className="text-sm font-bold text-forest-deep">
                Volunteers make every drive possible
              </p>
              <p className="mt-1 text-xs text-muted">
                Food distribution · Medical camps · Education support
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Volunteer With Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Your time can change a family&apos;s day
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Register once and join upcoming activities across Islamabad and
              beyond. Flexible roles for students and working professionals.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              {[
                "Weekend and evening opportunities",
                "Field support and event organization",
                "Skills-based roles welcome",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest-deep">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/volunteer" className="btn-primary mt-8">
              Register as Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Words from our community
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name + item.place}
                className="rounded-3xl border border-line bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <p className="text-4xl leading-none text-gold/70" aria-hidden>
                  “
                </p>
                <div className="mt-2 flex gap-1 text-gold" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-muted">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-soft text-forest"
                    aria-hidden
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
                      <path d="M4 20a8 8 0 0 1 16 0" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">{item.name}</p>
                    <p className="text-xs text-muted">{item.place}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              Process
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              How It Works
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.n} className="relative text-center">
                {index < steps.length - 1 && (
                  <span
                    className="absolute top-8 left-[60%] hidden h-px w-[80%] bg-gradient-to-r from-gold to-transparent lg:block"
                    aria-hidden
                  />
                )}
                <span className="icon-circle mx-auto text-sm font-bold">
                  {step.n}
                </span>
                <h3 className="mt-4 text-lg font-bold text-forest-deep">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: FAQ */}
      <section className="bg-cream/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-gold uppercase">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-deep sm:text-4xl">
              Common questions
            </h2>
          </div>
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {faqItems.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-line bg-white px-5 py-4 shadow-sm open:shadow-md"
              >
                <summary className="cursor-pointer list-none text-left text-base font-bold text-forest-deep marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-gold transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep text-white shadow-xl">
            <div className="absolute -top-16 -right-10 h-48 w-48 rounded-full bg-gold/20 blur-3xl" aria-hidden />
            <div className="grid items-center lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative px-8 py-12 sm:px-12 sm:py-14">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to make a difference today?
                </h2>
                <p className="mt-4 max-w-xl text-white/75">
                  Support a project or join as a volunteer. Every contribution
                  builds stronger communities across Pakistan.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/donate" className="btn-gold">
                    Donate Now
                  </Link>
                  <Link href="/contact" className="btn-outline">
                    Contact Us
                  </Link>
                </div>
              </div>
              <div className="relative hidden h-full min-h-[280px] lg:block">
                <div className="absolute inset-y-0 right-0 w-[115%] overflow-hidden rounded-l-[999px]">
                  <Image
                    src={IMAGES.founderFull}
                    alt="Community gathering"
                    fill
                    className="object-cover object-top"
                    sizes="40vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
