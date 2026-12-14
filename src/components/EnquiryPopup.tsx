import { useEffect, useRef, useState } from "react";
import { X, Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/data";

const DELAY_MS = 20_000;
const KEY = "icp-enquiry-popup-seen";

export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(KEY, "1");
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="enq-title">
      <div className="absolute inset-0 animate-[fade-up_.3s_ease-out_both] bg-ink/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-md animate-fade-up overflow-hidden rounded-3xl bg-card text-card-foreground shadow-2xl">
        <div className="grid-bg relative bg-ink px-6 py-6 text-white">
          <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
            <X className="h-4 w-4" />
          </button>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Need a part?</div>
          <h2 id="enq-title" className="mt-1 font-display text-2xl font-bold">Call us to order</h2>
          <p className="mt-1 text-sm text-white/75">Have your VIN ready. A technician will confirm fitment and price on the call.</p>
          <a href={PHONE_HREF} className="shine animate-ring relative mt-4 flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent px-5 py-3 font-bold text-accent-foreground">
            <Phone className="h-4 w-4" /> Call {PHONE}
          </a>
        </div>

        <div className="p-6 pt-4 text-center">
          <button onClick={() => setOpen(false)} className="text-xs font-semibold text-muted-foreground hover:text-foreground">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
