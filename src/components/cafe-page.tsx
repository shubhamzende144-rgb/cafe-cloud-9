import { useEffect, useMemo, useRef, useState } from "react";
import {
  Clock,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  CAFE,
  GALLERY,
  MENU,
  REVIEWS,
  lowestPrice,
  marqueeNames,
  rupee,
} from "@/data/cafe";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return <img src="/favicon.svg" alt="" className={className} />;
}

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 14.04c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.36c.24-.28.64-.41 1.02-.41.12 0 .23 0 .33.01.3.01.45.03.65.5.24.58.82 2 .89 2.15.07.14.12.32.02.5-.1.2-.14.32-.28.49-.14.17-.3.38-.42.51-.14.14-.28.29-.12.56.16.27.72 1.18 1.54 1.91 1.06.94 1.95 1.23 2.22 1.37.28.14.44.12.6-.07.16-.2.7-.81.88-1.09.18-.28.38-.23.64-.14.26.1 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.68-.17 1.36z" />
    </svg>
  );
}

function CountUp({
  value,
  decimals = 0,
  prefix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
}) {
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started.current) return;
        started.current = true;
        if (reduce) {
          setShown(value);
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 1100);
          const eased = 1 - (1 - progress) ** 3;
          setShown(value * eased);
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {prefix}
      {shown.toFixed(decimals)}
    </span>
  );
}

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: CAFE.name,
  image: "/images/hero.jpg",
  servesCuisine: ["Burger", "Sandwich", "Pizza", "Fast Food", "Beverages"],
  priceRange: "₹",
  telephone: CAFE.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: CAFE.streetAddress,
    addressLocality: CAFE.locality,
    addressRegion: CAFE.region,
    postalCode: CAFE.postalCode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CAFE.lat,
    longitude: CAFE.lng,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: CAFE.opens,
    closes: CAFE.closes,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: String(CAFE.rating),
    bestRating: "5",
  },
  hasMenu: "https://www.zomato.com/pune/cafe-cloud-9-pimpri/menu",
};

