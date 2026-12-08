import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE.name}, founded by ${SITE.founder}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Built on service, rooted in Pakistan"
        subtitle="We are a grassroots community initiative serving families through clean water, education, healthcare, food support, and livelihoods."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src={IMAGES.about}
            alt="Community outreach"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2 className="font-display text-3xl text-forest-deep sm:text-4xl">
            Our mission
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            {SITE.name} exists to serve vulnerable communities across Pakistan
            with dignity and consistency. We focus on practical help that
            families can feel — water they can drink, schools their children can
            attend, healthcare they can access, and livelihoods they can own.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            We work only within Pakistan. Every project, donation, and volunteer
            hour is directed toward people and neighborhoods that need a steady
            helping hand.
          </p>
        </div>
      </section>

      <section className="section-pattern border-y border-line bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl text-forest-deep sm:text-4xl">
            Founder
          </h2>
          <div className="mt-8 flex max-w-3xl flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-gold/50">
              <Image
                src={IMAGES.founder}
                alt={SITE.founder}
                fill
                className="object-cover object-top"
                sizes="144px"
              />
            </div>
            <div className="border-l-4 border-gold pl-6">
            <p className="text-2xl font-bold text-forest-deep">
              {SITE.founder}
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Hamza leads The Helping Hand Community from Blue Area, Islamabad,
              coordinating field activities, donor relationships, and volunteer
              teams. The organization grew from a simple idea: show up for
              neighbors, stay accountable, and keep the work local.
            </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { label: "Based in", value: SITE.location },
              { label: "Phone", value: SITE.phone },
              { label: "Email", value: SITE.email },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-line bg-cream p-5">
                <p className="text-xs font-semibold tracking-wide text-gold-deep uppercase">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl text-forest-deep">How we work</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "Identify need",
              text: "We listen to communities and prioritize WASH, education, health, food, and livelihood gaps.",
            },
            {
              step: "02",
              title: "Mobilize support",
              text: "Donors and volunteers come together — funds for projects, hands for delivery.",
            },
            {
              step: "03",
              title: "Deliver & follow up",
              text: "We execute on the ground and stay in touch so help remains accountable and lasting.",
            },
          ].map((item) => (
            <li key={item.step} className="rounded-2xl border border-line bg-paper p-6">
              <span className="font-display text-3xl text-gold">{item.step}</span>
              <h3 className="font-display mt-2 text-2xl text-forest-deep">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
