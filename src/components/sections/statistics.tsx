import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "@/lib/mock-data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return <span ref={ref}>{display.toLocaleString()}{suffix}</span>;
}

export function Statistics() {
  return (
    <section className="relative py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[oklch(0.2_0.02_80)] via-[oklch(0.24_0.03_85)] to-[oklch(0.14_0.02_80)] p-8 sm:p-12 lg:p-16 shadow-gold">
          <div className="absolute inset-0 opacity-[0.14] bg-[radial-gradient(circle_at_20%_10%,#D4AF37,transparent_40%),radial-gradient(circle_at_80%_100%,#C5A059,transparent_40%)]" />
          <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] bg-[size:40px_40px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Empowering Success</div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                A global impact in training <span className="text-gradient-gold">and certification</span>.
              </h2>
              <p className="mt-4 text-white/70 max-w-md">Numbers we're proud of — built over 15 years of relentless focus on learner outcomes.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="glass-card !bg-white/[0.06] !border-white/10 rounded-2xl p-5"
                >
                  <div className="font-display text-2xl sm:text-3xl font-bold text-gold">
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-white/70 leading-tight">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
