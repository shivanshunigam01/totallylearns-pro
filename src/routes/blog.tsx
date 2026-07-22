import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Search } from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { blogPosts } from "@/lib/mock-data";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildPageHead, webPageJsonLd } from "@/lib/seo";

const TITLE = "Blog — Certification Insights & Career Playbooks | Totally Learns";
const DESCRIPTION =
  "Career playbooks, certification insights and industry news from the Totally Learns team — PMP, AWS, Azure, Security+ and more.";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/blog",
      keywords: "Totally Learns blog, certification tips, PMP study guide, AWS vs Azure",
      type: "article",
    }),
});

function BlogPage() {
  const [featured, ...rest] = blogPosts;
  return (
    <SiteLayout>
      <JsonLd
        data={[
          webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />
      <section className="bg-hero-mesh py-16 sm:py-24">
        <div className="container-page">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]">The Journal</div>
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
            <div className="aspect-[16/9] relative overflow-hidden bg-muted">
              <img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute top-4 left-4 rounded-full bg-card/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground">{featured.category}</span>
            </div>
            <div className="p-8">
              <h2 className="font-display text-3xl font-bold group-hover:text-[oklch(0.55_0.12_85)] transition">{featured.title}</h2>
              <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-6 text-xs text-muted-foreground">{featured.author} · {featured.date} · <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{featured.readTime}</span></div>
            </div>
          </Link>

          <div className="space-y-4">
            {rest.map((p) => (
              <Link key={p.slug} to="/blog" className="group flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-glow transition">
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <img src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[oklch(0.55_0.12_85)]">{p.category}</span>
                  <h3 className="mt-1 font-display font-bold group-hover:text-[oklch(0.55_0.12_85)] transition line-clamp-2 leading-snug">{p.title}</h3>
                  <div className="mt-2 text-xs text-muted-foreground">{p.date} · {p.readTime}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="container-page mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p) => (
            <Link
              key={`grid-${p.slug}`}
              to="/blog"
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-card/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground">{p.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold line-clamp-2 group-hover:text-[oklch(0.55_0.12_85)] transition">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
