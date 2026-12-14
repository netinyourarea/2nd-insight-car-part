import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, Search, ShieldCheck, Truck, BadgeCheck, Star, Gauge, Cog, Droplets, SearchCheck, Fingerprint,
  PhoneCall, ClipboardCheck, ArrowRight, CircleCheck,
} from "lucide-react";
import heroImg from "@/assets/hero-auto-parts-yard.jpg";
import benchImg from "@/assets/home-inspection-bench.jpg";
import ctaImg from "@/assets/cta-engine-workshop.jpg";
import {
  CATEGORIES, BRANDS, PRODUCTS, TESTIMONIALS, PHONE, PHONE_HREF, VEHICLE_MAKES, VEHICLE_YEARS,
  INSPECTION_STEPS, FAQS, TIPS, type CategorySlug,
} from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import eng4 from "@/assets/eng-4.jpg";
import trans3 from "@/assets/trans-3.jpg";
import misc4 from "@/assets/misc-4.jpg";
import { Plus, Minus, Wrench } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Insights Car Part | Powertrain Parts With Test Sheets" },
      { name: "description", content: "Used engines, transmissions and mechanical parts that come with a test record. A technician reviews it with you by phone: (888) 927-9986." },
      { property: "og:title", content: "Insights Car Part | Tested OEM Engines, Transmissions & Parts" },
      { property: "og:description", content: "Powertrain parts with a test record, reviewed with you by phone." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <PromoTiles />
      <PartsGrid />
      <CategorySpotlight />
      <OfferBanners />
      <FeaturedShowcase />
      <InspectionBench />
      <WhyPhone />
      <Faq />
      <FeatureTrio />
      <Testimonials />
      <Tips />
      <CtaBanner />
    </>
  );
}

