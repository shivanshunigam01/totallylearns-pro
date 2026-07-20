import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Cloud, ShieldCheck, BarChart3, Infinity as InfinityIcon, Network, Settings2, BadgeCheck, Zap } from "lucide-react";
import { categories } from "@/lib/mock-data";
import { SectionHeading } from "@/components/shared/course-card";

const iconMap = { Briefcase, Cloud, ShieldCheck, BarChart3, Infinity: InfinityIcon, Network, Settings2, BadgeCheck, Zap } as const;

export function Categories() {
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-transparent via-muted/40 to-transparent">
      <div className="container-page">
        <SectionHeading eyebrow="Explore" title="Outstanding" accent="Categories" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const Icon = iconMap[c.icon as keyof typeof iconMap] ?? Briefcase;
            return (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to="/courses"
                  className="group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${c.gradient} text-white shadow-soft`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-bold text-lg text-foreground truncate">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.count} Courses · Instructor-led</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 transition group-hover:translate-x-1 group-hover:text-navy" />
                  <div className={`absolute inset-x-0 -bottom-24 h-24 bg-gradient-to-t ${c.gradient} opacity-0 group-hover:opacity-10 transition`} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
