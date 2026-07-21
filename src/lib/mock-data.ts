/** Local images in /public for reliable loading across all sections. */
export const images = {
  hero: "/hero.webp",
  about: "/images/about.webp",
  contact: "/images/contact.webp",
  voucher: "/images/voucher.webp",
  learning: "/images/learning.webp",
  classroom: "/images/classroom.webp",
} as const;

export type Course = {
  id: string;
  slug: string;
  title: string;
  bannerTitle?: string;
  category: string;
  categorySlug: string;
  instructor: string;
  rating: number;
  students: number;
  lessons: number;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  originalPrice?: number;
  gradient: string;
  image: string;
  short: string;
};

/** Full Totally Learn catalog (18 courses) — prices & lesson counts from live site. */
export const courses: Course[] = [
  {
    id: "27448",
    slug: "comptia-security-plus",
    title: "CompTIA Security+ Certification Training",
    bannerTitle: "CompTIA Security+ Certification Training",
    category: "Cyber Security",
    categorySlug: "cyber-security",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 12430,
    lessons: 152,
    duration: "21 Hours",
    difficulty: "Intermediate",
    price: 1299,
    originalPrice: 1599,
    gradient: "from-rose-800 via-red-900 to-slate-950",
    image: "/images/courses/security-plus.webp",
    short: "Launch your cybersecurity career with our ultimate CompTIA Security+ Certification Training. Get certified with hands-on labs.",
  },
  {
    id: "27186",
    slug: "az-900",
    title: "AZ-900 Certification Training – Microsoft Azure Fundamentals",
    bannerTitle: "AZ-900 Certification Training – Microsoft Azure Fundamentals",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 18920,
    lessons: 79,
    duration: "24 Hours",
    difficulty: "Beginner",
    price: 299,
    originalPrice: 399,
    gradient: "from-sky-700 via-blue-800 to-slate-950",
    image: "/images/courses/az-900.webp",
    short: "Master cloud fundamentals with our ultimate AZ-900 certification training for Microsoft Azure Fundamentals.",
  },
  {
    id: "26857",
    slug: "aws-ccp",
    title: "AWS Cloud Practitioner Certification Training",
    bannerTitle: "AWS Certified Cloud Practitioner Certification Training",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 21540,
    lessons: 137,
    duration: "24 Hours",
    difficulty: "Beginner",
    price: 349,
    originalPrice: 499,
    gradient: "from-amber-600 via-orange-700 to-slate-950",
    image: "/images/courses/aws-ccp.webp",
    short: "Complete AWS Certified Cloud Practitioner certification training for beginners and cloud career starters.",
  },
  {
    id: "26769",
    slug: "az-104",
    title: "AZ-104 Certification Training – Microsoft Azure Administrator",
    bannerTitle: "AZ-104 Certification Training – Microsoft Azure Administrator",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "Totally Learn",
    rating: 4.9,
    students: 9430,
    lessons: 74,
    duration: "24 Hours",
    difficulty: "Intermediate",
    price: 399,
    originalPrice: 499,
    gradient: "from-blue-700 via-indigo-800 to-slate-950",
    image: "/images/courses/az-104.webp",
    short: "Master Azure administration with our ultimate AZ-104 certification training for Microsoft Azure Administrator.",
  },
  {
    id: "26604",
    slug: "cism",
    title: "CISM Certification Course – Certified Information Security Manager",
    bannerTitle: "CISM Certification Course – Certified Information Security Manager",
    category: "Cyber Security",
    categorySlug: "cyber-security",
    instructor: "Totally Learn",
    rating: 4.9,
    students: 6780,
    lessons: 139,
    duration: "20 Hours",
    difficulty: "Advanced",
    price: 649,
    originalPrice: 899,
    gradient: "from-stone-800 via-amber-900 to-slate-950",
    image: "/images/courses/cism.webp",
    short: "Master information security management with our ultimate CISM certification course and advance into leadership roles.",
  },
  {
    id: "26295",
    slug: "pmp",
    title: "Best PMI PMP Certification Course | 35 PDUs Online",
    bannerTitle: "Best PMI PMP Certification Course | 35 PDUs Online",
    category: "Agile Management",
    categorySlug: "agile-management",
    instructor: "Totally Learn",
    rating: 4.9,
    students: 24580,
    lessons: 129,
    duration: "35 Hours",
    difficulty: "Intermediate",
    price: 399,
    originalPrice: 599,
    gradient: "from-emerald-800 via-teal-900 to-slate-950",
    image: "/images/courses/pmp.webp",
    short: "Master project management with our ultimate PMI PMP certification course — 35 PDUs online.",
  },
  {
    id: "26291",
    slug: "cisa",
    title: "CISA Certification Course – 100% Online | Guaranteed",
    bannerTitle: "CISA Certification Course – 100% Online | Guaranteed",
    category: "Cyber Security",
    categorySlug: "cyber-security",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 5320,
    lessons: 130,
    duration: "24 Hours",
    difficulty: "Advanced",
    price: 499,
    originalPrice: 799,
    gradient: "from-slate-800 via-stone-900 to-slate-950",
    image: "/images/courses/cisa.webp",
    short: "Master IT auditing with our ultimate CISA certification course. Get certified 100% online.",
  },
  {
    id: "26072",
    slug: "pl-300",
    title: "Microsoft Power BI Data Analyst PL-300 Certification",
    bannerTitle: "Microsoft Power BI Data Analyst PL-300 Certification",
    category: "Business Analysis",
    categorySlug: "business-analysis",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 8110,
    lessons: 168,
    duration: "8 Hours",
    difficulty: "Intermediate",
    price: 299,
    gradient: "from-amber-700 via-yellow-800 to-stone-900",
    image: "/images/courses/pl-300.webp",
    short: "Master Power BI with our PL-300 certification training. Get certified as a Microsoft Data Analyst.",
  },
  {
    id: "25670",
    slug: "csm",
    title: "Top Certified ScrumMaster Training & 100% Certification",
    bannerTitle: "Certified Scrum Master® (CSM) Certification",
    category: "Agile Management",
    categorySlug: "agile-management",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 11240,
    lessons: 54,
    duration: "24 Hours",
    difficulty: "Beginner",
    price: 650,
    originalPrice: 799,
    gradient: "from-rose-700 via-red-800 to-slate-950",
    image: "/images/courses/csm.webp",
    short: "Our Certified ScrumMaster Training provides the essential framework for leading high-performing Agile teams.",
  },
  {
    id: "25461",
    slug: "data-science",
    title: "Data Science Certification Course",
    bannerTitle: "Data Science Certification Course",
    category: "Business Analysis",
    categorySlug: "business-analysis",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 9640,
    lessons: 174,
    duration: "48 Hours",
    difficulty: "Intermediate",
    price: 699,
    originalPrice: 899,
    gradient: "from-teal-800 via-emerald-900 to-slate-950",
    image: "/images/courses/data-science.webp",
    short: "Launch your career with our comprehensive Data Science certification course covering analytics end-to-end.",
  },
  {
    id: "25460",
    slug: "tableau",
    title: "Tableau Certified Data Analyst Certification Training",
    bannerTitle: "Tableau Certified Data Analyst Training",
    category: "Business Analysis",
    categorySlug: "business-analysis",
    instructor: "Totally Learn",
    rating: 4.7,
    students: 7210,
    lessons: 143,
    duration: "24 Hours",
    difficulty: "Intermediate",
    price: 349,
    originalPrice: 499,
    gradient: "from-emerald-700 via-teal-800 to-slate-950",
    image: "/images/courses/tableau.webp",
    short: "Pass the Tableau Certified Data Analyst exam with confidence and build stunning interactive dashboards.",
  },
  {
    id: "25059",
    slug: "ai-102",
    title: "Microsoft Certified: Azure AI Engineer Associate (AI-102) Certification Training",
    bannerTitle: "Microsoft Certified: Azure AI Engineer Associate (AI-102)",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 6840,
    lessons: 144,
    duration: "21 Hours",
    difficulty: "Intermediate",
    price: 499,
    originalPrice: 699,
    gradient: "from-cyan-800 via-sky-900 to-slate-950",
    image: "/images/courses/ai-102.webp",
    short: "Pass the AI-102 Azure AI Engineer Associate exam with confidence and design intelligent cloud solutions.",
  },
  {
    id: "24925",
    slug: "az-400",
    title: "Microsoft Certified: DevOps Engineer Expert (AZ-400)",
    bannerTitle: "Microsoft Azure DevOps Engineer Expert (AZ-400)",
    category: "DevOps",
    categorySlug: "devops",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 5920,
    lessons: 75,
    duration: "32 Hours",
    difficulty: "Advanced",
    price: 599,
    originalPrice: 799,
    gradient: "from-violet-800 via-purple-900 to-slate-950",
    image: "/images/courses/az-400.webp",
    short: "Pass the AZ-400 DevOps Engineer Expert exam with confidence and lead modern delivery pipelines.",
  },
  {
    id: "24452",
    slug: "az-305",
    title: "Microsoft Certified: Azure Solutions Architect Expert (AZ-305) Training",
    bannerTitle: "Azure Solutions Architect Expert (AZ-305)",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "Totally Learn",
    rating: 4.9,
    students: 8120,
    lessons: 74,
    duration: "24 Hours",
    difficulty: "Advanced",
    price: 399,
    originalPrice: 499,
    gradient: "from-indigo-800 via-blue-900 to-slate-950",
    image: "/images/courses/az-305.webp",
    short: "Position yourself as a senior cloud architect and lead digital transformation with AZ-305 training.",
  },
  {
    id: "24175",
    slug: "aws-sa",
    title: "AWS Solutions Architect – Associate Training",
    bannerTitle: "AWS Solution Architect Associate (SAA-C03)",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "Totally Learn",
    rating: 4.9,
    students: 18320,
    lessons: 136,
    duration: "32 Hours",
    difficulty: "Intermediate",
    price: 449,
    originalPrice: 599,
    gradient: "from-orange-600 via-amber-700 to-slate-950",
    image: "/images/courses/aws-sa.webp",
    short: "Pass the AWS Solutions Architect – Associate exam with confidence and design resilient cloud architectures.",
  },
  {
    id: "23828",
    slug: "pmi-rmp",
    title: "PMI-RMP Certification Training",
    bannerTitle: "PMI RMP Training",
    category: "Project Management",
    categorySlug: "project-management",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 4560,
    lessons: 133,
    duration: "40 Hours",
    difficulty: "Intermediate",
    price: 599,
    originalPrice: 799,
    gradient: "from-blue-800 via-sky-900 to-slate-950",
    image: "/images/courses/pmi-rmp.webp",
    short: "Pass the PMI-RMP® exam with confidence. Act as a risk management professional on complex projects.",
  },
  {
    id: "23583",
    slug: "ccna",
    title: "CCNA Certification Training",
    bannerTitle: "CISCO CCNA (200-301)",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 10240,
    lessons: 111,
    duration: "52 Hours",
    difficulty: "Intermediate",
    price: 599,
    originalPrice: 799,
    gradient: "from-sky-800 via-blue-900 to-slate-950",
    image: "/images/courses/ccna.webp",
    short: "Build a solid foundation for advanced specializations in security, automation, and networking with CCNA.",
  },
  {
    id: "23452",
    slug: "pmi-acp",
    title: "Top PMI ACP Certification Training",
    bannerTitle: "PMI ACP Training",
    category: "Agile Management",
    categorySlug: "agile-management",
    instructor: "Totally Learn",
    rating: 4.8,
    students: 6780,
    lessons: 118,
    duration: "28 Hours",
    difficulty: "Intermediate",
    price: 399,
    originalPrice: 599,
    gradient: "from-orange-700 via-amber-800 to-slate-950",
    image: "/images/courses/pmi-acp.webp",
    short: "Our PMI ACP Certification training provides comprehensive Agile skills for modern project delivery.",
  },
];

