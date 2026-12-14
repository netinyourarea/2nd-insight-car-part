import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Phone, ArrowRight, ShieldCheck, Gauge, Fingerprint, Truck, Handshake, Eye, Wrench, ClipboardCheck, PhoneCall,
} from "lucide-react";
import benchImg from "@/assets/home-inspection-bench.jpg";
import yardImg from "@/assets/hero-auto-parts-yard.jpg";
import ctaImg from "@/assets/cta-engine-workshop.jpg";
import { PHONE, PHONE_HREF, BRANDS, CATEGORIES } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Insights Car Part" },
      { name: "description", content: "Insights Car Part sells used engines, transmissions and mechanical parts by phone, with a test record and VIN match behind every unit." },
      { property: "og:title", content: "About Insights Car Part" },
      { property: "og:description", content: "Why we sell by phone, how we test, and who we work for." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const eyebrow = "text-xs font-bold uppercase tracking-[0.25em] text-primary";
const h2 = "mt-2 font-display text-3xl font-bold sm:text-4xl";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const k = Math.min((t - start) / 1200, 1);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={yardImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="hero-image-overlay absolute inset-0" />
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="stagger relative mx-auto max-w-5xl px-4 py-20 text-center lg:py-28">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white">About Insights Car Part</span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
            We sell powertrain parts the way <span className="text-accent">we would want to buy them.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
            No guesswork, no checkout button, no surprises on the pallet. Just a technician, your VIN, and a record of what the part actually is.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={PHONE_HREF} className="flex items-center gap-2 rounded-xl bg-accent px-7 py-4 font-bold text-accent-foreground hover:opacity-90"><Phone className="h-5 w-5" /> {PHONE}</a>
            <Link to="/catalog" className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-bold text-white hover:bg-white/20">Browse Parts <ArrowRight className="h-5 w-5" /></Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="px-4 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className={eyebrow}>Our story</div>
            <h2 className={h2}>Built around one problem: the wrong part</h2>
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>Engines and transmissions are not like brake pads. The same truck can ship with three different engine codes in one model year, and a part that looks identical on the shelf may not bolt up.</p>
              <p>Insights Car Part exists to take that risk out of the sale. Every unit is logged with the VIN of the vehicle it came from, its donor mileage and the results of our checks, so we can match it to your vehicle before you pay.</p>
              <p>That is also why we take orders by phone. A five-minute call with your VIN catches problems that a web form never will.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-elevated">
              <img src={benchImg} alt="Technician inspecting an engine on the bench" loading="lazy" className="w-full object-cover" />
              <div className="animate-float absolute bottom-4 right-4 rounded-2xl bg-accent px-4 py-3 text-sm font-bold text-accent-foreground shadow-lg">Every unit logged by VIN</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink px-4 py-14 text-ink-foreground lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: 5, s: "", l: "Point inspection on every unit" },
            { n: 3, s: "", l: "Core categories, done properly" },
            { n: 12, s: " mo", l: "Longest warranty offered" },
            { n: 50, s: "", l: "States we can freight to" },
          ].map((x) => (
            <div key={x.l}>
              <div className="font-display text-5xl font-bold text-accent"><Counter to={x.n} suffix={x.s} /></div>
              <div className="mt-2 text-sm text-white/70">{x.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-2xl">
            <div className={eyebrow}>What we stand for</div>
            <h2 className={h2}>Four rules we do not bend</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Eye, t: "Show the record", d: "Donor mileage, test readings and VIN are shared with you, good or bad." },
              { icon: Fingerprint, t: "Match before you pay", d: "Fitment is confirmed against your VIN on the call, not after delivery." },
              { icon: Handshake, t: "Talk to a person", d: "Technicians answer the phone and stay on the order until it is delivered." },
              { icon: ShieldCheck, t: "Stand behind it", d: "Warranty terms are written on every listing. Claims go through the same phone line." },
            ].map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="group h-full rounded-3xl border border-border bg-card p-6 brand-glow-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-4 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="bg-secondary/60 px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Reveal className="text-center">
            <div className={eyebrow}>From donor to your door</div>
            <h2 className={h2}>How a part earns a listing</h2>
          </Reveal>
          <ol className="relative mt-12 space-y-6 border-l-2 border-primary/20 pl-8">
            {[
              { icon: Wrench, t: "Sourced and logged", d: "Each donor vehicle is recorded by VIN and mileage before anything is removed." },
              { icon: Gauge, t: "Checked on the bench", d: "Compression testing, gear engagement checks and fluid analysis, then a leak inspection and VIN match." },
              { icon: ClipboardCheck, t: "Listed with its record", d: "Only units that pass are listed, with the warranty and fitment notes attached." },
              { icon: PhoneCall, t: "Matched to you by phone", d: "A technician confirms your VIN, engine code and options before quoting." },
              { icon: Truck, t: "Crated and freighted", d: "Packed for freight, scheduled with liftgate if needed, and tracked to delivery." },
            ].map(({ icon: Icon, t, d }, i) => (
              <Reveal as="li" key={t} delay={i * 80} className="relative rounded-2xl border border-border bg-card p-5">
                <span className="absolute -left-[3.15rem] top-5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-background"><Icon className="h-4 w-4" /></span>
                <h3 className="font-bold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* What we sell + brands */}
      <section className="px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-2xl">
            <div className={eyebrow}>What we sell</div>
            <h2 className={h2}>Three categories, kept deliberately focused</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.slug} delay={i * 100}>
                <Link to="/catalog" search={{ category: c.slug }} className="group block overflow-hidden rounded-3xl border border-border bg-card brand-glow-hover">
                  <div className="aspect-[16/10] overflow-hidden bg-secondary"><img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
                  <div className="p-5">
                    <h3 className="font-bold">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 rounded-3xl border border-border bg-card p-8 text-center">
            <div className="text-sm font-bold text-muted-foreground">Parts for the vehicles people actually drive</div>
            <div className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3 font-display text-xl font-bold text-foreground/60">
              {BRANDS.map((b) => <span key={b} className="transition-colors hover:text-primary">{b}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink">
        <img src={ctaImg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="hero-image-overlay absolute inset-0" />
        <Reveal className="relative mx-auto max-w-4xl px-4 py-20 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">Have a VIN? <span className="text-accent">We have a minute.</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">Call and a technician will tell you what we have, what it has been through, and what it costs.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={PHONE_HREF} className="shine animate-ring relative flex items-center gap-2 overflow-hidden rounded-xl bg-accent px-7 py-4 text-lg font-bold text-accent-foreground"><Phone className="h-5 w-5" /> {PHONE}</a>
            <Link to="/contact" className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-lg font-bold text-white hover:bg-white/20">Request Callback</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
