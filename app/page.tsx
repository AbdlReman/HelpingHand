import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { DonateForm } from "@/components/DonateForm";
import { IMAGES, projectImage } from "@/lib/images";
import { PROJECTS, SITE } from "@/lib/constants";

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

const reasons = [
  "Transparent project-based donations",
  "Volunteer-powered community delivery",
  "Focused only on Pakistan",
  "Founder-led accountability from Islamabad",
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

export default function HomePage() {
  return (
    <>
      {/* Hero — no background image, donation stepper form */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-white to-forest-soft pt-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute bottom-10 left-0 h-56 w-56 rounded-full bg-forest/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
          <div>
            <p className="animate-fade-up text-sm font-semibold tracking-[0.22em] text-gold-deep uppercase">
              Serve · Support · Build
            </p>
            <h1 className="animate-fade-up-delay mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-forest-deep sm:text-5xl lg:text-6xl">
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
      <section className="relative z-10 -mt-2 bg-white">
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
              <article key={service.title} className="group text-center">
                <div className="relative mx-auto aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-forest-deep/25" />
                  <span className="icon-circle absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-forest-deep">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.text}
                </p>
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
                alt={SITE.founder}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects / Fleet style */}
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
              <article key={project.id} className="group">
                <div className="relative aspect-[16/11] overflow-hidden rounded-3xl">
                  <Image
                    src={projectImage(project.imageKey)}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="mt-5 text-xl font-bold text-forest-deep">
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
                className="rounded-3xl border border-line bg-white p-6 shadow-sm"
              >
                <div className="flex gap-1 text-gold" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-muted">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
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

      {/* Bottom CTA */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep text-white">
            <div className="grid items-center lg:grid-cols-[1.2fr_0.8fr]">
              <div className="px-8 py-12 sm:px-12 sm:py-14">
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
                    src={IMAGES.founderEvent}
                    alt="Community gathering"
                    fill
                    className="object-cover"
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
