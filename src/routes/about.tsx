import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Eye, Rocket, Heart } from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { Statistics } from "@/components/sections/statistics";
import { Testimonials } from "@/components/sections/testimonials";
import { images } from "@/lib/mock-data";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildPageHead, webPageJsonLd } from "@/lib/seo";

const TITLE = "About Totally Learns — Mission, Vision & Training Journey";
const DESCRIPTION =
  "Learn about Totally Learns — our mission, vision, and journey empowering professionals with PMP, AWS, Azure and cybersecurity certification training in 25+ countries.";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/about",
      keywords: "about Totally Learns, TotallyLearns academy, certification training company",
    }),
});

const timeline = [
  { y: "2010", t: "TotallyLearns founded", d: "Started with a single PMP boot-camp in three cities." },
  { y: "2014", t: "Cloud certifications launched", d: "AWS and Azure tracks added as demand exploded." },
  { y: "2018", t: "Enterprise programs", d: "Rolled out corporate training across Fortune 500 teams." },
  { y: "2022", t: "Global expansion", d: "Live cohorts in 25+ countries across 6 continents." },
  { y: "2026", t: "AI-driven personalization", d: "Adaptive learning paths and outcome guarantees." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={[
          webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: "/about" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <section className="relative overflow-hidden bg-hero-mesh py-20 sm:py-28">
        <div className="container-page relative grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl sm:text-6xl font-black leading-[1.05] max-w-3xl">
              We help professionals become <span className="text-gradient-brand">certified experts</span> — faster.
            </motion.h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              TotallyLearns is a premium certification training platform trusted by teams in 25+ countries. We combine world-class instructors, exam-focused content and outcome guarantees.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-gold"
          >
            <img
              src={images.about}
              alt="Team collaborating in a modern learning workspace"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            { Icon: Target, title: "Mission", body: "Democratize access to premium, outcome-focused certification training worldwide." },
            { Icon: Eye, title: "Vision", body: "A world where every ambitious professional can prove their skills with a credential that opens doors." },
            { Icon: Heart, title: "Values", body: "Learner outcomes over vanity metrics. Transparency, quality, and craft in everything." },
          ].map((v, i) => (
            <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-8 shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-[oklch(0.65_0.14_75)] text-gold-foreground shadow-gold">
                <v.Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{v.title}</h3>
              <p className="mt-2 text-muted-foreground">{v.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Statistics />

      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]">Journey</div>
            <h2 className="mt-2 font-display text-4xl font-bold">15 years, one obsession: <span className="text-gradient-brand">learner outcomes</span>.</h2>
          </div>
          <div className="mt-12 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((e, i) => (
                <div key={e.y} className={`relative grid md:grid-cols-2 gap-6 md:gap-12 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                  <div className="md:[direction:ltr]">
                    <div className="ml-10 md:ml-0 rounded-2xl border border-border bg-card p-6 shadow-soft">
                      <div className="text-xs font-bold text-gold uppercase tracking-wider">{e.y}</div>
                      <div className="mt-1 font-display text-xl font-bold">{e.t}</div>
                      <p className="mt-2 text-sm text-muted-foreground">{e.d}</p>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 -translate-y-1/2 top-6 md:top-1/2 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-gold to-[oklch(0.65_0.15_60)] text-gold-foreground shadow-gold">
                    <Rocket className="h-4 w-4" />
                  </div>
                  <div className="hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </SiteLayout>
  );
}
