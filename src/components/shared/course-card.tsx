import { motion } from "framer-motion";
import type { ReactNode, MouseEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, Play } from "lucide-react";
import type { Course } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const navigate = useNavigate();
  const hasDiscount = Boolean(course.originalPrice && course.originalPrice > course.price);

  const openDetail = (e?: MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    void navigate({
      to: "/courses/$slug",
      params: { slug: course.slug },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index, 7) * 0.05 }}
      className="h-full"
    >
      <button
        type="button"
        onClick={openDetail}
        aria-label={`Open ${course.title}`}
        className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
      >
        <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${course.gradient}`}>
          <img
            src={course.image}
            alt={`${course.title} course thumbnail`}
            width={640}
            height={400}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />
          <div className="absolute top-3 left-3 z-10">
            <span className="rounded-md bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-foreground shadow-md">
              {course.category}
            </span>
          </div>
          <div className="absolute inset-x-4 bottom-4 z-10 text-white">
            <div className="font-display text-lg sm:text-xl font-bold leading-tight drop-shadow-md line-clamp-2">
              {course.bannerTitle ?? course.title}
            </div>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display text-base font-bold leading-snug text-foreground line-clamp-2 group-hover:text-[oklch(0.55_0.12_85)] transition">
            {course.title}
          </h3>
          <p className="mt-1.5 text-xs text-muted-foreground">{course.instructor}</p>
          <p className="mt-2 text-sm text-foreground/75 line-clamp-2">{course.short}</p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>{course.lessons} Lessons</span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-sm font-semibold text-[oklch(0.55_0.12_85)]">Only</span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through decoration-[oklch(0.55_0.12_85)]/70">
                {formatCurrency(course.originalPrice!)}
              </span>
            )}
            <span className="text-xl font-display font-bold text-[oklch(0.55_0.12_85)]">
              {formatCurrency(course.price)}
            </span>
          </div>

          <span className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-gold-foreground shadow-gold group-hover:bg-gold/90 transition">
            <Play className="mr-1.5 h-4 w-4" /> Start Learning
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export function CourseCardMini({ course }: { course: Course }) {
  return <CourseCard course={course} />;
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  right,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        {eyebrow && (
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]">
            {eyebrow}
          </div>
        )}
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          {title} {accent && <span className="text-gradient-brand">{accent}</span>}
        </h2>
      </div>
      {right}
    </div>
  );
}
