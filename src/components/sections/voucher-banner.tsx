import { Link } from "@tanstack/react-router";
import { Sparkles, ArrowRight, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const VOUCHER_PRICE = 107999;
const VOUCHER_ORIGINAL = 182999;

export function VoucherBanner() {
  return (
    <section className="py-16">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-muted/50 via-background to-muted/30 p-8 sm:p-12 grid gap-8 md:grid-cols-[1.5fr_1fr] items-center">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-gold" /> Limited Time
            </span>
            <h3 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Save BIG on Microsoft, CompTIA & AWS exams with <span className="text-gradient-gold">TotallyLearns</span>
            </h3>
            <p className="mt-4 text-muted-foreground max-w-lg">
              Bundle your exam voucher with our prep course and save up to 40%. Includes practice exams, mentor support and a pass guarantee.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold">
                <Link to="/courses">
                  Explore Vouchers <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-gold/40 text-foreground hover:bg-gold/10">
                <Link to="/contact">Talk to sales</Link>
              </Button>
            </div>
          </div>

          <div className="relative space-y-4">
            <div className="overflow-hidden rounded-3xl border border-gold/30 shadow-gold aspect-[4/3]">
              <img
                src={images.voucher}
                alt="Student studying for professional certification exams"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="glass-card bg-card rounded-3xl p-6 shadow-gold border border-gold/40">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-[oklch(0.65_0.15_60)] text-gold-foreground">
                  <Gift className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display font-bold">Voucher + Course</div>
                  <div className="text-xs text-muted-foreground">Ready-to-book bundle</div>
                </div>
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-4xl font-black text-foreground">{formatCurrency(VOUCHER_PRICE)}</span>
                <span className="text-muted-foreground line-through">{formatCurrency(VOUCHER_ORIGINAL)}</span>
              </div>
              <div className="mt-2 text-xs text-emerald-600 font-semibold">
                Save {formatCurrency(VOUCHER_ORIGINAL - VOUCHER_PRICE)} · 41% off
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
