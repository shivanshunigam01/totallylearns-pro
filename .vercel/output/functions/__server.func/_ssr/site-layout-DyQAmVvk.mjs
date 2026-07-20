import { o as __toESM } from "../_runtime.mjs";
import { d as Slot, h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as motion, r as AnimatePresence } from "../_libs/framer-motion.mjs";
import { A as Facebook, B as Briefcase, C as Linkedin, E as Infinity$1, H as BadgeCheck, L as ChevronDown, N as CreditCard, P as Cloud, T as Instagram, W as ArrowRight, _ as Network, a as Twitter, b as MapPin, c as Sparkles, d as Settings2, f as Search, g as Phone, n as Youtube, r as X, t as Zap, u as ShieldCheck, v as MessageCircle, x as Mail, y as Menu, z as ChartColumn } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-layout-DyQAmVvk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var totallylearns_logo_default = "/assets/totallylearns-logo-DfndGk3H.png";
function Logo({ className = "", size = 64 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: `inline-flex shrink-0 items-center ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: totallylearns_logo_default,
			alt: "TotallyLearns — Growth Matters",
			width: size,
			height: size,
			style: {
				height: size,
				width: "auto"
			},
			className: "object-contain drop-shadow-[0_4px_12px_rgba(212,175,55,0.35)]",
			loading: "eager"
		})
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var usdFormatter = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0
});
/** Format a number as US Dollars ($) with en-US grouping. */
function formatCurrency(amount) {
	return usdFormatter.format(amount);
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
function AnnouncementBar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden bg-navy text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-30 bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.4),transparent)] bg-[length:200%_100%] animate-[shimmer_6s_linear_infinite]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page relative flex items-center justify-center gap-2 py-2 text-center text-xs sm:text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-gold shrink-0" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "truncate",
					children: [
						"Special welcome gift. Get ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-gold",
							children: "30% off"
						}),
						" your first purchase with code",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tracking-wide",
							children: "\"TOTALLYLEARNS\""
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/courses",
					className: "hidden sm:inline underline decoration-gold underline-offset-2 font-medium hover:text-gold shrink-0",
					children: "Find out more"
				})
			]
		})]
	});
}
/** Curated Unsplash CDN images for courses, blogs, and marketing sections. */
var images = {
	hero: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&h=1200&q=80",
	about: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&h=900&q=80",
	contact: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&h=750&q=80",
	voucher: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&h=700&q=80",
	learning: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&h=800&q=80",
	classroom: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&h=800&q=80"
};
var courses = [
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
		price: 649,
		originalPrice: 849,
		gradient: "from-rose-700 via-red-800 to-red-950",
		image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Launch your cybersecurity career with our ultimate Security+ training."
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
		price: 149,
		originalPrice: 199,
		gradient: "from-amber-600 via-yellow-700 to-slate-900",
		image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Master cloud fundamentals with our ultimate AZ-900 certification prep."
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
		price: 179,
		originalPrice: 249,
		gradient: "from-yellow-600 via-amber-700 to-slate-950",
		image: "https://images.unsplash.com/photo-1544197150-b99a580b7e6c?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Complete AWS Certified Cloud Practitioner certification training."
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
		price: 229,
		originalPrice: 299,
		gradient: "from-stone-600 via-amber-800 to-slate-950",
		image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Master Azure administration with our AZ-104 certification training."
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
		price: 369,
		originalPrice: 499,
		gradient: "from-stone-800 via-amber-900 to-slate-950",
		image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Master information security management with our CISM prep course."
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
		price: 299,
		originalPrice: 399,
		gradient: "from-emerald-800 via-teal-900 to-slate-950",
		image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Master project management with our ultimate PMI PMP training."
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
		price: 279,
		originalPrice: 379,
		gradient: "from-slate-800 via-stone-900 to-slate-950",
		image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Master IT auditing with our ultimate CISA certification training."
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
		price: 149,
		gradient: "from-amber-700 via-yellow-800 to-stone-900",
		image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&h=560&q=80",
		short: "Master Power BI with our PL-300 certification training."
	}
];
var categories = [
	{
		slug: "project-management",
		name: "Project Management",
		icon: "Briefcase",
		count: 5,
		gradient: "from-amber-500 to-yellow-600",
		image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=400&q=80",
		children: [{
			name: "PMP",
			slug: "pmp"
		}, {
			name: "PMI ACP",
			slug: "pmi-acp"
		}]
	},
	{
		slug: "cloud-computing",
		name: "Cloud Computing",
		icon: "Cloud",
		count: 9,
		gradient: "from-yellow-500 to-amber-600",
		image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&h=400&q=80",
		children: [
			{
				name: "AZ-900",
				slug: "az-900"
			},
			{
				name: "AZ-104",
				slug: "az-104"
			},
			{
				name: "AWS CCP",
				slug: "aws-ccp"
			},
			{
				name: "AWS Solutions Architect",
				slug: "aws-sa"
			}
		]
	},
	{
		slug: "cyber-security",
		name: "Cyber Security",
		icon: "ShieldCheck",
		count: 4,
		gradient: "from-rose-500 to-red-600",
		image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&h=400&q=80",
		children: [
			{
				name: "CEH",
				slug: "ceh"
			},
			{
				name: "CISA",
				slug: "cisa"
			},
			{
				name: "CISM",
				slug: "cism"
			},
			{
				name: "Security+",
				slug: "security-plus"
			}
		]
	},
	{
		slug: "business-analysis",
		name: "Business Analysis",
		icon: "BarChart3",
		count: 4,
		gradient: "from-amber-500 to-orange-600",
		image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=400&q=80",
		children: [{
			name: "Power BI",
			slug: "power-bi"
		}, {
			name: "Tableau",
			slug: "tableau"
		}]
	},
	{
		slug: "devops",
		name: "DevOps",
		icon: "Infinity",
		count: 3,
		gradient: "from-emerald-500 to-teal-600",
		image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=600&h=400&q=80"
	},
	{
		slug: "it-networking",
		name: "IT Networking",
		icon: "Network",
		count: 1,
		gradient: "from-stone-500 to-amber-600",
		image: "https://images.unsplash.com/photo-1544197150-b99a580b7e6c?auto=format&fit=crop&w=600&h=400&q=80"
	},
	{
		slug: "it-service-management",
		name: "IT Service Management",
		icon: "Settings2",
		count: 7,
		gradient: "from-stone-500 to-yellow-600",
		image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&h=400&q=80"
	},
	{
		slug: "quality-management",
		name: "Quality Management",
		icon: "BadgeCheck",
		count: 1,
		gradient: "from-amber-400 to-yellow-500",
		image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&h=400&q=80"
	},
	{
		slug: "agile-management",
		name: "Agile Management",
		icon: "Zap",
		count: 3,
		gradient: "from-yellow-500 to-amber-600",
		image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&h=400&q=80"
	}
];
var trustedBrands = [
	"ADP",
	"Uber Eats",
	"Amazon",
	"ARE",
	"NCR",
	"Accenture",
	"Deloitte",
	"TCS"
];
var blogPosts = [
	{
		slug: "free-microsoft-certification",
		title: "Absolutely Free Microsoft Certification: 5 Legitimate Ways to Earn Yours",
		excerpt: "Explore five verified pathways to earn a Microsoft certification without spending a rupee — from learning paths to student vouchers.",
		category: "Certifications",
		author: "Aditi Sharma",
		date: "Jul 12, 2026",
		readTime: "8 min",
		gradient: "from-amber-700 to-yellow-900",
		image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&h=700&q=80"
	},
	{
		slug: "2025-roadmap-pmp-cissp",
		title: "The 2026 Roadmap: Choosing Between PMP, CISSP or a Cloud Certification",
		excerpt: "Which credential fits your next 24 months? A clear framework to pick between project management, security, and cloud paths.",
		category: "Career",
		author: "Ravi Menon",
		date: "Jul 05, 2026",
		readTime: "12 min",
		gradient: "from-slate-800 to-stone-950",
		image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&h=700&q=80"
	},
	{
		slug: "triple-threat-it-leader",
		title: "The Triple Threat IT Leader: Bundling PM, Cybersecurity and Cloud for 2026",
		excerpt: "The most in-demand IT leaders combine three disciplines. Here's how to sequence certifications for maximum leverage.",
		category: "Leadership",
		author: "Priya N.",
		date: "Jun 28, 2026",
		readTime: "10 min",
		gradient: "from-emerald-800 to-slate-900",
		image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=700&q=80"
	},
	{
		slug: "aws-vs-azure-2026",
		title: "AWS vs Azure in 2026: Which Cloud Path Should You Certify First?",
		excerpt: "Salary data, exam difficulty, and hiring trends to help you choose between AWS and Microsoft Azure certifications.",
		category: "Cloud",
		author: "Jordan Lee",
		date: "Jun 18, 2026",
		readTime: "9 min",
		gradient: "from-sky-800 to-slate-900",
		image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&h=700&q=80"
	},
	{
		slug: "study-plan-security-plus",
		title: "A 6-Week Study Plan to Pass CompTIA Security+",
		excerpt: "A week-by-week blueprint covering domains, labs, and practice exams so you can walk into Security+ confident.",
		category: "Cyber Security",
		author: "Sara Khan",
		date: "Jun 10, 2026",
		readTime: "11 min",
		gradient: "from-rose-800 to-slate-950",
		image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&h=700&q=80"
	},
	{
		slug: "power-bi-career-switch",
		title: "How Analysts Use PL-300 to Switch into Data Careers",
		excerpt: "Real stories from professionals who used Power BI certification as a bridge into analytics and BI roles.",
		category: "Analytics",
		author: "Meera Iyer",
		date: "May 30, 2026",
		readTime: "7 min",
		gradient: "from-amber-800 to-stone-900",
		image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=700&q=80"
	}
];
var testimonials = [
	{
		name: "Aarav Patel",
		role: "Cloud Engineer",
		company: "Accenture",
		stars: 5,
		initials: "AP",
		avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
		quote: "Thanks to the PMP training from TotallyLearns, I not only cracked the exam but built a repeatable playbook for my team."
	},
	{
		name: "Sara Khan",
		role: "Security Analyst",
		company: "Deloitte",
		stars: 5,
		initials: "SK",
		avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
		quote: "The AWS course helped me pass the exam and land a role in three weeks. The material is dense but incredibly well-paced."
	},
	{
		name: "James Rodriguez",
		role: "Program Manager",
		company: "IBM",
		stars: 5,
		initials: "JR",
		avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80",
		quote: "I've taken certification prep everywhere. TotallyLearns is genuinely the only one that felt like a premium product."
	},
	{
		name: "Meera Iyer",
		role: "Data Analyst",
		company: "TCS",
		stars: 5,
		initials: "MI",
		avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80",
		quote: "The Power BI track was the clearest I've ever seen. I recommend it to every analyst on my team."
	},
	{
		name: "Daniel Weiss",
		role: "DevOps Lead",
		company: "Zalando",
		stars: 5,
		initials: "DW",
		avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
		quote: "Their CISM course finally made governance click for me. Structured, modern, and refreshingly no-fluff."
	},
	{
		name: "Ngozi Okafor",
		role: "IT Director",
		company: "MTN",
		stars: 5,
		initials: "NO",
		avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
		quote: "Rolled TotallyLearns out to 40 engineers. Completion rates jumped 3x compared to our previous vendor."
	}
];
var stats = [
	{
		label: "Total Customers Served",
		value: 12500,
		suffix: "+"
	},
	{
		label: "Countries of Operation",
		value: 25,
		suffix: ""
	},
	{
		label: "Courses Offered",
		value: 50,
		suffix: "+"
	},
	{
		label: "Online Training Hours",
		value: 1e5,
		suffix: "+"
	},
	{
		label: "Successful Certifications",
		value: 9e3,
		suffix: "+"
	},
	{
		label: "Years in Operation",
		value: 15,
		suffix: "+"
	}
];
var faqs = [
	{
		q: "How are TotallyLearns courses different from free online tutorials?",
		a: "Our programs are exam-focused, updated quarterly, and paired with instructor-led sessions, practice exams, and outcome guarantees."
	},
	{
		q: "Do I get an official certification after completing a course?",
		a: "Courses prepare you for the official exam. Once you pass the exam, you receive the credential directly from the certifying body (PMI, Microsoft, AWS, etc.)."
	},
	{
		q: "Are the courses self-paced or instructor-led?",
		a: "Both. Every course includes on-demand video, live boot camps, and mentor support."
	},
	{
		q: "Do you offer corporate training?",
		a: "Yes. We work with enterprises across 25+ countries with dedicated program managers and SSO onboarding."
	},
	{
		q: "What is your refund policy?",
		a: "7-day no-questions-asked refund on all self-paced courses, plus a pass guarantee on flagship certifications."
	}
];
var siteContact = {
	phone: "+91 9315218872",
	phoneHref: "tel:+919315218872",
	email: "consultantriya2017@gmail.com",
	emailHref: "mailto:consultantriya2017@gmail.com",
	address: "Sector 4, Noida, Uttar Pradesh 201301",
	addressLines: ["Sector 4", "Noida, Uttar Pradesh 201301"],
	paymentUrl: "https://paypal.me/consultant2001"
};
var iconMap = {
	Briefcase,
	Cloud,
	ShieldCheck,
	BarChart3: ChartColumn,
	Infinity: Infinity$1,
	Network,
	Settings2,
	BadgeCheck,
	Zap
};
var navLinks = [
	{
		label: "Home",
		to: "/"
	},
	{
		label: "Courses",
		to: "/courses"
	},
	{
		label: "About",
		to: "/about"
	},
	{
		label: "Blog",
		to: "/blog"
	},
	{
		label: "Verification",
		to: "/verification"
	},
	{
		label: "Contact",
		to: "/contact"
	}
];
function Header() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [megaOpen, setMegaOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 w-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnnouncementBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `transition-all duration-300 ${scrolled ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_-8px_rgba(212,175,55,0.18)]" : "bg-background/60 backdrop-blur-md border-b border-transparent"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-page flex h-20 items-center gap-3 lg:gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 64 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative hidden lg:block",
							onMouseEnter: () => setMegaOpen(true),
							onMouseLeave: () => setMegaOpen(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-4 py-2 text-sm font-medium hover:border-gold/50 hover:text-foreground transition",
								children: ["Categories ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: megaOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 10
								},
								animate: {
									opacity: 1,
									y: 0
								},
								exit: {
									opacity: 0,
									y: 10
								},
								transition: { duration: .18 },
								className: "absolute left-0 top-full pt-3 w-[720px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "glass-card rounded-2xl p-5 shadow-glow grid grid-cols-3 gap-2",
									children: categories.map((c) => {
										const Icon = iconMap[c.icon] ?? Briefcase;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/courses",
											className: "group flex items-start gap-3 rounded-xl p-3 hover:bg-gold/10 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative h-9 w-9 shrink-0 overflow-hidden rounded-lg shadow-soft",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: c.image,
														alt: "",
														className: "absolute inset-0 h-full w-full object-cover",
														loading: "lazy"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-br ${c.gradient} opacity-50 mix-blend-multiply` }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute inset-0 grid place-items-center text-white",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 drop-shadow" })
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-sm font-semibold text-foreground group-hover:text-[oklch(0.55_0.12_85)] transition truncate",
													children: c.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-muted-foreground",
													children: [c.count, " courses"]
												})]
											})]
										}, c.slug);
									})
								})
							}) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden md:flex flex-1 max-w-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "search",
										placeholder: "Search courses, certifications…",
										className: "w-full rounded-full border border-border bg-card/60 pl-10 pr-14 py-2 text-sm outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20 transition"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
										className: "pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:inline-flex h-5 items-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] text-muted-foreground",
										children: "⌘K"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden xl:flex items-center gap-1",
							children: navLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: l.to,
								activeProps: { className: "text-[oklch(0.55_0.12_85)]" },
								inactiveProps: { className: "text-foreground/75" },
								className: "rounded-full px-3 py-2 text-sm font-medium hover:text-[oklch(0.55_0.12_85)] transition",
								children: l.label
							}, l.to))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									className: "hidden sm:inline-flex rounded-full border-gold/40 text-foreground hover:bg-gold hover:text-gold-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: siteContact.paymentUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "mr-1.5 h-4 w-4" }), " Pay"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									className: "rounded-full bg-gradient-to-r from-gold to-[oklch(0.68_0.14_75)] text-gold-foreground hover:opacity-95 shadow-gold font-semibold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/courses",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-1.5 h-4 w-4" }), " Enroll now"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									"aria-label": "Open menu",
									onClick: () => setMobileOpen(true),
									className: "xl:hidden grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: () => setMobileOpen(false),
				className: "fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm xl:hidden"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.aside, {
				initial: { x: "100%" },
				animate: { x: 0 },
				exit: { x: "100%" },
				transition: {
					type: "spring",
					damping: 26,
					stiffness: 220
				},
				className: "fixed right-0 top-0 z-[70] h-dvh w-[86%] max-w-sm bg-background border-l border-border p-6 overflow-y-auto xl:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 52 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": "Close menu",
							onClick: () => setMobileOpen(false),
							className: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "w-full rounded-full border border-border bg-card/60 pl-10 pr-4 py-2.5 text-sm",
							placeholder: "Search…"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-6 flex flex-col gap-1",
						children: navLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: l.to,
							onClick: () => setMobileOpen(false),
							className: "rounded-xl px-3 py-3 text-base font-medium hover:bg-muted transition",
							children: l.label
						}, l.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] uppercase tracking-widest text-muted-foreground mb-2",
							children: "Categories"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-1.5",
							children: categories.slice(0, 6).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/courses",
								onClick: () => setMobileOpen(false),
								className: "rounded-lg px-3 py-2 text-sm hover:bg-muted",
								children: [
									c.name,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: [
											"(",
											c.count,
											")"
										]
									})
								]
							}, c.slug))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							className: "rounded-full border-gold/40 text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: siteContact.paymentUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								children: "Pay"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/courses",
								children: "Enroll"
							})
						})]
					})
				]
			})] }) })
		]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "relative mt-24 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-to-br from-[oklch(0.16_0.02_80)] via-[oklch(0.12_0.015_80)] to-[oklch(0.1_0.01_80)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 opacity-[0.12] bg-[radial-gradient(circle_at_20%_10%,#D4AF37,transparent_40%),radial-gradient(circle_at_80%_100%,#C5A059,transparent_40%)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-page pt-16 pb-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-card rounded-3xl p-8 sm:p-12 border-white/10 bg-white/[0.03] grid gap-8 md:grid-cols-2 md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-gold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3.5 w-3.5" }), " Newsletter"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mt-4 font-display text-3xl sm:text-4xl font-bold text-white leading-tight",
							children: [
								"Level up with weekly ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient-gold",
									children: "certification insights"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-white/70",
							children: "Career playbooks, discount codes, and new course drops. No fluff."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "flex flex-col sm:flex-row gap-3",
						onSubmit: (e) => e.preventDefault(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "email",
							required: true,
							placeholder: "you@company.com",
							className: "flex-1 rounded-full bg-white/10 border border-white/15 text-white placeholder:text-white/50 px-5 py-3 outline-none focus:border-gold"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							className: "rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold",
							children: ["Subscribe ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-4 w-4" })]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page pb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5 text-white/80",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 72 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-sm text-sm text-white/60",
								children: "Premium certification training for professionals. PMP, AWS, Azure, Cyber Security and more — trusted by teams in 25+ countries."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-5 space-y-2 text-sm text-white/70",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: siteContact.phoneHref,
										className: "inline-flex items-center gap-2 hover:text-gold transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 shrink-0" }), siteContact.phone]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: siteContact.emailHref,
										className: "inline-flex items-center gap-2 hover:text-gold transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 shrink-0" }), siteContact.email]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "inline-flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: siteContact.address })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 flex gap-2",
								children: [
									Linkedin,
									Instagram,
									Facebook,
									Twitter,
									Youtube,
									MessageCircle
								].map((I, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#",
									"aria-label": "social",
									className: "grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 hover:bg-gold hover:text-gold-foreground hover:border-gold transition",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "h-4 w-4" })
								}, i))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterCol, {
						title: "Categories",
						items: categories.slice(0, 6).map((c) => ({
							label: c.name,
							to: "/courses"
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterCol, {
						title: "Approach",
						items: [
							{
								label: "Sales Support",
								to: "/contact"
							},
							{
								label: "No Hidden Fee",
								to: "/about"
							},
							{
								label: "Transparency",
								to: "/about"
							},
							{
								label: "24/7 Support",
								to: "/contact"
							}
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterCol, {
						title: "Company",
						items: [
							{
								label: "About Us",
								to: "/about"
							},
							{
								label: "Blog",
								to: "/blog"
							},
							{
								label: "Verification",
								to: "/verification"
							},
							{
								label: "Contact",
								to: "/contact"
							},
							{
								label: "Corporate Training",
								to: "/contact"
							},
							{
								label: "Refer & Earn",
								to: "/about"
							}
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-white/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" TotallyLearns. All Rights Reserved."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-x-5 gap-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								className: "cursor-pointer hover:text-gold transition",
								children: "Privacy Policy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								className: "cursor-pointer hover:text-gold transition",
								children: "Refund Policy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								className: "cursor-pointer hover:text-gold transition",
								children: "Terms & Conditions"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-navy text-[10px] text-white/60 py-2 text-center px-4",
				children: "PMP®, PMI®, PMI-ACP® and PMBOK® are registered marks of the Project Management Institute, Inc."
			})
		]
	});
}
function FooterCol({ title, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
		className: "font-display font-semibold text-white mb-4",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2 text-sm",
		children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: i.to,
			className: "cursor-pointer text-white/60 hover:text-gold transition",
			children: i.label
		}) }, i.label))
	})] });
}
function SiteLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { cn as a, formatCurrency as c, stats as d, testimonials as f, categories as i, images as l, SiteLayout as n, courses as o, trustedBrands as p, blogPosts as r, faqs as s, Button as t, siteContact as u };
