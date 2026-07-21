import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getPopularCourses } from "@/lib/mock-data";
import { CourseCard } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function PopularCourses() {
  const list = getPopularCourses();

  return (
    <section className="py-20 sm:py-24 bg-background">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            <span className="text-[oklch(0.55_0.12_85)]">Popular</span> Courses
          </h2>
          <Button asChild variant="ghost" className="text-[oklch(0.55_0.12_85)] hover:bg-gold/10 font-semibold">
            <Link to="/courses">
              See More <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <Carousel
          opts={{ align: "start", loop: false, watchDrag: false }}
          className="relative w-full px-10 sm:px-12"
        >
          <CarouselContent className="-ml-4">
            {list.map((course, i) => (
              <CarouselItem
                key={course.id}
                className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <CourseCard course={course} index={i} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 border-gold/60 text-[oklch(0.55_0.12_85)] hover:bg-gold hover:text-gold-foreground h-10 w-10 disabled:opacity-30" />
          <CarouselNext className="right-0 border-gold/60 text-[oklch(0.55_0.12_85)] hover:bg-gold hover:text-gold-foreground h-10 w-10 disabled:opacity-30" />
        </Carousel>
      </div>
    </section>
  );
}
