import { courses, type Course } from "@/lib/mock-data";
import curricula from "@/lib/course-curricula.json";
import courseCopy from "@/lib/course-copy.json";
import { agileCourseContent } from "@/lib/agile-course-content";

export type CurriculumSection = {
  title: string;
  lessons: string[];
};

export type CourseReview = {
  name: string;
  rating: number;
  comment: string;
  date: string;
};

export type CourseDetail = Course & {
  excerpt: string;
  ratingCount: number;
  studentsEnrolled: number;
  language: string;
  access: string;
  mode: string;
  certificate: boolean;
  practiceTests: string;
  learn: string[];
  outcomes: string[];
  audience: string[];
  prerequisites: string[];
  highlights: string[];
  description: string[];
  sections: CurriculumSection[];
  faqs: { q: string; a: string }[];
  reviews: CourseReview[];
  instructorTitle: string;
  instructorBio: string;
  instructorAvatar: string;
  certificateImage: string;
};

type CurriculumEntry = {
  excerpt: string;
  students: number;
  duration: string;
  sections: CurriculumSection[];
};

type CopyEntry = {
  excerpt?: string;
  description?: string[];
  learn?: string[];
  audience?: string[];
  prerequisites?: string[];
  highlights?: string[];
  outcomes?: string[];
  practiceTests?: string;
  faqs?: { q: string; a: string }[];
  duration?: string;
  students?: number;
};

const curriculumById = curricula as Record<string, CurriculumEntry>;
const copyById = courseCopy as unknown as Record<string, CopyEntry>;

const sharedFaqs = [
  {
    q: "What are the prerequisites for the course?",
    a: "Most learners need basic computer literacy and a willingness to practice. Specific recommended background is listed on each course page under Prerequisites.",
  },
  {
    q: "How long do I have access to the course?",
    a: "You receive lifetime access to course materials, including future content updates for the same exam version.",
  },
  {
    q: "Is the certificate included?",
    a: "Yes. After completing the training, you receive a Totally Learn course completion certificate. Official vendor certifications require passing the vendor exam separately.",
  },
  {
    q: "Do you provide exam voucher support?",
    a: "Yes. Our team can guide you on vouchers, exam booking, and retake policies for the related certification exam.",
  },
  {
    q: "Can I get a refund?",
    a: "If the course is not a fit, contact us within the refund window listed in our refund policy and we will help resolve it quickly.",
  },
];

const sharedReviews: CourseReview[] = [
  {
    name: "Priya Sharma",
    rating: 5,
    comment: "Clear explanations and practical labs. I passed my exam on the first attempt.",
    date: "Mar 2026",
  },
  {
    name: "Daniel Okoye",
    rating: 5,
    comment: "Excellent structure and support. The instructors answered every doubt quickly.",
    date: "Feb 2026",
  },
  {
    name: "Ananya Rao",
    rating: 4,
    comment: "Great value for money. The curriculum maps perfectly to the real exam objectives.",
    date: "Jan 2026",
  },
];

function defaultsFor(course: Course) {
  return {
    learn: [
      `Core concepts and exam objectives for ${course.title}`,
      "Hands-on labs and real-world scenarios",
      "Best practices used on the job by certified professionals",
      "Practice strategies to pass the certification exam with confidence",
    ],
    outcomes: [
      `Be ready for the official ${course.category.toLowerCase()} certification path`,
      "Apply skills immediately in projects and interviews",
      "Demonstrate job-ready knowledge to employers",
      "Build a foundation for advanced certifications",
    ],
    audience: [
      "Professionals aiming for industry certification",
      "Career switchers entering IT and related roles",
      "Students and graduates building competitive credentials",
      "Teams upskilling for enterprise projects",
    ],
    prerequisites: [
      "Basic computer and internet skills",
      "Dedication to complete labs and practice tests",
      course.difficulty === "Beginner"
        ? "No prior certification required"
        : "Foundational IT or related domain knowledge recommended",
    ],
    highlights: [
      `${course.lessons} structured lessons`,
      `${course.duration} of focused training`,
      "Expert-led instruction and career guidance",
      "Course completion certificate included",
      "24/7 learner support",
    ],
    description: [
      course.short,
      `This ${course.title} program is designed for professionals who want practical, exam-aligned training. You will learn through instructor-led explanations, hands-on exercises, and review checkpoints that mirror real certification objectives.`,
      `Join thousands of learners who trust Totally Learn for ${course.category.toLowerCase()} certifications — with lifetime access, 24/7 support, and a clear path from enrollment to exam readiness.`,
    ],
  };
}

