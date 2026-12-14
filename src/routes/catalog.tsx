import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Search, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, VEHICLE_MAKES, VEHICLE_YEARS, PHONE, PHONE_HREF, type Product } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

const search = z.object({
  category: z.string().optional(),
  make: z.string().optional(),
  year: z.string().optional(),
  model: z.string().optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/catalog")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Parts Catalog | Insights Car Part" },
      { name: "description", content: "Browse tested OEM engines, transmissions and mechanical parts. Call (888) 927-9986 to confirm fitment by VIN." },
      { property: "og:title", content: "Parts Catalog | Insights Car Part" },
      { property: "og:description", content: "Tested OEM engines, transmissions and other mechanical and body parts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catalog,
});

function matchesYear(range: string, year: number) {
  const [a, b] = range.split("-").map(Number);
  return year >= a && year <= (b || a);
}

function applyFilters(list: Product[], f: z.infer<typeof search>) {
  return list.filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.make && !p.makes.includes(f.make) && !p.vehicles.some((v) => v.make === f.make)) return false;
    if (f.year && !p.vehicles.some((v) => matchesYear(v.years, Number(f.year)))) return false;
    if (f.model && !p.compatibility.toLowerCase().includes(f.model.toLowerCase())) return false;
    if (f.q) {
      const hay = `${p.title} ${p.compatibility} ${p.sku} ${p.specs}`.toLowerCase();
      if (!f.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
}

function Catalog() {
  const f = Route.useSearch();
  const navigate = useNavigate({ from: "/catalog" });
  const set = (patch: Partial<typeof f>) => navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true });
  const filtered = applyFilters(PRODUCTS, f);
  const activeCat = CATEGORIES.find((c) => c.slug === f.category);
  const hasFilters = Boolean(f.make || f.year || f.model || f.q);

  const pill = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-bold transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-card border border-border text-foreground/75 hover:border-primary hover:text-primary"}`;
  const field = "w-full rounded-xl border border-border bg-input px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <div className="px-4 py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Parts Catalog</div>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{activeCat ? activeCat.name : "All Parts"}</h1>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          <Link to="/catalog" search={{}} className={pill(!f.category)}>All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to="/catalog" search={(prev) => ({ ...prev, category: c.slug })} className={pill(f.category === c.slug)}>{c.short}</Link>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit space-y-4 rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-24">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                defaultValue={f.q ?? ""}
                key={f.q ?? ""}
                onChange={(e) => set({ q: e.target.value || undefined })}
                placeholder="Search parts or SKU"
                aria-label="Search parts"
                className={`${field} pl-10`}
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground" htmlFor="f-year">Vehicle year</label>
              <select id="f-year" value={f.year ?? ""} onChange={(e) => set({ year: e.target.value || undefined })} className={field}>
                <option value="">Any year</option>
                {VEHICLE_YEARS.map((y) => <option key={y}>{y}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground" htmlFor="f-make">Vehicle make</label>
              <select id="f-make" value={f.make ?? ""} onChange={(e) => set({ make: e.target.value || undefined })} className={field}>
                <option value="">Any make</option>
                {VEHICLE_MAKES.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground" htmlFor="f-model">Model</label>
              <input id="f-model" defaultValue={f.model ?? ""} key={f.model ?? ""} onChange={(e) => set({ model: e.target.value || undefined })} placeholder="e.g. Tahoe" className={field} />
            </div>
            {hasFilters && (
              <Link to="/catalog" search={{ category: f.category }} className="flex items-center justify-center gap-1.5 rounded-xl bg-secondary px-3 py-2 text-xs font-bold hover:text-primary">
                <X className="h-3.5 w-3.5" /> Clear filters
              </Link>
            )}
          </aside>

          <div>
            <div className="mb-4 text-sm text-muted-foreground">{filtered.length} part{filtered.length !== 1 ? "s" : ""} found</div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
            {filtered.length === 0 && (
              <div className="rounded-2xl border border-border bg-card p-12 text-center">
                <div className="font-display text-2xl font-bold">No matching parts listed</div>
                <p className="mt-2 text-sm text-muted-foreground">Our network sources parts that are not listed. Call and we will check.</p>
                <a href={PHONE_HREF} className="mt-5 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary-glow">Call {PHONE}</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
