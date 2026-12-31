import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, type ComponentType, type ReactNode } from "react";
import {
  ChevronRight,
  Star,
  MonitorPlay,
  Languages,
  Headphones,
  Infinity as InfinityIcon,
  BadgeCheck,
  Clock,
  BookOpen,
  Play,
} from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { CourseCard } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  curriculumStats,
  getCourseDetail,
  getRelatedCourses,
} from "@/lib/course-details";
import { formatCurrency } from "@/lib/utils";
import { siteContact } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbJsonLd,
  buildPageHead,
  courseJsonLd,
  webPageJsonLd,
} from "@/lib/seo";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const detail = getCourseDetail(params.slug);
    if (!detail) throw notFound();
    return { detail, related: getRelatedCourses(params.slug, 3) };
  },
  head: ({ loaderData }) => {
    const detail = loaderData?.detail;
    const title = detail ? `${detail.title} | Totally Learns` : "Course | Totally Learns";
    const description =
      detail?.excerpt ??
      "Expert-led certification training from Totally Learns — PMP, AWS, Azure and more.";
    const path = detail ? `/courses/${detail.slug}` : "/courses";
    return buildPageHead({
      title,
      description,
      path,
      image: detail?.image,
      type: "product",
      keywords: detail
        ? `${detail.title}, ${detail.category}, Totally Learns, certification training`
        : undefined,
    });
  },
  component: CourseDetailPage,
});

