import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Search } from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { blogPosts } from "@/lib/mock-data";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => ({
    meta: [
      { title: "Blog — TotallyLearns" },
      { name: "description", content: "Career playbooks, certification insights and industry news from the TotallyLearns team." },
      { property: "og:title", content: "TotallyLearns Blog" },
      { property: "og:description", content: "Career playbooks and certification insights." },
    ],
  }),
});

function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <SiteLayout>
      <section className="bg-hero-mesh py-16 sm:py-24">
        <div className="container-page">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-orange">The Journal</div>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Insights for people who take <span className="text-gradient-brand">certification seriously</span>.</h1>
          <div className="mt-8 relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input placeholder="Search articles…" className="w-full rounded-full border border-border bg-card pl-11 pr-4 py-3 text-sm shadow-soft" />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Link to="/blog" className="group rounded-3xl overflow-hidden border border-border bg-card shadow-soft hover:shadow-glow transition">
            <div className={`aspect-[16/9] bg-gradient-to-br ${featured.gradient} relative`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.4),transparent_50%)]" />
              <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy">{featured.category}</span>
            </div>
            <div className="p-8">
              <h2 className="font-display text-3xl font-bold group-hover:text-navy transition">{featured.title}</h2>
              <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-6 text-xs text-muted-foreground">{featured.author} · {featured.date} · <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{featured.readTime}</span></div>
            </div>
          </Link>

          <div className="space-y-4">
            {rest.map((p) => (
              <Link key={p.slug} to="/blog" className="group flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-glow transition">
                <div className={`aspect-square w-28 shrink-0 rounded-xl bg-gradient-to-br ${p.gradient}`} />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange">{p.category}</span>
                  <h3 className="mt-1 font-display font-bold group-hover:text-navy transition line-clamp-2 leading-snug">{p.title}</h3>
                  <div className="mt-2 text-xs text-muted-foreground">{p.date} · {p.readTime}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