/** Homepage Popular Courses order (exact USD prices from catalog). */
export const popularCourseSlugs = [
  "comptia-security-plus", // Only $1,599.00 → $1,299.00
  "az-900", // Only $399.00 → $299.00
  "aws-ccp", // Only $499.00 → $349.00
  "az-104", // Only $499.00 → $399.00
  "cism", // Only $899.00 → $649.00
  "pmp", // Only $599.00 → $399.00
  "cisa", // Only $799.00 → $499.00
  "pl-300", // Only $299.00
] as const;

export function getPopularCourses() {
  const bySlug = new Map(courses.map((c) => [c.slug, c]));
  return popularCourseSlugs.map((slug) => bySlug.get(slug)).filter(Boolean) as Course[];
}

export type Category = {
  slug: string;
  name: string;
  icon: string;
  count: number;
  gradient: string;
  image: string;
  children?: { name: string; slug: string }[];
};

export const categories: Category[] = [
  {
    slug: "project-management",
    name: "Project Management",
    icon: "Briefcase",
    count: 5,
    gradient: "from-amber-500 to-yellow-600",
    image: "/images/business.webp",
    children: [
      { name: "PMP", slug: "pmp" },
      { name: "PMI ACP", slug: "pmi-acp" },
      { name: "PMI RMP", slug: "pmi-rmp" },
    ],
  },
  {
    slug: "it-service-management",
    name: "IT Service Management",
    icon: "Settings2",
    count: 7,
    gradient: "from-stone-500 to-yellow-600",
    image: "/images/tech.webp",
  },
  {
    slug: "devops",
    name: "DevOps",
    icon: "Infinity",
    count: 3,
    gradient: "from-emerald-500 to-teal-600",
    image: "/images/devops.webp",
  },
  {
    slug: "it-networking",
    name: "IT Networking",
    icon: "Network",
    count: 1,
    gradient: "from-stone-500 to-amber-600",
    image: "/images/network.webp",
  },
  {
    slug: "agile-management",
    name: "Agile Management",
    icon: "Zap",
    count: 3,
    gradient: "from-yellow-500 to-amber-600",
    image: "/images/kanban.webp",
    children: [
      { name: "CSM", slug: "csm" },
      { name: "PMI ACP", slug: "pmi-acp" },
      { name: "PMP", slug: "pmp" },
    ],
  },
  {
    slug: "cloud-computing",
    name: "Cloud Computing",
    icon: "Cloud",
    count: 9,
    gradient: "from-yellow-500 to-amber-600",
    image: "/images/cloud.webp",
    children: [
      { name: "AZ-900", slug: "az-900" },
      { name: "AZ-104", slug: "az-104" },
      { name: "AWS CCP", slug: "aws-ccp" },
      { name: "AWS Solutions Architect", slug: "aws-sa" },
      { name: "AI-102", slug: "ai-102" },
      { name: "AZ-305", slug: "az-305" },
      { name: "CCNA", slug: "ccna" },
    ],
  },
  {
    slug: "business-analysis",
    name: "Business Analysis",
    icon: "BarChart3",
    count: 4,
    gradient: "from-amber-500 to-orange-600",
    image: "/images/charts.webp",
    children: [
      { name: "Power BI", slug: "pl-300" },
      { name: "Tableau", slug: "tableau" },
      { name: "Data Science", slug: "data-science" },
    ],
  },
  {
    slug: "cyber-security",
    name: "Cyber Security",
    icon: "ShieldCheck",
    count: 4,
    gradient: "from-rose-500 to-red-600",
    image: "/images/security.webp",
    children: [
      { name: "Security+", slug: "comptia-security-plus" },
      { name: "CISA", slug: "cisa" },
      { name: "CISM", slug: "cism" },
    ],
  },
  {
    slug: "quality-management",
    name: "Quality Management",
    icon: "BadgeCheck",
    count: 1,
    gradient: "from-amber-400 to-yellow-500",
    image: "/images/office.webp",
  },
];

