import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, ChevronRight, ChevronLeft } from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { courses, categories } from "@/lib/mock-data";
import { CourseCard } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { matchesCourseQuery } from "@/lib/course-search";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildPageHead, webPageJsonLd } from "@/lib/seo";

const PAGE_SIZE = 8;

type CoursesSearch = {
  q?: string;
  page?: number;
};

const TITLE = "All Courses — PMP, AWS, Azure & Cybersecurity | Totally Learns";
const DESCRIPTION =
  "Browse Totally Learns certification courses in cloud, cybersecurity, project management, DevOps and analytics. Exact USD pricing and expert-led training.";

export const Route = createFileRoute("/courses/")({
  validateSearch: (search: Record<string, unknown>): CoursesSearch => {
    const rawPage = search.page;
    const pageNum =
      typeof rawPage === "number"
        ? rawPage
        : typeof rawPage === "string"
          ? Number(rawPage)
          : undefined;
    return {
      q: typeof search.q === "string" ? search.q : undefined,
      page: pageNum && pageNum > 0 ? Math.floor(pageNum) : undefined,
    };
  },
  component: CoursesPage,
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/courses",
      keywords:
        "Totally Learns courses, PMP certification course, AWS training, Azure AZ-900, CompTIA Security+",
    }),
});

function CoursesPage() {
  const navigate = useNavigate({ from: Route.fullPath });
  const { q = "", page: pageParam } = Route.useSearch();
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, setPending] = useState<string[]>([]);
  const page = pageParam ?? 1;

  const setQuery = (next: string) => {
    void navigate({
      search: (prev) => {
        const value = next.trim();
        return {
          ...prev,
          q: value || undefined,
          page: undefined,
        };
      },
      replace: true,
    });
  };

  const setPage = (next: number) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        page: next > 1 ? next : undefined,
      }),
      replace: true,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (!matchesCourseQuery(c, q)) return false;
      if (selected.length && !selected.includes(c.categorySlug)) return false;
      return true;
    });
  }, [q, selected]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);
  const showingFrom = filtered.length === 0 ? 0 : start + 1;
  const showingTo = Math.min(start + PAGE_SIZE, filtered.length);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalPages, page]);

  const togglePending = (slug: string) =>
    setPending((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));

  const applyFilters = () => {
    setSelected(pending);
    setPage(1);
  };

  const resetFilters = () => {
    setPending([]);
    setSelected([]);
    setPage(1);
  };

  const categoryList = [...categories].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <SiteLayout>
      <JsonLd
        data={[
          webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: "/courses" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
          ]),
        ]}
      />
      <section className="border-b border-border bg-muted/30">
        <div className="container-page py-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-[oklch(0.55_0.12_85)]">
            Home
          </Link>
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
                Showing {showingFrom}-{showingTo} of {filtered.length} results
                {q.trim() ? (
                  <>
                    {" "}
                    for “<span className="text-foreground font-medium">{q.trim()}</span>”
                  </>
                ) : null}
              </p>
            </div>
            <Button variant="outline" className="rounded-full">
              Newly published
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
            <div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((c, i) => (
                  <CourseCard key={c.id} course={c} index={i} />
                ))}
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

              {filtered.length > 0 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous page"
                    disabled={safePage <= 1}
                    onClick={() => setPage(safePage - 1)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground disabled:opacity-40 hover:border-gold/50 transition"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      className={cn(
                        "grid h-10 w-10 place-items-center rounded-full text-sm font-semibold transition",
                        n === safePage
                          ? "bg-gold text-gold-foreground shadow-gold"
                          : "border border-border bg-card text-foreground hover:border-gold/50",
                      )}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label="Next page"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage(safePage + 1)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground disabled:opacity-40 hover:border-gold/50 transition"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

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
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs text-[oklch(0.55_0.12_85)] hover:underline"
                  >
                    Reset
                  </button>
                </div>
                <div className="space-y-3">
                  {categories.map((c) => (
                    <label key={c.slug} className="flex items-center gap-3 cursor-pointer text-sm">
                      <Checkbox
                        checked={pending.includes(c.slug)}
                        onCheckedChange={() => togglePending(c.slug)}
                      />
                      <span className="flex-1 text-foreground/85">{c.name}</span>
                    </label>
                  ))}
                </div>

                <h3 className="font-display font-bold mt-6 mb-4">Levels</h3>
                <div className="space-y-3 text-sm">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <Checkbox defaultChecked /> <span>All Levels</span>
                  </label>
                </div>

                <Button
                  onClick={applyFilters}
                  className="w-full rounded-full mt-5 bg-gold text-gold-foreground hover:bg-gold/90 font-semibold"
                >
                  Apply
                </Button>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <h3 className="font-display font-bold mb-4">Course Categories</h3>
                <ul className="space-y-2.5 text-sm">
                  {categoryList.map((c) => (
                    <li key={c.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          setPending([c.slug]);
                          setSelected([c.slug]);
                          setPage(1);
                        }}
                        className="w-full flex items-center justify-between text-left text-foreground/85 hover:text-[oklch(0.55_0.12_85)] transition"
                      >
                        <span>{c.name}</span>
                        <span className="text-muted-foreground">({c.count})</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
