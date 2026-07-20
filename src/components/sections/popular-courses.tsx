import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { courses } from "@/lib/mock-data";
import { CourseCard, SectionHeading } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";

export function PopularCourses() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Bestsellers"
          title="Popular"
          accent="Courses"
          right={
            <Button asChild variant="ghost" className="text-[oklch(0.55_0.12_85)] hover:bg-gold/10">
              <Link to="/courses">See more <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.slice(0, 4).map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
        </div>
      </div>
    </section>
  );
}