export function CafePage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryId, setCategoryId] = useState(MENU[0]?.id ?? "aloo-tikki");
  const [reviewIndex, setReviewIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const heroPhoto = useRef<HTMLImageElement>(null);
  const fromPrice = lowestPrice();
  const names = useMemo(() => marqueeNames(), []);
  const category = MENU.find((entry) => entry.id === categoryId) ?? MENU[0];

  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onScroll = () => {
      if (!heroPhoto.current) return;
      heroPhoto.current.style.transform = `translate3d(0, ${window.scrollY * 0.22}px, 0) scale(1.08)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setReviewIndex((current) => (current + 1) % REVIEWS.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((current) => ((current ?? 0) + 1) % GALLERY.length);
      if (event.key === "ArrowLeft")
        setLightbox((current) => ((current ?? 0) - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const review = REVIEWS[reviewIndex];

  return (
    <div className="overflow-x-hidden bg-bg text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-sun focus:px-4 focus:py-2"
      >
        Skip to menu
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all ${
          scrolled ? "bg-bg/80 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex min-h-11 items-center gap-2">
            <Logo />
            <span className="font-display text-xl leading-none font-semibold tracking-tight">
              Cloud 9
            </span>
          </a>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {NAV.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-ink/80 hover:text-accent">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={CAFE.whatsapp}
              className="btn-sheen hidden min-h-11 items-center rounded-full px-4 text-sm font-semibold md:inline-flex"
            >
              WhatsApp
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-surface md:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="border-t border-line bg-bg px-4 py-3 md:hidden" aria-label="Mobile">
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block min-h-11 py-2 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section className="relative flex min-h-screen items-end overflow-hidden">
          <img
            ref={heroPhoto}
            src="/images/hero.jpg"
            alt="Cafe Cloud 9 dining room in Pimpri, yellow walls, blue chairs and cloud-shaped tables"
            className="hero-photo absolute inset-0 h-[120%] w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-linear-to-t from-hero via-hero/70 to-hero/25" />
          <Cloud className="cloud top-24 left-6 w-28 opacity-80" />
          <Cloud className="cloud-slow top-16 right-8 w-40 opacity-70" />
          <Cloud className="cloud-mid top-40 right-1/3 w-24 opacity-60" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-28 pb-16 text-cream">
            <p className="rise mb-4 inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1 text-sm font-medium backdrop-blur-sm">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Sant Tukaram Nagar, Pimpri
            </p>
            <p className="rise rise-2 font-display text-lg font-medium text-sun">Cafe Cloud 9</p>
            <h1 className="rise rise-2 mt-2 max-w-3xl font-display text-4xl leading-tight font-semibold sm:text-6xl">
              {CAFE.tagline}
            </h1>
            <div className="rise rise-3 mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#menu" className="btn-sun inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold">
                View Menu
              </a>
              <a
                href={CAFE.whatsapp}
                className="btn-sheen inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Order on WhatsApp
              </a>
            </div>
            <div className="rise rise-4 mt-6 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-sun px-3 py-1 font-semibold text-ink">
                <CountUp value={CAFE.rating} decimals={1} />
                <Star className="h-4 w-4 fill-ink" aria-hidden="true" />
                on Google
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1 backdrop-blur-sm">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {CAFE.hoursLabel}
              </span>
            </div>
          </div>
        </section>

        <div className="overflow-hidden bg-accent text-on-accent">
          <div className="marquee-track flex gap-8 py-3 font-display text-sm font-medium whitespace-nowrap">
            {[0, 1].map((copy) => (
              <p key={copy} className="flex gap-8 px-4" aria-hidden={copy === 1}>
                {names.map((name) => (
                  <span key={`${copy}-${name}`} className="inline-flex items-center gap-8">
                    {name}
                    <span className="text-sun" aria-hidden="true">
                      ·
                    </span>
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>

        <section id="about" className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div data-reveal>
            <p className="font-display text-sm font-semibold tracking-wide text-accent uppercase">The hangout</p>
            <h2 className="mt-2 font-display text-4xl font-semibold">A neighbourhood table in Pimpri</h2>
            <p className="mt-4 text-lg text-muted">
              Cafe Cloud 9 is the friendly corner opposite Rajrajeshwari Hostel, a short walk from the Fire
              Brigade Office in Sant Tukaram Nagar. Friends drop in for snacks that taste like a treat and
              cost like a weekday — burgers, sandwiches, wraps, pizzas and cold coffee, with an owner who
              actually likes having you around.
            </p>
            <p className="mt-3 text-lg text-muted">
              The tables are cloud-shaped on purpose. The yellow wall has heard a lot of good stories. Come
              hungry, stay for another coffee, leave still on Cloud 9.
            </p>
            <p className="mt-5 inline-flex rounded-full bg-sun px-4 py-2 text-sm font-semibold">
              Snacks from {rupee(fromPrice)} · about {rupee(CAFE.priceForTwo)} for two
            </p>
          </div>
          <figure data-reveal className="overflow-hidden rounded-card shadow-lg">
            <img
              src="/images/gallery/hangout.jpg"
              alt="A full house of friends eating together at Cafe Cloud 9"
              className="aspect-4/3 w-full object-cover"
              loading="lazy"
            />
          </figure>
        </section>

        <section id="menu" className="bg-sky py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-display text-sm font-semibold tracking-wide text-accent uppercase">
                  Pocket-friendly menu
                </p>
                <h2 className="mt-2 font-display text-4xl font-semibold">Real prices. No surprises.</h2>
                <p className="mt-3 max-w-xl text-muted">
                  Every name and price is from the cafe menu. Aloo tikki starts at{" "}
                  <span className="font-semibold text-ink">{rupee(fromPrice)}</span>, most burgers sit at ₹50,
                  and an 8 inch pizza starts at ₹100.
                </p>
              </div>
              <p className="font-display text-5xl font-semibold text-accent">
                <CountUp value={fromPrice} prefix="₹" />
                <span className="ml-2 align-middle font-sans text-base font-medium text-muted">onwards</span>
              </p>
            </div>

            <div
              data-reveal
              className="mt-8 flex gap-2 overflow-x-auto pb-2"
              role="tablist"
              aria-label="Menu categories"
            >
              {MENU.map((entry) => {
                const selected = entry.id === category?.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${
                      selected ? "bg-accent text-on-accent" : "bg-surface text-ink"
                    }`}
                    onClick={() => setCategoryId(entry.id)}
                  >
                    {entry.label}
                  </button>
                );
              })}
            </div>

            {category?.note ? (
              <p className="mt-4 inline-flex rounded-full bg-sun px-3 py-1 text-sm font-semibold">{category.note}</p>
            ) : null}

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <figure className="overflow-hidden rounded-card bg-surface shadow-md lg:sticky lg:top-24">
                <img
                  src={category?.image}
                  alt={category?.imageAlt ?? ""}
                  className="aspect-4/3 w-full object-cover"
                />
                <figcaption className="flex items-center justify-between gap-3 p-4">
                  <span className="font-display text-2xl font-semibold">{category?.label}</span>
                  <span className="rounded-full bg-sky px-3 py-1 text-sm font-semibold text-accent">
                    from {rupee(Math.min(...(category?.items.map((item) => item.price) ?? [0])))}
                  </span>
                </figcaption>
              </figure>
              <ul className="grid gap-3 sm:grid-cols-2">
                {category?.items.map((item) => (
                  <li key={item.name}>
                    <article className="dish-card flex min-h-24 items-center justify-between gap-3 rounded-card bg-surface p-4 shadow-md">
                      <h3 className="font-display text-lg leading-snug font-semibold">{item.name}</h3>
                      <p className="shrink-0 rounded-full bg-sun px-3 py-1 font-display text-lg font-semibold">
                        {rupee(item.price)}
                      </p>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div data-reveal className="mb-8 max-w-xl">
            <p className="font-display text-sm font-semibold tracking-wide text-accent uppercase">The room</p>
            <h2 className="mt-2 font-display text-4xl font-semibold">Yellow walls. Cloud tables. Good company.</h2>
          </div>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {GALLERY.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                className="gallery-tile mb-4 block w-full overflow-hidden rounded-card break-inside-avoid shadow-md"
                onClick={() => setLightbox(index)}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`w-full object-cover ${photo.span === "tall" ? "aspect-3/4" : photo.span === "wide" ? "aspect-video" : "aspect-square"}`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </section>

        <section id="reviews" className="bg-ink py-16 text-cream md:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <p className="font-display text-sm font-semibold tracking-wide text-sun uppercase">Loved nearby</p>
            <h2 className="mt-2 font-display text-4xl font-semibold">What people say</h2>
            <div
              className="mt-8"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <blockquote className="font-display text-3xl leading-snug font-semibold sm:text-4xl">
                “{review?.quote}”
              </blockquote>
              <p className="mt-4 text-sm text-cream/70">{review?.who}</p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-cream/10"
                  aria-label="Previous review"
                  onClick={() => setReviewIndex((current) => (current - 1 + REVIEWS.length) % REVIEWS.length)}
                >
                  <ChevronLeft />
                </button>
                {REVIEWS.map((entry, index) => (
                  <button
                    key={entry.quote}
                    type="button"
                    aria-label={`Show review ${index + 1}`}
                    className={`h-2.5 rounded-full ${index === reviewIndex ? "w-8 bg-sun" : "w-2.5 bg-cream/40"}`}
                    onClick={() => setReviewIndex(index)}
                  />
                ))}
                <button
                  type="button"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-cream/10"
                  aria-label="Next review"
                  onClick={() => setReviewIndex((current) => (current + 1) % REVIEWS.length)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="visit" className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div data-reveal>
            <p className="font-display text-sm font-semibold tracking-wide text-accent uppercase">Visit us</p>
            <h2 className="mt-2 font-display text-4xl font-semibold">Come sit a while</h2>
            <address className="mt-5 space-y-4 not-italic text-lg">
              <p className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {CAFE.address}
              </p>
              <p className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {CAFE.hoursLabel}
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <a href={`tel:${CAFE.phoneTel}`} className="font-semibold text-accent">
                  {CAFE.phoneDisplay}
                </a>
              </p>
            </address>
            <p className="mt-4 text-muted">Order at the counter. Birthday tables welcome — minimum order ₹300.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={CAFE.mapsDirections}
                className="btn-sheen inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold"
              >
                Get Directions
              </a>
              <a
                href={`tel:${CAFE.phoneTel}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-sun px-6 font-semibold text-ink"
              >
                Call Now
              </a>
            </div>
          </div>
          <div data-reveal className="overflow-hidden rounded-card shadow-lg">
            <iframe
              title="Map showing Cafe Cloud 9 in Sant Tukaram Nagar, Pimpri"
              src={CAFE.mapsEmbed}
              className="h-80 w-full border-0 md:h-full md:min-h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <footer className="bg-hero text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Logo />
              <span className="font-display text-xl font-semibold">Cafe Cloud 9</span>
            </div>
            <p className="mt-3 text-sm text-cream/75">Good food. Pocket-friendly prices. Cloud 9 vibes.</p>
          </div>
          <div>
            <p className="font-display font-semibold">Quick links</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream/80 hover:text-sun">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm text-cream/80">
            <p>{CAFE.address}</p>
            <a href={`tel:${CAFE.phoneTel}`} className="mt-2 inline-flex min-h-11 items-center font-semibold text-sun">
              {CAFE.phoneDisplay}
            </a>
            <a
              href={CAFE.instagram}
              className="mt-1 flex min-h-11 items-center gap-2 hover:text-sun"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Instagram
            </a>
          </div>
        </div>
        <p className="border-t border-cream/15 px-4 py-4 text-center text-sm text-cream/60">© Cafe Cloud 9</p>
      </footer>

      <a
        href={CAFE.whatsapp}
        className="wa-pulse fixed right-4 bottom-4 z-40 inline-flex min-h-14 min-w-14 items-center justify-center rounded-full bg-wa text-on-accent shadow-lg"
        aria-label="Chat with Cafe Cloud 9 on WhatsApp"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      {lightbox !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-hero/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Photo"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-cream text-ink"
            aria-label="Close photo"
            onClick={() => setLightbox(null)}
          >
            <X />
          </button>
          <button
            type="button"
            className="absolute top-1/2 left-3 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              setLightbox((current) => ((current ?? 0) - 1 + GALLERY.length) % GALLERY.length);
            }}
          >
            <ChevronLeft />
          </button>
          <img
            src={GALLERY[lightbox]?.src}
            alt={GALLERY[lightbox]?.alt}
            className="max-h-[80vh] max-w-full rounded-card object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="absolute top-1/2 right-3 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-ink"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              setLightbox((current) => ((current ?? 0) + 1) % GALLERY.length);
            }}
          >
            <ChevronRight />
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 160 70" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <ellipse cx="50" cy="42" rx="32" ry="20" fill="#fffaf3" />
      <ellipse cx="82" cy="34" rx="28" ry="22" fill="#fffaf3" />
      <ellipse cx="112" cy="44" rx="30" ry="18" fill="#fffaf3" />
    </svg>
  );
}

