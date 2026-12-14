import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Phone, Gauge, Truck } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/data";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works | Insights Car Part" },
      { name: "description", content: "Locate your part, call with your VIN, get technician-verified fitment, and receive secure freight delivery." },
      { property: "og:title", content: "How It Works | Insights Car Part" },
      { property: "og:description", content: "Our 4-step phone ordering process." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HowItWorks,
});

const steps = [
  { icon: Search, t: "Locate your part", d: "Browse the catalog or use the Vehicle Part Finder. Add what you need to your call list." },
  { icon: Phone, t: "Call with your VIN", d: "Call us with your VIN and the SKUs on your list. We confirm engine code, trim and options." },
  { icon: Gauge, t: "Technician verifies compatibility and compression", d: "A technician matches your VIN to the donor, and shares compression, fluid and leak test results." },
  { icon: Truck, t: "Secure freight delivery", d: "We crate the part, book freight with liftgate if needed, and send tracking." },
];

function HowItWorks() {
  return (
    <div className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-xs font-bold uppercase tracking-[0.25em] text-primary">How It Works</div>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Four steps from search to your shop door</h1>
        <p className="mt-4 text-lg text-muted-foreground">We take orders by phone only, so every part is verified against your VIN before it ships.</p>

        <ol className="mt-12 space-y-5">
          {steps.map(({ icon: Icon, t, d }, i) => (
            <li key={t} className="flex gap-5 rounded-2xl border border-border bg-card p-6">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><Icon className="h-6 w-6" /></div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-accent-foreground/70">Step {i + 1}</div>
                <h2 className="mt-0.5 text-xl font-bold">{t}</h2>
                <p className="mt-1 text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl bg-ink p-8 text-center text-ink-foreground">
          <h2 className="font-display text-2xl font-bold text-white">Ready to order?</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-bold text-accent-foreground hover:opacity-90"><Phone className="h-4 w-4" /> {PHONE}</a>
            <Link to="/catalog" className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white hover:bg-white/20">Browse Parts</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
