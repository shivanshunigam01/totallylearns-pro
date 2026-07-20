import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Play, Search, Sparkles, ShieldCheck, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-mesh">
      <div className="absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(1,0,128,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(1,0,128,0.08)_1px,transparent_1px)] bg-[size:44px_44px]" />
      </div>

      <div className="container-page relative py-16 sm:py-24 lg:py-28 grid gap-12 lg:grid-cols-[1.15fr_1fr] items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-navy"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            #1 Certification Partner · Trusted by 100,000+ Learners
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] tracking-tight text-foreground"
          >
            Learn in-demand skills for{" "}
            <span className="text-gradient-brand">tomorrow's jobs</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            Enterprise-grade certification training in project management, cloud, cyber security, DevOps and analytics — engineered for professionals who don't have time to waste.
          </motion.p>

          <motion.form
            onSubmit={(e) => e.preventDefault()}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch gap-3 max-w-xl"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Try 'PMP', 'AWS', 'Azure AZ-104'…"
                className="w-full rounded-full border border-border bg-card pl-11 pr-4 py-3.5 text-sm shadow-soft outline-none focus:border-navy/40 focus:ring-2 focus:ring-navy/15"
              />
            </div>
            <Button size="lg" className="rounded-full h-auto bg-navy hover:bg-navy/90 text-primary-foreground shadow-glow px-6">
              Search courses <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" variant="outline" className="rounded-full border-orange/40 text-orange hover:bg-orange hover:text-primary-foreground">
              <Link to="/courses"><Play className="mr-1.5 h-4 w-4" /> Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full text-navy hover:bg-navy/5">
              <Link to="/courses">Explore Courses <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="mt-10 grid grid-cols-3 gap-4 max-w-lg"
          >
            {[
              { k: "12.5K+", v: "Learners" },
              { k: "25", v: "Countries" },
              { k: "9K+", v: "Certified" },
            ].map((s) => (
              <div key={s.v} className="glass-card rounded-2xl p-4 text-center">
                <div className="font-display text-2xl font-bold text-navy">{s.k}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="relative aspect-square max-w-xl w-full mx-auto"
        >
          <div className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-navy via-[oklch(0.32_0.2_270)] to-[oklch(0.2_0.15_265)] shadow-glow" />
          <div className="absolute inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.35),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(245,92,33,0.3),transparent_50%)]" />

          {/* Central plaque */}
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-gold/25 blur-3xl animate-float-slow" />
              <div className="relative glass-card !bg-white/10 !border-gold/40 rounded-3xl px-8 py-10 text-center">
                <div className="grid place-items-center mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-gold to-[oklch(0.65_0.15_60)] shadow-gold">
                  <Trophy className="h-8 w-8 text-navy" />
                </div>
                <div className="mt-5 font-display text-2xl font-bold text-white">Certification-First Learning</div>
                <div className="mt-2 text-sm text-white/70 max-w-xs">Instructor-led · Exam-focused · Outcome-guaranteed</div>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 sm:left-2 top-14 glass-card !bg-white/90 rounded-2xl p-3 shadow-soft flex items-center gap-3 w-[200px]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><ShieldCheck className="h-5 w-5" /></div>
            <div>
              <div className="text-[11px] text-muted-foreground">Just passed</div>
              <div className="text-sm font-semibold">CISSP · 92%</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 sm:right-2 bottom-16 glass-card !bg-white/90 rounded-2xl p-3 shadow-soft flex items-center gap-3 w-[220px]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-navy/10 text-navy"><Users className="h-5 w-5" /></div>
            <div>
              <div className="text-[11px] text-muted-foreground">Live cohort</div>
              <div className="text-sm font-semibold">PMP · 240 seats</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-8 top-4 glass-card !bg-white/90 rounded-full py-2 px-3 shadow-soft flex items-center gap-2"
          >
            <span className="text-xs font-bold text-gold">★ 4.9</span>
            <span className="text-xs text-muted-foreground">/ 5 · 18k reviews</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
