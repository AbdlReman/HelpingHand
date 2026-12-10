type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
};

export function PageHero({ title, subtitle, eyebrow }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-deep pt-[8.5rem]">
      <div className="absolute inset-0 opacity-40" aria-hidden>
        <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-48 w-48 rounded-full bg-forest/40 blur-2xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {eyebrow && (
          <p className="animate-fade-up text-sm font-bold tracking-[0.2em] text-gold uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="animate-fade-up-delay mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
      <div className="hero-wave" aria-hidden>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="M0,40 C240,90 480,0 720,30 C960,60 1200,90 1440,36 L1440,90 L0,90 Z"
          />
        </svg>
      </div>
    </section>
  );
}
