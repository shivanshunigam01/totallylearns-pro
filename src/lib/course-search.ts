import { courses, type Course } from "@/lib/mock-data";

/** Match courses by title, category, slug, or description. */
export function matchesCourseQuery(course: Course, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    course.title.toLowerCase().includes(q) ||
    course.category.toLowerCase().includes(q) ||
    course.categorySlug.toLowerCase().includes(q) ||
    course.slug.toLowerCase().includes(q) ||
    course.short.toLowerCase().includes(q) ||
    course.difficulty.toLowerCase().includes(q)
  );
}

/** Live search suggestions for autocomplete dropdowns. */
export function searchCourses(query: string, limit = 5): Course[] {
  const q = query.trim();
  if (!q) return [];
  return courses.filter((c) => matchesCourseQuery(c, q)).slice(0, limit);
}
