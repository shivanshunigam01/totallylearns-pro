import { ShieldCheck, Award, Users, Rocket, Globe2, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/course-card";

const benefits = [
  { icon: ShieldCheck, title: "Pass guarantee", desc: "Retake for free if you don't pass the first attempt." },
  { icon: Award, title: "Accredited content", desc: "Aligned with PMI, Microsoft, AWS, ISACA and (ISC)² blueprints." },
  { icon: Users, title: "Live mentor support", desc: "Small-batch cohorts with senior industry practitioners." },
  { icon: Rocket, title: "Outcome-focused", desc: "Every module maps to a real workplace deliverable." },
  { icon: Globe2, title: "Global recognition", desc: "Certificates trusted by employers in 25+ countries." },
  { icon: Headphones, title: "24/7 support", desc: "Real humans on chat, email and phone — always." },
];

export function Benefits() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="Why TotallyLearns" title="Certification benefits" accent="built for professionals" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-[oklch(0.65_0.14_75)] text-gold-foreground shadow-gold">
                <b.icon className="h-5 w-5" />
              </div>
              <div className="mt-5 font-display text-lg font-bold">{b.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
