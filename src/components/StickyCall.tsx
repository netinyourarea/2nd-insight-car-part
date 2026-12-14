import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/data";

/** Always-visible call button: pill on desktop, compact on mobile. */
export function StickyCall() {
  return (
    <a
      href={PHONE_HREF}
      aria-label={`Call ${PHONE}`}
      className="animate-ring fixed bottom-5 right-5 z-30 flex items-center gap-3 rounded-full bg-accent py-3 pl-4 pr-5 font-bold text-accent-foreground shadow-xl transition-transform hover:scale-105"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-accent"><Phone className="h-4 w-4" /></span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] font-semibold uppercase tracking-wider opacity-75">Call to order</span>
        <span className="hidden text-sm sm:block">{PHONE}</span>
        <span className="text-sm sm:hidden">Call Now</span>
      </span>
    </a>
  );
}