export const partners = [
  "Microsoft",
  "AWS",
  "Google Cloud",
  "Cisco",
  "PMI",
  "CompTIA",
  "ISACA",
  "(ISC)²",
  "Oracle",
  "Adobe",
  "Salesforce",
  "IBM",
];

export const trustedBrands = ["ADP", "Uber Eats", "Amazon", "ARE", "NCR", "Accenture", "Deloitte", "TCS"];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  gradient: string;
  image: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "free-microsoft-certification",
    title: "Absolutely Free Microsoft Certification: 5 Legitimate Ways to Earn Yours",
    excerpt:
      "Explore five verified pathways to earn a Microsoft certification without spending a rupee — from learning paths to student vouchers.",
    category: "Certifications",
    author: "Aditi Sharma",
    date: "Jul 12, 2026",
    readTime: "8 min",
    gradient: "from-amber-700 to-yellow-900",
    image: "/images/blog-laptop.webp",
  },
  {
    slug: "2025-roadmap-pmp-cissp",
    title: "The 2026 Roadmap: Choosing Between PMP, CISSP or a Cloud Certification",
    excerpt:
      "Which credential fits your next 24 months? A clear framework to pick between project management, security, and cloud paths.",
    category: "Career",
    author: "Ravi Menon",
    date: "Jul 05, 2026",
    readTime: "12 min",
    gradient: "from-slate-800 to-stone-950",
    image: "/images/blog-career.webp",
  },
  {
    slug: "triple-threat-it-leader",
    title: "The Triple Threat IT Leader: Bundling PM, Cybersecurity and Cloud for 2026",
    excerpt:
      "The most in-demand IT leaders combine three disciplines. Here's how to sequence certifications for maximum leverage.",
    category: "Leadership",
    author: "Priya N.",
    date: "Jun 28, 2026",
    readTime: "10 min",
    gradient: "from-emerald-800 to-slate-900",
    image: "/images/about.webp",
  },
  {
    slug: "aws-vs-azure-2026",
    title: "AWS vs Azure in 2026: Which Cloud Path Should You Certify First?",
    excerpt:
      "Salary data, exam difficulty, and hiring trends to help you choose between AWS and Microsoft Azure certifications.",
    category: "Cloud",
    author: "Jordan Lee",
    date: "Jun 18, 2026",
    readTime: "9 min",
    gradient: "from-sky-800 to-slate-900",
    image: "/images/cloud.webp",
  },
  {
    slug: "study-plan-security-plus",
    title: "A 6-Week Study Plan to Pass CompTIA Security+",
    excerpt:
      "A week-by-week blueprint covering domains, labs, and practice exams so you can walk into Security+ confident.",
    category: "Cyber Security",
    author: "Sara Khan",
    date: "Jun 10, 2026",
    readTime: "11 min",
    gradient: "from-rose-800 to-slate-950",
    image: "/images/security.webp",
  },
  {
    slug: "power-bi-career-switch",
    title: "How Analysts Use PL-300 to Switch into Data Careers",
    excerpt:
      "Real stories from professionals who used Power BI certification as a bridge into analytics and BI roles.",
    category: "Analytics",
    author: "Meera Iyer",
    date: "May 30, 2026",
    readTime: "7 min",
    gradient: "from-amber-800 to-stone-900",
    image: "/images/analytics.webp",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  stars: number;
  initials: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Aarav Patel",
    role: "Cloud Engineer",
    company: "Accenture",
    stars: 5,
    initials: "AP",
    avatar: "/images/avatar-1.webp",
    quote:
      "Thanks to the PMP training from TotallyLearns, I not only cracked the exam but built a repeatable playbook for my team.",
  },
  {
    name: "Sara Khan",
    role: "Security Analyst",
    company: "Deloitte",
    stars: 5,
    initials: "SK",
    avatar: "/images/avatar-2.webp",
    quote:
      "The AWS course helped me pass the exam and land a role in three weeks. The material is dense but incredibly well-paced.",
  },
  {
    name: "James Rodriguez",
    role: "Program Manager",
    company: "IBM",
    stars: 5,
    initials: "JR",
    avatar: "/images/avatar-3.webp",
    quote:
      "I've taken certification prep everywhere. TotallyLearns is genuinely the only one that felt like a premium product.",
  },
  {
    name: "Meera Iyer",
    role: "Data Analyst",
    company: "TCS",
    stars: 5,
    initials: "MI",
    avatar: "/images/avatar-4.webp",
    quote: "The Power BI track was the clearest I've ever seen. I recommend it to every analyst on my team.",
  },
  {
    name: "Daniel Weiss",
    role: "DevOps Lead",
    company: "Zalando",
    stars: 5,
    initials: "DW",
    avatar: "/images/avatar-5.webp",
    quote: "Their CISM course finally made governance click for me. Structured, modern, and refreshingly no-fluff.",
  },
  {
    name: "Ngozi Okafor",
    role: "IT Director",
    company: "MTN",
    stars: 5,
    initials: "NO",
    avatar: "/images/avatar-6.webp",
    quote: "Rolled TotallyLearns out to 40 engineers. Completion rates jumped 3x compared to our previous vendor.",
  },
];