function pickList(preferred?: string[], fallback?: string[]) {
  return preferred && preferred.length > 0 ? preferred : (fallback ?? []);
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getCourseDetail(slug: string): CourseDetail | undefined {
  const course = getCourseBySlug(slug);
  if (!course) return undefined;

  const agile = agileCourseContent[course.id];
  const curriculum: Partial<CurriculumEntry> | undefined = agile ?? curriculumById[course.id];
  const copy: CopyEntry | undefined = agile ?? copyById[course.id];
  const courseFaqs = copy?.faqs ?? [];
  const base = defaultsFor(course);

  const description = pickList(copy?.description, base.description);
  const learn = pickList(copy?.learn, base.learn);
  const audience = pickList(copy?.audience, base.audience);
  const prerequisites = pickList(copy?.prerequisites, base.prerequisites);
  const highlights = pickList(copy?.highlights, base.highlights);

  const sections = curriculum?.sections ?? [
    {
      title: "Getting Started",
      lessons: ["Welcome & orientation", "Exam overview", "Study plan"],
    },
    {
      title: "Core Concepts",
      lessons: ["Foundations", "Hands-on practice", "Knowledge check"],
    },
    {
      title: "Exam Readiness",
      lessons: ["Practice questions", "Review session", "Next steps"],
    },
  ];

  const lectureCount = sections.reduce((n, s) => n + s.lessons.length, 0);

  return {
    ...course,
    excerpt: copy?.excerpt || curriculum?.excerpt || course.short,
    duration: copy?.duration || curriculum?.duration || course.duration,
    ratingCount: course.rating > 0 ? 4528 : 0,
    studentsEnrolled: copy?.students || curriculum?.students || course.students,
    language: "English",
    access: "Lifetime access",
    mode: "Online classroom",
    certificate: true,
    practiceTests: copy?.practiceTests ?? "20+ Practice Tests",
    description,
    learn,
    outcomes: pickList(copy?.outcomes, base.outcomes),
    audience,
    prerequisites,
    highlights: highlights.length
      ? highlights
      : [
          `${lectureCount || course.lessons} structured lessons`,
          `${copy?.duration || course.duration} of focused training`,
          "Expert-led instruction and career guidance",
          "Course completion certificate included",
        ],
    sections,
    faqs: [
      {
        q: `Who should take the ${course.title}?`,
        a: audience.slice(0, 3).join(" ") || base.audience.join(" "),
      },
      ...courseFaqs,
      ...sharedFaqs.filter((f) => !courseFaqs.some((c) => c.q === f.q)),
    ],
    reviews: course.rating > 0 ? sharedReviews : [],
    instructorTitle: `${course.category} Expert`,
    instructorBio:
      "Expert-led platform empowering professionals with top-tier PMI, CompTIA, ISACA, and cloud certification training.",
    instructorAvatar: "/images/avatar-1.jpg",
    certificateImage: "/images/certificate-sample.png",
  };
}

export function getRelatedCourses(slug: string, limit = 3): Course[] {
  const current = getCourseBySlug(slug);
  if (!current) return courses.slice(0, limit);
  const sameCategory = courses.filter(
    (c) => c.slug !== slug && c.categorySlug === current.categorySlug,
  );
  const others = courses.filter(
    (c) => c.slug !== slug && c.categorySlug !== current.categorySlug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function curriculumStats(sections: CurriculumSection[]) {
  const lectures = sections.reduce((sum, s) => sum + s.lessons.length, 0);
  return { sections: sections.length, lectures };
}
