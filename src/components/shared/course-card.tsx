import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star, Users, Clock, BookOpen, Play, Heart, ArrowRight } from "lucide-react";
import type { Course } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const discount = course.originalPrice ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
    >
      <div className={`relative aspect-[16/10] bg-gradient-to-br ${course.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.18),transparent_50%),radial-gradient(circle_at_80%_100%,rgba(212,175,55,0.25),transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-3 left-3 z-10">
          <span className="rounded-full bg-orange px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">{course.category}</span>
        </div>
        <button aria-label="Save" className="absolute top-3 right-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 backdrop-blur hover:bg-white transition">
          <Heart className="h-4 w-4 text-navy" />
        </button>
        <div className="absolute inset-x-4 bottom-4 text-white">
          <div className="font-display text-xl font-bold leading-tight drop-shadow-md line-clamp-2">{course.title}</div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs text-muted-foreground">{course.instructor}</p>
        <p className="mt-2 text-sm text-foreground/80 line-clamp-2">{course.short}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-gold text-gold" /> <b className="text-foreground">{course.rating}</b></span>
          <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {course.students.toLocaleString()}</span>
          <span className="inline-flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {course.lessons} lessons</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.duration}</span>
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{course.difficulty}</div>
            <div className="flex items-baseline gap-2 mt-1">
              {course.originalPrice && (
                <span className="text-xs text-muted-foreground line-through">${course.originalPrice}</span>
              )}
              <span className="text-xl font-display font-bold text-orange">${course.price}</span>
              {discount > 0 && <span className="text-[10px] font-bold text-emerald-600">-{discount}%</span>}
            </div>
          </div>
          <Button asChild size="sm" className="rounded-full bg-navy hover:bg-navy/90">
            <Link to="/courses"><Play className="mr-1 h-3.5 w-3.5" /> Enroll</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export function CourseCardMini({ course }: { course: Course }) {
  return <CourseCard course={course} />;
}

export function SectionHeading({ eyebrow, title, accent, right }: { eyebrow?: string; title: string; accent?: string; right?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        {eyebrow && <div className="text-xs font-bold uppercase tracking-[0.24em] text-orange">{eyebrow}</div>}
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          {title} {accent && <span className="text-gradient-brand">{accent}</span>}
        </h2>
      </div>
      {right}
    </div>
  );
}