export const stats = [
  { label: "Total Customers Served", value: 12500, suffix: "+" },
  { label: "Countries of Operation", value: 25, suffix: "" },
  { label: "Courses Offered", value: 50, suffix: "+" },
  { label: "Online Training Hours", value: 100000, suffix: "+" },
  { label: "Successful Certifications", value: 9000, suffix: "+" },
  { label: "Years in Operation", value: 15, suffix: "+" },
];

export const faqs = [
  {
    q: "How are TotallyLearns courses different from free online tutorials?",
    a: "Our programs are exam-focused, updated quarterly, and paired with instructor-led sessions, practice exams, and outcome guarantees.",
  },
  {
    q: "Do I get an official certification after completing a course?",
    a: "Courses prepare you for the official exam. Once you pass the exam, you receive the credential directly from the certifying body (PMI, Microsoft, AWS, etc.).",
  },
  {
    q: "Are the courses self-paced or instructor-led?",
    a: "Both. Every course includes on-demand video, live boot camps, and mentor support.",
  },
  {
    q: "Do you offer corporate training?",
    a: "Yes. We work with enterprises across 25+ countries with dedicated program managers and SSO onboarding.",
  },
  {
    q: "What is your refund policy?",
    a: "7-day no-questions-asked refund on all self-paced courses, plus a pass guarantee on flagship certifications.",
  },
];
