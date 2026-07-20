import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/mock-data";
import { SectionHeading } from "@/components/shared/course-card";

export function Testimonials() {
  const doubled = [...testimonials, ...testimonials];
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-transparent via-muted/40 to-transparent overflow-hidden">
      <div className="container-page">
        <SectionHeading eyebrow="Loved by learners" title="What candidates think about" accent="TotallyLearns" />
      </div>
      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] gap-6 px-4 sm:px-6">
          {doubled.map((t, i) => (
            <article key={i} className="glass-card w-[340px] sm:w-[380px] shrink-0 rounded-2xl p-6 shadow-soft border">
              <Quote className="h-6 w-6 text-gold" />
              <p className="mt-3 text-sm text-foreground/85 leading-relaxed">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-navy to-[oklch(0.4_0.22_275)] text-white font-display font-bold text-sm">
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.role} · {t.company}</div>
                </div>
                <div className="ml-auto flex text-gold">
                  {Array.from({ length: t.stars }).map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-current" />)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
