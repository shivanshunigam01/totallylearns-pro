import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ChevronDown, CreditCard, Sparkles, Briefcase, Cloud, ShieldCheck, BarChart3, Infinity as InfinityIcon, Network, Settings2, BadgeCheck, Zap } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { AnnouncementBar } from "./announcement-bar";
import { categories } from "@/lib/mock-data";

const iconMap = { Briefcase, Cloud, ShieldCheck, BarChart3, Infinity: InfinityIcon, Network, Settings2, BadgeCheck, Zap } as const;

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Verification", to: "/verification" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <AnnouncementBar />
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_-8px_rgba(1,0,128,0.12)]"
            : "bg-background/60 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="container-page flex h-16 items-center gap-3 lg:gap-6">
          <Logo />

          {/* Categories dropdown */}
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className="flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-4 py-2 text-sm font-medium hover:border-navy/40 hover:text-navy transition">
              Categories <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-3 w-[720px]"
                >
                  <div className="glass-card rounded-2xl p-5 shadow-glow grid grid-cols-3 gap-2">
                    {categories.map((c) => {
                      const Icon = iconMap[c.icon as keyof typeof iconMap] ?? Briefcase;
                      return (
                        <Link
                          key={c.slug}
                          to="/courses"
                          className="group flex items-start gap-3 rounded-xl p-3 hover:bg-navy/5 transition"
                        >
                          <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${c.gradient} text-white shadow-soft`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-foreground group-hover:text-navy transition truncate">{c.name}</div>
                            <div className="text-[11px] text-muted-foreground">{c.count} courses</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search courses, certifications…"
                className="w-full rounded-full border border-border bg-card/60 pl-10 pr-14 py-2 text-sm outline-none focus:border-navy/40 focus:ring-2 focus:ring-navy/15 transition"
              />
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:inline-flex h-5 items-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] text-muted-foreground">⌘K</kbd>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeProps={{ className: "text-navy" }}
                inactiveProps={{ className: "text-foreground/75" }}
                className="rounded-full px-3 py-2 text-sm font-medium hover:text-navy transition"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="outline" className="hidden sm:inline-flex rounded-full border-navy/25 text-navy hover:bg-navy hover:text-primary-foreground">
              <Link to="/courses"><CreditCard className="mr-1.5 h-4 w-4" /> Pay</Link>
            </Button>
            <Button asChild className="rounded-full bg-gradient-to-r from-navy to-[oklch(0.4_0.22_275)] hover:opacity-95 shadow-glow">
              <Link to="/courses"><Sparkles className="mr-1.5 h-4 w-4 text-gold" /> Enroll now</Link>
            </Button>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-navy/40 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="fixed right-0 top-0 z-[70] h-dvh w-[86%] max-w-sm bg-background border-l border-border p-6 overflow-y-auto xl:hidden"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-border">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative mt-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input className="w-full rounded-full border border-border bg-card/60 pl-10 pr-4 py-2.5 text-sm" placeholder="Search…" />
              </div>
              <nav className="mt-6 flex flex-col gap-1">
                {navLinks.map((l) => (
                  <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-3 text-base font-medium hover:bg-muted transition">
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6">
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground mb-2">Categories</div>
                <div className="grid gap-1.5">
                  {categories.slice(0, 6).map((c) => (
                    <Link key={c.slug} to="/courses" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm hover:bg-muted">
                      {c.name} <span className="text-muted-foreground">({c.count})</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <Button asChild variant="outline" className="rounded-full"><Link to="/courses">Pay</Link></Button>
                <Button asChild className="rounded-full bg-navy"><Link to="/courses">Enroll</Link></Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
