/** Curated Unsplash CDN images for courses, blogs, and marketing sections. */
export const images = {
  hero: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&h=1200&q=80",
  about: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&h=900&q=80",
  contact: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&h=750&q=80",
  voucher: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&h=700&q=80",
  learning: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&h=800&q=80",
  classroom: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&h=800&q=80",
} as const;

export type Course = {
  id: string;
  slug: string;
  title: string;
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

export const courses: Course[] = [
  {
    id: "1",
    slug: "comptia-security-plus",
    title: "CompTIA Security+ Certification Training",
    category: "Cyber Security",
    categorySlug: "cyber-security",
    instructor: "TotallyLearns",
    rating: 4.9,
    students: 12430,
    lessons: 152,
    duration: "48h",
    difficulty: "Intermediate",
    price: 54999,
    originalPrice: 69999,
    gradient: "from-rose-700 via-red-800 to-red-950",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Launch your cybersecurity career with our ultimate Security+ training.",
  },
  {
    id: "2",
    slug: "az-900",
    title: "AZ-900: Microsoft Azure Fundamentals",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "TotallyLearns",
    rating: 4.8,
    students: 18920,
    lessons: 79,
    duration: "22h",
    difficulty: "Beginner",
    price: 12999,
    originalPrice: 16999,
    gradient: "from-amber-600 via-yellow-700 to-slate-900",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Master cloud fundamentals with our ultimate AZ-900 certification prep.",
  },
  {
    id: "3",
    slug: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "TotallyLearns",
    rating: 4.8,
    students: 21540,
    lessons: 137,
    duration: "40h",
    difficulty: "Beginner",
    price: 14999,
    originalPrice: 19999,
    gradient: "from-yellow-600 via-amber-700 to-slate-950",
    image: "https://images.unsplash.com/photo-1544197150-b99a580b7e6c?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Complete AWS Certified Cloud Practitioner certification training.",
  },
  {
    id: "4",
    slug: "az-104",
    title: "AZ-104: Microsoft Azure Administrator",
    category: "Cloud Computing",
    categorySlug: "cloud-computing",
    instructor: "TotallyLearns",
    rating: 4.9,
    students: 9430,
    lessons: 74,
    duration: "36h",
    difficulty: "Intermediate",
    price: 18999,
    originalPrice: 24999,
    gradient: "from-stone-600 via-amber-800 to-slate-950",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Master Azure administration with our AZ-104 certification training.",
  },
  {
    id: "5",
    slug: "cism",
    title: "CISM Certification Course",
    category: "Cyber Security",
    categorySlug: "cyber-security",
    instructor: "TotallyLearns",
    rating: 4.9,
    students: 6780,
    lessons: 139,
    duration: "52h",
    difficulty: "Advanced",
    price: 29999,
    originalPrice: 39999,
    gradient: "from-stone-800 via-amber-900 to-slate-950",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Master information security management with our CISM prep course.",
  },
  {
    id: "6",
    slug: "pmp",
    title: "PMI PMP Certification Training",
    category: "Project Management",
    categorySlug: "project-management",
    instructor: "TotallyLearns",
    rating: 4.9,
    students: 24580,
    lessons: 129,
    duration: "44h",
    difficulty: "Intermediate",
    price: 24999,
    originalPrice: 34999,
    gradient: "from-emerald-800 via-teal-900 to-slate-950",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Master project management with our ultimate PMI PMP training.",
  },
  {
    id: "7",
    slug: "cisa",
    title: "CISA Certification Course — 100% Online",
    category: "Cyber Security",
    categorySlug: "cyber-security",
    instructor: "TotallyLearns",
    rating: 4.8,
    students: 5320,
    lessons: 130,
    duration: "48h",
    difficulty: "Advanced",
    price: 22999,
    originalPrice: 32999,
    gradient: "from-slate-800 via-stone-900 to-slate-950",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Master IT auditing with our ultimate CISA certification training.",
  },
  {
    id: "8",
    slug: "pl-300",
    title: "Microsoft Power BI Data Analyst (PL-300)",
    category: "Business Analysis",
    categorySlug: "business-analysis",
    instructor: "TotallyLearns",
    rating: 4.8,
    students: 8110,
    lessons: 168,
    duration: "56h",
    difficulty: "Intermediate",
    price: 12999,
    gradient: "from-amber-700 via-yellow-800 to-stone-900",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&h=560&q=80",
    short: "Master Power BI with our PL-300 certification training.",
  },
];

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
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=400&q=80",
    children: [
      { name: "PMP", slug: "pmp" },
      { name: "PMI ACP", slug: "pmi-acp" },
    ],
  },
  {
    slug: "cloud-computing",
    name: "Cloud Computing",
    icon: "Cloud",
    count: 9,
    gradient: "from-yellow-500 to-amber-600",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&h=400&q=80",
    children: [
      { name: "AZ-900", slug: "az-900" },
      { name: "AZ-104", slug: "az-104" },
      { name: "AWS CCP", slug: "aws-ccp" },
      { name: "AWS Solutions Architect", slug: "aws-sa" },
    ],
  },
  {
    slug: "cyber-security",
    name: "Cyber Security",
    icon: "ShieldCheck",
    count: 4,
    gradient: "from-rose-500 to-red-600",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&h=400&q=80",
    children: [
      { name: "CEH", slug: "ceh" },
      { name: "CISA", slug: "cisa" },
      { name: "CISM", slug: "cism" },
      { name: "Security+", slug: "security-plus" },
    ],
  },
  {
    slug: "business-analysis",
    name: "Business Analysis",
    icon: "BarChart3",
    count: 4,
    gradient: "from-amber-500 to-orange-600",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=400&q=80",
    children: [
      { name: "Power BI", slug: "power-bi" },
      { name: "Tableau", slug: "tableau" },
    ],
  },
  {
    slug: "devops",
    name: "DevOps",
    icon: "Infinity",
    count: 3,
    gradient: "from-emerald-500 to-teal-600",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    slug: "it-networking",
    name: "IT Networking",
    icon: "Network",
    count: 1,
    gradient: "from-stone-500 to-amber-600",
    image: "https://images.unsplash.com/photo-1544197150-b99a580b7e6c?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    slug: "it-service-management",
    name: "IT Service Management",
    icon: "Settings2",
    count: 7,
    gradient: "from-stone-500 to-yellow-600",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    slug: "quality-management",
    name: "Quality Management",
    icon: "BadgeCheck",
    count: 1,
    gradient: "from-amber-400 to-yellow-500",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&h=400&q=80",
  },
  {
    slug: "agile-management",
    name: "Agile Management",
    icon: "Zap",
    count: 3,
    gradient: "from-yellow-500 to-amber-600",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&h=400&q=80",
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
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&h=700&q=80",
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
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&h=700&q=80",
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
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=700&q=80",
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
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&h=700&q=80",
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
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&h=700&q=80",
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
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=700&q=80",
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
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    quote:
      "Thanks to the PMP training from TotallyLearns, I not only cracked the exam but built a repeatable playbook for my team.",
  },
  {
    name: "Sara Khan",
    role: "Security Analyst",
    company: "Deloitte",
    stars: 5,
    initials: "SK",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    quote:
      "The AWS course helped me pass the exam and land a role in three weeks. The material is dense but incredibly well-paced.",
  },
  {
    name: "James Rodriguez",
    role: "Program Manager",
    company: "IBM",
    stars: 5,
    initials: "JR",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80",
    quote:
      "I've taken certification prep everywhere. TotallyLearns is genuinely the only one that felt like a premium product.",
  },
  {
    name: "Meera Iyer",
    role: "Data Analyst",
    company: "TCS",
    stars: 5,
    initials: "MI",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80",
    quote: "The Power BI track was the clearest I've ever seen. I recommend it to every analyst on my team.",
  },
  {
    name: "Daniel Weiss",
    role: "DevOps Lead",
    company: "Zalando",
    stars: 5,
    initials: "DW",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Their CISM course finally made governance click for me. Structured, modern, and refreshingly no-fluff.",
  },
  {
    name: "Ngozi Okafor",
    role: "IT Director",
    company: "MTN",
    stars: 5,
    initials: "NO",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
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