const eyebrow = "text-xs font-bold uppercase tracking-[0.25em] text-primary";
const h2 = "mt-2 font-display text-3xl font-bold sm:text-4xl lg:text-5xl";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0">
        <img src={heroImg} alt="" className="h-full w-full object-cover" width={1600} height={1008} />
        <div className="hero-image-overlay absolute inset-0" />
        <div className="grid-bg absolute inset-0 opacity-60" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.15fr_1fr] lg:px-8 lg:py-24">
        <div className="stagger">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Every unit ships with its own test sheet
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Read the test sheet{" "}
            <span className="text-accent">before you buy the part.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Each engine and transmission has a record: cylinder readings, donor mileage and the VIN it came from. A technician goes through it with you on the phone, so you know what is on the pallet before you pay.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 rounded-xl bg-accent px-7 py-4 text-lg font-bold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Phone className="h-5 w-5" /> {PHONE}
            </a>
            <Link
              to="/catalog"
              className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-white/20"
            >
              See What's In Stock <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <ul className="mt-10 grid max-w-lg gap-3 sm:grid-cols-2">
            {[
              { icon: Gauge, label: "Test sheet on every unit" },
              { icon: Fingerprint, label: "Donor mileage on record" },
              { icon: ShieldCheck, label: "Fit confirmed on the call" },
              { icon: Truck, label: "Crated, tracked freight" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><Icon className="h-4 w-4 text-accent" /></span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-fade-up [animation-delay:.3s]">
          <div className="animate-float absolute -left-4 -top-5 z-10 hidden items-center gap-2 rounded-2xl bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground shadow-lg sm:flex">
            <BadgeCheck className="h-4 w-4" /> 15 parts in stock
          </div>
          <PartFinder />
        </div>
      </div>
    </section>
  );
}

function PartFinder() {
  const navigate = useNavigate();
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [type, setType] = useState<"" | CategorySlug>("");

  const field = "mt-1.5 w-full rounded-xl border border-border bg-input px-3.5 py-3 text-sm font-medium text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
  const label = "block text-[11px] font-bold uppercase tracking-wider text-muted-foreground";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        navigate({
          to: "/catalog",
          search: { category: type || undefined, make: make || undefined, year: year || undefined, model: model.trim() || undefined },
        });
      }}
      className="rounded-3xl border border-border bg-card p-6 text-card-foreground shadow-elevated lg:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Search className="h-5 w-5" /></span>
        <div>
          <h2 className="font-display text-xl font-bold">Vehicle Part Finder</h2>
          <p className="text-xs text-muted-foreground">Check stock and pricing for your vehicle</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="pf-year">Year</label>
          <select id="pf-year" value={year} onChange={(e) => setYear(e.target.value)} className={field}>
            <option value="">Any year</option>
            {VEHICLE_YEARS.map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="pf-make">Make</label>
          <select id="pf-make" value={make} onChange={(e) => setMake(e.target.value)} className={field}>
            <option value="">Any make</option>
            {VEHICLE_MAKES.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="pf-model">Model</label>
          <input id="pf-model" value={model} onChange={(e) => setModel(e.target.value)} placeholder="e.g. Silverado" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="pf-type">Part Type</label>
          <select id="pf-type" value={type} onChange={(e) => setType(e.target.value as "" | CategorySlug)} className={field}>
            <option value="">All parts</option>
            {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground transition-colors hover:bg-primary-glow brand-glow"
      >
        Check Stock &amp; Pricing <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">Final fitment is confirmed by VIN when you call.</p>
    </form>
  );
}

function BrandMarquee() {
  const loop = [...BRANDS, ...BRANDS];
  return (
    <section className="border-y border-border bg-card py-6" aria-label="Brands we support">
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="animate-marquee flex w-max items-center">
          {loop.map((b, i) => (
            <span key={i} className="flex items-center whitespace-nowrap px-8 font-display text-2xl font-bold text-foreground/55 transition-colors hover:text-primary" aria-hidden={i >= BRANDS.length}>
              {b}
              <span className="ml-16 h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategorySpotlight() {
  const [big, ...rest] = CATEGORIES;
  const Card = ({ cat, className }: { cat: (typeof CATEGORIES)[number]; className: string }) => {
    const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
    return (
      <Link
        to="/catalog"
        search={{ category: cat.slug }}
        className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink ${className}`}
      >
        <img src={cat.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="category-image-overlay absolute inset-0" />
        <div className="relative p-6 text-white">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">{count} parts in stock</span>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Warranty included</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold">{cat.name}</h3>
          <p className="mt-1 text-sm text-white/80">{cat.blurb}</p>
          <div className="mt-4 flex items-center gap-1.5 text-sm font-bold text-accent">
            Shop {cat.short} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    );
  };
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className={eyebrow}>Parts by Type</div>
            <h2 className={h2}>Tested parts for every need</h2>
          </div>
          <Link to="/catalog" className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold hover:border-primary hover:text-primary">Shop all parts <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 md:grid-rows-2">
          <Reveal className="md:row-span-2"><Card cat={big} className="min-h-[420px] h-full" /></Reveal>
          {rest.map((c, i) => <Reveal key={c.slug} delay={120 * (i + 1)}><Card cat={c} className="min-h-[260px] h-full" /></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function PromoTiles() {
  const tiles = [
    { tag: "Best seller", title: "Tested Engines", img: eng4, to: "engines" as const },
    { tag: "New arrival", title: "Gear-Checked Transmissions", img: trans3, to: "transmissions" as const },
    { tag: "Limited stock", title: "Radiators & Body Parts", img: misc4, to: "other-parts" as const },
  ];
  return (
    <section className="px-4 pt-14 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {tiles.map((t, i) => (
          <Reveal key={t.title} delay={i * 120}>
            <Link to="/catalog" search={{ category: t.to }} className="group relative flex h-56 flex-col justify-between overflow-hidden rounded-3xl bg-ink p-6 text-white">
              <img src={t.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
              <span className="relative w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">{t.tag}</span>
              <div className="relative">
                <h3 className="max-w-[12ch] font-display text-2xl font-bold leading-tight">{t.title}</h3>
                <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-1.5 text-xs font-bold transition-colors group-hover:bg-accent group-hover:text-accent-foreground">Shop now <ArrowRight className="h-3.5 w-3.5" /></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PartsGrid() {
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className={eyebrow}>Shop by Parts</div>
            <h2 className={h2}>Find quality used parts for every vehicle</h2>
          </div>
          <a href={PHONE_HREF} className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold hover:border-primary hover:text-primary"><Phone className="h-4 w-4" /> Order support: {PHONE}</a>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {PRODUCTS.filter((_, i) => i % 2 === 0).map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 90}>
              <Link to="/product/$id" params={{ id: p.id }} className="group flex h-full flex-col items-center rounded-3xl border border-border bg-card p-4 text-center brand-glow-hover">
                <div className="aspect-square w-full overflow-hidden rounded-2xl bg-secondary">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="mt-4 text-sm font-bold leading-tight">{p.title}</h3>
                <div className="mt-1 text-xs text-muted-foreground">From ${p.price.toLocaleString()}</div>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-all group-hover:bg-accent group-hover:text-accent-foreground">Check availability <ArrowRight className="h-3 w-3" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function OfferBanners() {
  return (
    <section className="px-4 pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            { tag: "This week", t: "Warranty on every engine", d: "Up to 1 year of coverage, backed by compression test results.", cta: "Shop engines", cat: "engines" },
            { tag: "Freight deal", t: "Transmissions ship crated", d: "Liftgate delivery and tracking on every freight order.", cta: "Shop transmissions", cat: "transmissions" },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 120}>
              <div className="relative h-full overflow-hidden rounded-3xl bg-ink p-8 text-white">
                <div className="grid-bg absolute inset-0" />
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-primary/50 blur-3xl" />
                <div className="relative">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">{b.tag}</span>
                  <h3 className="mt-4 font-display text-2xl font-bold">{b.t}</h3>
                  <p className="mt-2 max-w-sm text-sm text-white/75">{b.d}</p>
                  <Link to="/catalog" search={{ category: b.cat }} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2 text-sm font-bold hover:bg-white hover:text-ink">{b.cta} <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink">
            <img src={benchImg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
            <div className="hero-image-overlay absolute inset-0" />
            <div className="relative grid items-center gap-6 p-8 md:grid-cols-[1fr_auto] md:p-12">
              <div>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Hot deals</span>
                <h3 className="mt-4 max-w-xl font-display text-3xl font-bold text-white">Best prices on tested OEM powertrain parts</h3>
                <p className="mt-2 max-w-xl text-white/75">Dealer-level quality without dealer-level pricing. Call for a same-day quote.</p>
              </div>
              <a href={PHONE_HREF} className="shine animate-ring relative flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-4 font-bold text-accent-foreground"><Phone className="h-4 w-4" /> {PHONE}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className={eyebrow}>Frequently asked questions</div>
          <h2 className={h2}>Everything you need to know about our car parts</h2>
          <p className="mt-4 text-muted-foreground">Quick answers about finding the right part, ordering by phone, shipping and returns.</p>
          <a href={PHONE_HREF} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-primary-glow"><Phone className="h-4 w-4" /> Call now</a>
        </Reveal>
        <Reveal delay={120}>
          <ul className="space-y-3">
            {FAQS.map((f, i) => (
              <li key={f.q} className={`rounded-2xl border bg-card transition-colors ${open === i ? "faq-open border-primary/40" : "border-border"}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold">
                  <span><span className="mr-3 text-primary">{String(i + 1).padStart(2, "0")}</span>{f.q}</span>
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-secondary">{open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}</span>
                </button>
                <div className="faq-body"><div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p></div></div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function FeatureTrio() {
  const cards = [
    { icon: Wrench, tag: "Trusted used parts", t: "Auto Parts Supplier", d: "A dependable source of tested, verified OEM parts nationwide.", cta: "Learn more", to: "/how-it-works" as const },
    { icon: BadgeCheck, tag: "Premium brands", t: "Top Brand Collections", d: "Ford, Chevrolet, Toyota, Honda, Ram and more in one catalog.", cta: "Browse parts", to: "/catalog" as const },
    { icon: Truck, tag: "Fast delivery", t: "Track Your Orders", d: "Freight tracking sent to your phone from dispatch to your door.", cta: "Get in touch", to: "/contact" as const },
  ];
  return (
    <section className="bg-secondary/60 px-4 py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {cards.map(({ icon: Icon, tag, t, d, cta, to }, i) => (
          <Reveal key={t} delay={i * 110}>
            <div className="group h-full rounded-3xl border border-border bg-card p-7 brand-glow-hover">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-7 w-7" /></div>
              <div className="mt-5 text-xs font-bold uppercase tracking-widest text-muted-foreground">{tag}</div>
              <h3 className="mt-1 font-display text-2xl font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              <Link to={to} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">{cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Tips() {
  const imgs = [eng4, trans3, benchImg];
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10">
          <div className={eyebrow}>Latest tips</div>
          <h2 className={h2}>Expert automotive tips and trends</h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {TIPS.map((t, i) => (
            <Reveal key={t.title} delay={i * 110} className="h-full">
              <Link to="/contact" className="group block h-full overflow-hidden rounded-3xl border border-border bg-card brand-glow-hover">
                <div className="aspect-[16/10] overflow-hidden"><img src={imgs[i]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs font-bold"><span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{t.tag}</span><span className="text-muted-foreground">{t.read}</span></div>
                  <h3 className="mt-3 text-lg font-bold leading-snug group-hover:text-primary">{t.title}</h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary">Ask a technician <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedShowcase() {
  const [tab, setTab] = useState<"all" | CategorySlug>("all");
  const tabs: { key: "all" | CategorySlug; label: string }[] = [
    { key: "all", label: "All" },
    { key: "engines", label: "Engines" },
    { key: "transmissions", label: "Transmissions" },
    { key: "other-parts", label: "Other Parts" },
  ];
  const list = (tab === "all" ? PRODUCTS.filter((_, i) => i % 5 < 3) : PRODUCTS.filter((p) => p.category === tab)).slice(0, 8);

  return (
    <section className="bg-secondary/60 px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className={eyebrow}>Featured Inventory</div>
            <h2 className={h2}>In stock and ready to ship</h2>
          </div>
          <div role="tablist" className="flex flex-wrap gap-2 rounded-2xl bg-card p-1.5 shadow-sm">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${tab === t.key ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:bg-secondary"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 80}><ProductCard product={p} /></Reveal>)}
        </div>
        <div className="mt-10 text-center">
          <Link to="/catalog" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-bold transition-colors hover:border-primary hover:text-primary">
            View Full Catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function InspectionBench() {
  const icons = [Gauge, Cog, Droplets, SearchCheck, Fingerprint];
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl border border-border shadow-elevated">
          <img src={benchImg} alt="Technician inspecting an engine on the inspection bench" loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-ink/90 px-4 py-2 text-xs font-bold text-white">
            <BadgeCheck className="h-4 w-4 text-accent" /> 5-Point Inspection on every unit
          </div>
        </div>
        <div>
          <div className={eyebrow}>Quality &amp; Inspection Bench</div>
          <h2 className={h2}>Five checks before anything ships</h2>
          <ol className="mt-8 space-y-4">
            {INSPECTION_STEPS.map((s, i) => {
              const Icon = icons[i];
              return (
                <Reveal as="li" key={s.title} delay={i * 80} className="flex gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                  <div>
                    <h3 className="font-bold">{i + 1}. {s.title}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function WhyPhone() {
  const items = [
    { icon: Fingerprint, t: "100% VIN fitment guarantee", d: "We match your VIN to the donor vehicle before you pay." },
    { icon: Gauge, t: "Actual salvage mileage", d: "Mileage is verified on the donor, never estimated." },
    { icon: Truck, t: "Freight coordination", d: "We schedule liftgate or dock delivery and handle crating." },
    { icon: CircleCheck, t: "Zero incorrect orders", d: "A technician confirms engine code, trim and options on the call." },
  ];
  return (
    <section className="bg-ink px-4 py-20 text-ink-foreground lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Why order by phone?</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">A call protects you from the wrong part</h2>
          <p className="mt-4 text-white/75">There is no online checkout on purpose. Powertrain parts have too many variants to guess, so a technician confirms every order with you.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:-translate-y-1 hover:border-accent/60 hover:bg-white/10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-4 text-lg font-bold text-white">{t}</h3>
              <p className="mt-2 text-sm text-white/70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <div className={eyebrow}>From our customers</div>
          <h2 className={h2}>Trusted reviews from happy drivers</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 90}>
            <figure className="h-full rounded-2xl border border-border bg-card p-7 brand-glow-hover">
              <div className="flex gap-1 text-accent">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.text}"</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-bold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.vehicle}</div>
              </figcaption>
            </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img src={ctaImg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="hero-image-overlay absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Need a part fast? <span className="text-accent">Talk to a technician.</span></h2>
          <p className="mt-4 text-lg text-white/80">Have your VIN ready. We confirm fitment, quote the price and book freight in one call.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="flex items-center gap-2 rounded-xl bg-accent px-7 py-4 text-lg font-bold text-accent-foreground transition-opacity hover:opacity-90">
              <PhoneCall className="h-5 w-5" /> Call Now {PHONE}
            </a>
            <Link to="/contact" className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-white/20">
              <ClipboardCheck className="h-5 w-5" /> Request Callback
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
