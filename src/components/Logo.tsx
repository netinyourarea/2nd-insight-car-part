export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Insights Car Part logo mark">
      <rect width="48" height="48" rx="13" fill="#1E40AF" />
      {/* gear ring */}
      <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <circle cx="24" cy="24" r="10.5" />
        <path d="M24 9v4M24 35v4M9 24h4M35 24h4M13.4 13.4l2.8 2.8M31.8 31.8l2.8 2.8M13.4 34.6l2.8-2.8M31.8 16.2l2.8-2.8" />
      </g>
      {/* gauge needle */}
      <path d="M24 24l6.5-6.5" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2.6" fill="#F59E0B" />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const main = tone === "dark" ? "text-foreground" : "text-white";
  const sub = tone === "dark" ? "text-primary" : "text-accent";
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-bold tracking-tight ${main}`}>INSIGHTS</span>
        <span className={`mt-1 text-[10px] font-bold tracking-[0.42em] ${sub}`}>CAR PART</span>
      </span>
    </span>
  );
}
