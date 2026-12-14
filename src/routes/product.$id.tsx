import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Phone, ClipboardList, ShieldCheck, Truck, BadgeCheck, Gauge } from "lucide-react";
import { PRODUCTS, PHONE, PHONE_HREF } from "@/lib/data";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.title} | Insights Car Part` },
      { name: "description", content: loaderData?.product.description ?? "" },
      { property: "og:title", content: loaderData?.product.title ?? "" },
      { property: "og:description", content: loaderData?.product.description ?? "" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => (
    <div className="px-4 py-20 text-center">
      <div className="font-display text-6xl font-bold text-primary">404</div>
      <p className="mt-2">Part not found.</p>
      <Link to="/catalog" className="mt-4 inline-block font-semibold text-primary underline">Back to catalog</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();

  return (
    <div className="px-4 py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <nav className="mb-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/catalog" className="hover:text-primary">Catalog</Link> / <span className="text-foreground">{product.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="group relative h-fit overflow-hidden rounded-3xl border border-border bg-card">
            <img
              src={product.image}
              alt={product.title}
              className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-ink/90 px-3.5 py-1.5 text-xs font-bold text-white">
              <BadgeCheck className="h-4 w-4 text-accent" /> Compression Tested / Inspected
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">SKU {product.sku}</div>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">{product.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="font-display text-4xl font-bold">${product.price.toLocaleString()}</div>
              <span className="rounded-full bg-success px-3 py-1 text-xs font-bold text-white">{product.stock}</span>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">{product.condition}</span>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">{product.mileage}</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
            <p className="mt-2 text-sm text-foreground/80"><span className="font-bold">Specs:</span> {product.specs}</p>

            <div className="mt-6 rounded-3xl bg-ink p-6 text-ink-foreground">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent">No online checkout</div>
              <p className="mt-2 text-lg font-bold text-white">
                Call {PHONE} with SKU: {product.sku} to complete order
              </p>
              <p className="mt-1 text-sm text-white/70">Have your VIN ready. A technician confirms fitment before you pay.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a href={PHONE_HREF} className="flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 font-bold text-accent-foreground transition-opacity hover:opacity-90">
                  <Phone className="h-4 w-4" /> Call to Order Now
                </a>
                <button
                  onClick={() => add({ id: product.id, title: product.title, image: product.image, price: product.price, compatibility: product.compatibility, sku: product.sku })}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 font-bold text-white transition-colors hover:bg-white/20"
                >
                  <ClipboardList className="h-4 w-4" /> Add to Call List
                </button>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
              <h2 className="border-b border-border bg-secondary px-5 py-3 text-sm font-bold">Vehicle compatibility</h2>
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr><th className="px-5 py-2.5">Years</th><th className="px-5 py-2.5">Make</th><th className="px-5 py-2.5">Model</th></tr>
                </thead>
                <tbody>
                  {product.vehicles.map((v) => (
                    <tr key={`${v.make}-${v.model}`} className="border-t border-border">
                      <td className="px-5 py-2.5">{v.years}</td><td className="px-5 py-2.5">{v.make}</td><td className="px-5 py-2.5">{v.model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, t: "Warranty", d: product.warranty },
                { icon: Truck, t: "Freight shipping", d: "Crated and shipped by freight, 3-7 business days. Liftgate available." },
                { icon: Gauge, t: "Tested", d: "Compression, fluid and leak checks completed." },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="rounded-2xl border border-border bg-card p-4">
                  <Icon className="h-5 w-5 text-primary" />
                  <div className="mt-2 text-sm font-bold">{t}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
