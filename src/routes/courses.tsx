import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, LayoutGrid, List, ChevronRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { courses, categories } from "@/lib/mock-data";
import { CourseCard } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { matchesCourseQuery } from "@/lib/course-search";

type CoursesSearch = {
  q?: string;
};

export const Route = createFileRoute("/courses")({
  validateSearch: (search: Record<string, unknown>): CoursesSearch => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  component: CoursesPage,
  head: () => ({
    meta: [
      { title: "Courses — TotallyLearns" },
      { name: "description", content: "Browse premium certification courses in cloud, cybersecurity, project management, DevOps and analytics." },
      { property: "og:title", content: "Courses — TotallyLearns" },
      { property: "og:description", content: "Browse premium certification courses at TotallyLearns." },
    ],
  }),
});

function CoursesPage() {
  const navigate = useNavigate({ from: Route.fullPath });
  const { q = "" } = Route.useSearch();
  const [selected, setSelected] = useState<string[]>([]);
  const [view, setView] = useState<"grid" | "list">("grid");

  const setQuery = (next: string) => {
    void navigate({
      search: (prev) => {
        const value = next.trim();
        return value ? { ...prev, q: value } : { ...prev, q: undefined };
      },
      replace: true,
    });
  };

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (!matchesCourseQuery(c, q)) return false;
      if (selected.length && !selected.includes(c.categorySlug)) return false;
      return true;
    });
  }, [q, selected]);

  const toggle = (slug: string) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));

  return (
    <SiteLayout>
      <section className="border-b border-border bg-muted/30">
        <div className="container-page py-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-[oklch(0.55_0.12_85)]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">All Courses</span>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight">Courses</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Showing {filtered.length} of {courses.length} results
                {q.trim() ? (
                  <>
                    {" "}for “<span className="text-foreground font-medium">{q.trim()}</span>”
                  </>
                ) : null}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex rounded-full border border-border bg-card p-1">
                <button onClick={() => setView("grid")} aria-label="Grid view" className={`grid h-8 w-8 place-items-center rounded-full ${view === "grid" ? "bg-gold text-gold-foreground" : "text-muted-foreground"}`}><LayoutGrid className="h-4 w-4" /></button>
                <button onClick={() => setView("list")} aria-label="List view" className={`grid h-8 w-8 place-items-center rounded-full ${view === "list" ? "bg-gold text-gold-foreground" : "text-muted-foreground"}`}><List className="h-4 w-4" /></button>
              </div>
              <Button variant="outline" className="rounded-full"><SlidersHorizontal className="mr-1.5 h-4 w-4" /> Sort: Newest</Button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            <aside className="space-y-6 lg:sticky lg:top-28 self-start">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    value={q}
                    onChange={(e) => setQuery(e.target.value)}
                    type="search"
                    placeholder="Search courses…"
                    className="w-full rounded-full border border-border bg-background pl-10 pr-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold">Categories</h3>
                  <button onClick={() => setSelected([])} className="text-xs text-[oklch(0.55_0.12_85)] hover:underline">Reset</button>
                </div>
                <div className="space-y-3">
                  {categories.map((c) => (
                    <label key={c.slug} className="flex items-center gap-3 cursor-pointer text-sm">
                      <Checkbox checked={selected.includes(c.slug)} onCheckedChange={() => toggle(c.slug)} />
                      <span className="flex-1 text-foreground/85">{c.name}</span>
                      <span className="text-xs text-muted-foreground">({c.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <h3 className="font-display font-bold mb-4">Levels</h3>
                <div className="space-y-3 text-sm">
                  {["All Levels", "Beginner", "Intermediate", "Advanced"].map((l) => (
                    <label key={l} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox /> <span>{l}</span>
                    </label>
                  ))}
                </div>
                <Button className="w-full rounded-full mt-5 bg-gold text-gold-foreground hover:bg-gold/90 font-semibold">Apply filters</Button>
              </div>
            </aside>

            <div className={view === "grid" ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3" : "space-y-4"}>
              {filtered.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
                  No courses match “{q.trim() || "your filters"}”.
                  {q.trim() ? (
                    <div className="mt-4">
                      <Button variant="outline" className="rounded-full" onClick={() => setQuery("")}>
                        Clear search
                      </Button>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
