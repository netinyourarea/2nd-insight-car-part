import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Insights Car Part" },
      { name: "description", content: "Terms of sale for parts ordered from Insights Car Part by phone." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="px-4 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Legal</div>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: December 2026. Terms of sale for parts ordered from Insights Car Part by phone.</p>
        <section className="mt-8"><h2 className="text-xl font-bold">Phone orders only</h2><p className="mt-2 leading-relaxed text-muted-foreground">All orders are placed by phone at (888) 927-9986. A sale is final only after a technician confirms your VIN, the part and the price, and you receive a written order confirmation by email or text.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Used and remanufactured parts</h2><p className="mt-2 leading-relaxed text-muted-foreground">Parts are used OEM or remanufactured salvage parts unless stated otherwise. Mileage shown is the verified mileage of the donor vehicle. Cosmetic wear is normal.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Warranty</h2><p className="mt-2 leading-relaxed text-muted-foreground">Warranty terms are shown on each part, typically 90 days or 1 year, and cover mechanical failure of the part itself under normal use. Labor, fluids, consequential damage, racing or commercial misuse, and improper installation are not covered. Warranty claims require proof of professional installation and must be reported before any further repair work.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Core returns</h2><p className="mt-2 leading-relaxed text-muted-foreground">If a core charge applies, your old unit must be returned within 30 days in rebuildable condition, with no cracked blocks, broken housings or missing major components, or the core charge is forfeited.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Returns</h2><p className="mt-2 leading-relaxed text-muted-foreground">Parts that do not match the confirmed VIN, or arrive damaged, may be returned within 7 days of delivery with prior authorization. Installed parts, special orders and electrical components cannot be returned.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Freight and delivery</h2><p className="mt-2 leading-relaxed text-muted-foreground">Freight is arranged by us. Please inspect the shipment at delivery and note any damage on the bill of lading before signing. Delivery estimates are not guaranteed.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Limitation of liability</h2><p className="mt-2 leading-relaxed text-muted-foreground">Our liability is limited to the purchase price of the part. We are not responsible for incidental or consequential damages.</p></section><section className="mt-8"><h2 className="text-xl font-bold">Contact</h2><p className="mt-2 leading-relaxed text-muted-foreground">Questions about these terms: (888) 927-9986 or parts@insightscarpart.com.</p></section>
      </div>
    </div>
  );
}
