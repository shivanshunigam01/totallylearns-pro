import { trustedBrands } from "@/lib/mock-data";

export function TrustedCompanies() {
  const doubled = [...trustedBrands, ...trustedBrands];
  return (
    <section className="border-y border-border bg-card/50 py-10">
      <div className="container-page">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          More than 1,500 companies trust TotallyLearns
        </p>
      </div>
      <div className="mt-6 group relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] gap-14 items-center">
          {doubled.map((b, i) => (
            <span key={i} className="font-display font-bold text-xl sm:text-2xl text-muted-foreground/60 grayscale hover:grayscale-0 hover:text-[oklch(0.55_0.12_85)] transition duration-500 whitespace-nowrap">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