function CourseDetailPage() {
  const { detail, related } = Route.useLoaderData();
  const stats = curriculumStats(detail.sections);
  const [sent, setSent] = useState(false);
  const hasDiscount = Boolean(detail.originalPrice && detail.originalPrice > detail.price);
  const path = `/courses/${detail.slug}`;

  return (
    <SiteLayout>
      <JsonLd
        data={[
          webPageJsonLd({
            title: detail.title,
            description: detail.excerpt,
            path,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
            { name: detail.title, path },
          ]),
          courseJsonLd(detail),
        ]}
      />
      <section className="border-b border-border bg-muted/30">
        <div className="container-page py-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-[oklch(0.55_0.12_85)]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/courses" className="hover:text-[oklch(0.55_0.12_85)]">
            All Courses
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium line-clamp-1">{detail.title}</span>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <div className="inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-foreground">
              {detail.category}
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground">
              {detail.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-3xl">{detail.excerpt}</p>
            {detail.rating > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1 text-[oklch(0.55_0.12_85)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.round(detail.rating) ? "fill-gold text-gold" : "text-muted-foreground/40"}`}
                    />
                  ))}
                  <b className="ml-1 text-foreground">{detail.rating.toFixed(1)}</b>
                </span>
                <span className="text-muted-foreground">
                  {detail.ratingCount.toLocaleString()} Ratings
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">
                  {detail.studentsEnrolled.toLocaleString()} students
                </span>
              </div>
            )}

            {/* Description */}
            <div className="mt-10 space-y-8">
              <ContentBlock title="Course Description">
                {detail.description.map((p) => (
                  <p key={p.slice(0, 40)} className="text-foreground/80 leading-relaxed">
                    {p}
                  </p>
                ))}
              </ContentBlock>

              <ContentBlock title="What you will learn">
                <BulletList items={detail.learn} />
              </ContentBlock>

              <ContentBlock title="Course Highlights">
                <BulletList items={detail.highlights} />
              </ContentBlock>

              <ContentBlock title="Who should take this course?">
                <BulletList items={detail.audience} />
              </ContentBlock>

              <ContentBlock title="Prerequisites">
                <BulletList items={detail.prerequisites} />
              </ContentBlock>

              <ContentBlock title="Learning Outcomes">
                <BulletList items={detail.outcomes} />
              </ContentBlock>

              <ContentBlock title="Earn Your Course Completion Certificate">
                <p className="text-foreground/80 leading-relaxed">
                  Complete the training and receive a branded Totally Learn certificate you can share on LinkedIn and with employers.
                </p>
                <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  <img
                    src={detail.certificateImage}
                    alt="Course completion certificate sample"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </ContentBlock>

              {/* Curriculum */}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Course Content</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {stats.sections} Sections · {stats.lectures} Lectures · {detail.duration} total length
                </p>
                <Accordion type="multiple" className="mt-6 space-y-3">
                  {detail.sections.map((section, i) => (
                    <AccordionItem
                      key={section.title}
                      value={`sec-${i}`}
                      className="rounded-xl border border-border bg-card px-4 shadow-soft data-[state=open]:border-gold/40"
                    >
                      <AccordionTrigger className="hover:no-underline py-4 font-semibold text-left">
                        <span className="pr-3">
                          {section.title}
                          <span className="ml-2 text-xs font-normal text-muted-foreground">
                            ({section.lessons.length} lectures)
                          </span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 pb-2">
                          {section.lessons.map((lesson) => (
                            <li
                              key={lesson}
                              className="flex items-start gap-2.5 text-sm text-foreground/80"
                            >
                              <Play className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[oklch(0.55_0.12_85)]" />
                              <span>{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  Frequently asked questions
                </h2>
                <Accordion type="single" collapsible className="mt-6">
                  {detail.faqs.map((f, i) => (
                    <AccordionItem
                      key={f.q}
                      value={`faq-${i}`}
                      className="rounded-xl border border-border bg-card px-5 mb-3 shadow-soft"
                    >
                      <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Reviews + inquiry */}
              <div className={detail.reviews.length > 0 ? "grid gap-8 lg:grid-cols-2" : "max-w-xl"}>
                {detail.reviews.length > 0 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight">Learner reviews</h2>
                    <div className="mt-3 flex items-center gap-2 text-[oklch(0.55_0.12_85)]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                      ))}
                      <span className="ml-1 text-foreground font-bold text-lg">{detail.rating.toFixed(1)}</span>
                    </div>
                    <div className="mt-6 space-y-4">
                      {detail.reviews.map((r) => (
                        <div key={r.name} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                          <div className="flex items-center justify-between gap-3">
                            <div className="font-semibold">{r.name}</div>
                            <div className="text-xs text-muted-foreground">{r.date}</div>
                          </div>
                          <div className="mt-1 flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${i < r.rating ? "fill-gold text-gold" : "text-muted-foreground/30"}`}
                              />
                            ))}
                          </div>
                          <p className="mt-3 text-sm text-foreground/80">{r.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft h-fit">
                  <h2 className="font-display text-2xl font-bold tracking-tight">Get in touch with us</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Questions about this course? Our advisors reply within a few hours.
                  </p>
                  <form
                    className="mt-5 space-y-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSent(true);
                    }}
                  >
                    <Field label="Full Name" placeholder="Your name" required />
                    <Field label="Email Address" type="email" placeholder="you@company.com" required />
                    <Field label="Contact Number" type="tel" placeholder={siteContact.phone} />
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder={`I'm interested in ${detail.title}…`}
                        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold"
                    >
                      Send Message
                    </Button>
                    {sent && (
                      <p className="text-sm text-emerald-700">
                        Thanks — we received your message and will get back shortly.
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-glow">
              <div className={`relative aspect-[16/10] bg-gradient-to-br ${detail.gradient}`}>
                <img
                  src={detail.image}
                  alt={detail.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              </div>
              <div className="p-5 space-y-4">
                <div>
                  {hasDiscount && (
                    <div className="text-sm text-muted-foreground line-through">
                      {formatCurrency(detail.originalPrice!)}
                    </div>
                  )}
                  <div className="font-display text-3xl font-black text-[oklch(0.55_0.12_85)]">
                    {formatCurrency(detail.price)}
                  </div>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold shadow-gold"
                >
                  <a href={siteContact.paymentUrl} target="_blank" rel="noopener noreferrer">
                    Buy Now
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full rounded-full">
                  <a href={siteContact.whatsappHref} target="_blank" rel="noopener noreferrer">
                    Talk on WhatsApp
                  </a>
                </Button>

                <ul className="space-y-3 pt-2 text-sm">
                  <Feature icon={MonitorPlay} label="Online classroom" value={detail.mode} />
                  <Feature icon={Clock} label="Duration" value={detail.duration} />
                  <Feature icon={BookOpen} label="Lessons" value={`${detail.lessons} lessons`} />
                  <Feature icon={BadgeCheck} label="Practice" value={detail.practiceTests} />
                  <Feature icon={Languages} label="Language" value={detail.language} />
                  <Feature icon={Headphones} label="Support" value="24/7 Support" />
                  <Feature icon={InfinityIcon} label="Access" value={detail.access} />
                  <Feature icon={BadgeCheck} label="Certificate" value="Certificate of completion" />
                </ul>

                <div className="border-t border-border pt-4 flex items-center gap-3">
                  <img
                    src={detail.instructorAvatar}
                    alt={detail.instructor}
                    className="h-12 w-12 rounded-full object-cover border border-border"
                  />
                  <div>
                    <div className="font-semibold text-sm">{detail.instructor}</div>
                    <div className="text-xs text-muted-foreground">{detail.instructorTitle}</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-14 bg-muted/30 border-t border-border">
          <div className="container-page">
            <h2 className="font-display text-3xl font-bold tracking-tight">
              Customers who bought this course also bought
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((c, i) => (
                <CourseCard key={c.id} course={c} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

function ContentBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-foreground/80 leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Feature({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold/15 text-[oklch(0.55_0.12_85)]">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="font-medium text-foreground">{value}</div>
      </div>
    </li>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20"
      />
    </div>
  );
}
