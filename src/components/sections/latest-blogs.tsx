import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/mock-data";
import { SectionHeading } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";

export function LatestBlogs() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Insights"
          title="Latest"
          accent="News"
          right={
            <Button asChild variant="ghost" className="text-orange hover:bg-orange/10">
              <Link to="/blog">See more <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all"
            >
              <Link to="/blog" className="block">
                <div className={`relative aspect-[16/10] bg-gradient-to-br ${p.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.5),transparent_50%)]" />
                  <div className="absolute inset-4 grid grid-cols-3 gap-2 opacity-60">
                    {Array.from({ length: 9 }).map((_, k) => (
                      <div key={k} className="rounded bg-white/10 border border-white/10" />
                    ))}
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy">{p.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-foreground group-hover:text-navy transition line-clamp-2 leading-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{p.author} · {p.date}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{p.readTime}</span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
