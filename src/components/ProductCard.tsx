import { Link } from "@tanstack/react-router";
import { Phone, ClipboardList, BadgeCheck } from "lucide-react";
import { Product, PHONE, PHONE_HREF } from "@/lib/data";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card brand-glow-hover">
      <Link to="/product/$id" params={{ id: product.id }} className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {product.condition}
          </span>
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
            product.stock === "In Stock" ? "bg-success text-white" : "bg-accent text-accent-foreground"
          }`}>
            {product.stock}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to="/product/$id" params={{ id: product.id }}>
          <h3 className="text-base font-bold leading-tight transition-colors hover:text-primary">{product.title}</h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{product.compatibility}</p>
        <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
          <BadgeCheck className="h-3 w-3" /> VIN fitment verified
        </span>

        <div className="mt-3 flex items-baseline justify-between">
          <div className="font-display text-2xl font-bold text-foreground">${product.price.toLocaleString()}</div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{product.mileage}</div>
        </div>

        <div className="mt-4 grid gap-2">
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="flex items-center justify-center rounded-xl border border-border bg-secondary px-3 py-2.5 text-xs font-bold transition-colors hover:border-primary hover:text-primary"
          >
            View Details
          </Link>
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-glow"
            aria-label={`Call ${PHONE}`}
          >
            <Phone className="h-3.5 w-3.5" /> Call {PHONE}
          </a>
        </div>
        <button
          onClick={() => add({ id: product.id, title: product.title, image: product.image, price: product.price, compatibility: product.compatibility, sku: product.sku })}
          className="mt-2 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
        >
          <ClipboardList className="h-3.5 w-3.5" /> Add to Call List
        </button>
      </div>
    </div>
  );
}
