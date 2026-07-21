import { motion } from "framer-motion";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Play, Sparkles, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchSuggest } from "@/components/shared/search-suggest";
import { images } from "@/lib/mock-data";

export function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const goSearch = () => {
    const q = query.trim();
    void navigate({
      to: "/courses",
      search: q ? { q } : {},
    });
  };

  return (
    <section className="relative overflow-hidden bg-hero-mesh">
      <div className="absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.12)_1px,transparent_1px)] bg-[size:44px_44px]" />
      </div>

      <div className="container-page relative py-16 sm:py-24 lg:py-28 grid gap-12 lg:grid-cols-[1.15fr_1fr] items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-[oklch(0.55_0.12_85)]" />
            Totally Learns · #1 Certification Partner · Trusted by 100,000+ Learners
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-display font-black text-[clamp(2.2rem,5.4vw,4.1rem)] leading-[1.05] tracking-tight text-foreground"
          >
            <span className="sr-only">Totally Learns — </span>
            Master in-demand skills with PMI, AWS, and Azure to unlock{" "}
            <span className="text-gradient-brand">tomorrow's career opportunities</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            Enterprise-grade certification training in project management, cloud, cyber security, DevOps and analytics — engineered for professionals who don't have time to waste.
          </motion.p>

          <motion.form
            onSubmit={(e) => {
              e.preventDefault();
              goSearch();
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch gap-3 max-w-xl"
          >
            <div className="relative flex-1">
              <SearchSuggest
                value={query}
                onChange={setQuery}
                onSubmit={(q) => {
                  void navigate({
                    to: "/courses",
                    search: q ? { q } : {},
                  });
                }}
                placeholder="Try 'PMP', 'AWS', 'Azure AZ-104'…"
                iconClassName="left-4"
                inputClassName="pl-11 py-3.5 shadow-soft"
              />
            </div>
            <Button type="submit" size="lg" className="rounded-full h-auto bg-gold text-gold-foreground hover:bg-gold/90 shadow-gold px-6 font-semibold">
              Search courses <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" variant="outline" className="rounded-full border-gold/50 text-foreground hover:bg-gold hover:text-gold-foreground font-semibold">
              <Link to="/courses">
                <Play className="mr-1.5 h-4 w-4" /> Free Consultation
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full text-foreground hover:bg-gold/10">
              <Link to="/courses">
                Explore Courses <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 grid grid-cols-3 gap-4 max-w-lg"
          >
            {[
              { k: "12.5K+", v: "Learners" },
              { k: "25", v: "Countries" },
              { k: "9K+", v: "Certified" },
            ].map((s) => (
              <div key={s.v} className="glass-card rounded-2xl p-4 text-center">
                <div className="font-display text-2xl font-bold text-foreground">{s.k}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative aspect-square max-w-xl w-full mx-auto"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-gold/20 shadow-gold bg-muted">
            <img
              src={images.hero}
              alt="Professionals collaborating in a certification training session"
              className="h-full w-full object-cover"
              width={1200}
              height={1200}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 sm:left-2 top-14 rounded-2xl border border-border bg-card/95 backdrop-blur-sm p-3 shadow-soft flex items-center gap-3 w-[200px]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] text-muted-foreground">Just passed</div>
              <div className="text-sm font-semibold">CISSP · 92%</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 sm:right-2 bottom-16 rounded-2xl border border-border bg-card/95 backdrop-blur-sm p-3 shadow-soft flex items-center gap-3 w-[220px]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/15 text-[oklch(0.55_0.12_85)]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] text-muted-foreground">Live cohort</div>
              <div className="text-sm font-semibold">PMP · 240 seats</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-8 top-4 rounded-full border border-border bg-card/95 backdrop-blur-sm py-2 px-3 shadow-soft flex items-center gap-2"
          >
            <span className="text-xs font-bold text-[oklch(0.55_0.12_85)]">★ 4.9</span>
            <span className="text-xs text-muted-foreground">/ 5 · 18k reviews</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
