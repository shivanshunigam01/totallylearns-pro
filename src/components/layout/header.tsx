import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ChevronDown, CreditCard, Sparkles, Briefcase, Cloud, ShieldCheck, BarChart3, Infinity as InfinityIcon, Network, Settings2, BadgeCheck, Zap } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { AnnouncementBar } from "./announcement-bar";
import { categories } from "@/lib/mock-data";
import { siteContact } from "@/lib/site-config";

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
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const goSearch = (value = searchQuery) => {
    const q = value.trim();
    setMobileOpen(false);
    void navigate({
      to: "/courses",
      search: q ? { q } : {},
    });
  };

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
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-[oklch(0.16_0.02_80)]/95 backdrop-blur-xl border-white/10 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.45)]"
            : "bg-[oklch(0.16_0.02_80)] border-white/10"
        }`}
      >
        <div className="container-page flex h-[97px] items-center gap-3 pb-px lg:gap-6">
          <Logo size={92} />

          {/* Categories dropdown */}
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 hover:border-gold/50 hover:text-gold transition">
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
                          className="group flex items-start gap-3 rounded-xl p-3 hover:bg-gold/10 transition"
                        >
                          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg shadow-soft">
                            <img src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                            <div className={`absolute inset-0 bg-gradient-to-br ${c.gradient} opacity-50 mix-blend-multiply`} />
                            <div className="absolute inset-0 grid place-items-center text-white">
                              <Icon className="h-4 w-4 drop-shadow" />
                            </div>
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-foreground group-hover:text-[oklch(0.55_0.12_85)] transition truncate">{c.name}</div>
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
          <form
            onSubmit={(e) => {
              e.preventDefault();
              goSearch();
            }}
            className="hidden md:flex flex-1 max-w-md"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, certifications…"
                className="w-full rounded-full border border-white/15 bg-white/5 pl-10 pr-14 py-2 text-sm text-white placeholder:text-white/45 outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20 transition"
              />
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:inline-flex h-5 items-center rounded border border-white/15 bg-white/10 px-1.5 font-mono text-[10px] text-white/55">⌘K</kbd>
            </div>
          </form>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeProps={{ className: "text-gold" }}
                inactiveProps={{ className: "text-white/75" }}
                className="rounded-full px-3 py-2 text-sm font-medium hover:text-gold transition"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="outline" className="hidden sm:inline-flex rounded-full border-gold/50 bg-transparent text-gold hover:bg-gold hover:text-gold-foreground">
              <a href={siteContact.paymentUrl} target="_blank" rel="noopener noreferrer">
                <CreditCard className="mr-1.5 h-4 w-4" /> Pay
              </a>
            </Button>
            <Button asChild className="rounded-full bg-gradient-to-r from-gold to-[oklch(0.68_0.14_75)] text-gold-foreground hover:opacity-95 shadow-gold font-semibold">
              <a href={siteContact.paymentUrl} target="_blank" rel="noopener noreferrer">
                <Sparkles className="mr-1.5 h-4 w-4" /> Enroll now
              </a>
            </Button>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/5 text-white"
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
              className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
              className="fixed right-0 top-0 z-[70] h-dvh w-[86%] max-w-sm bg-background border-l border-border p-6 overflow-y-auto xl:hidden"
            >
              <div className="flex items-center justify-between gap-3">
                <Logo size={72} />
                <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  goSearch();
                }}
                className="relative mt-6"
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-border bg-card/60 pl-10 pr-4 py-2.5 text-sm"
                  placeholder="Search courses…"
                />
              </form>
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
                <Button asChild variant="outline" className="rounded-full border-gold/40 text-foreground">
                  <a href={siteContact.paymentUrl} target="_blank" rel="noopener noreferrer">
                    Pay
                  </a>
                </Button>
                <Button asChild className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold">
                  <a href={siteContact.paymentUrl} target="_blank" rel="noopener noreferrer">
                    Enroll
                  </a>
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
