import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as motion } from "../_libs/framer-motion.mjs";
import { B as Briefcase, E as Infinity$1, F as Clock, H as BadgeCheck, M as Earth, O as Headphones, P as Cloud, U as Award, W as ArrowRight, _ as Network, c as Sparkles, d as Settings2, f as Search, h as Play, i as Users, k as Gift, p as Rocket, t as Zap, u as ShieldCheck, z as ChartColumn } from "../_libs/lucide-react.mjs";
import { c as formatCurrency, f as trustedBrands, i as categories, l as images, n as SiteLayout, o as courses, r as blogPosts, t as Button } from "./site-layout-BLOnr2KM.mjs";
import { n as SectionHeading, t as CourseCard } from "./course-card-DnMyHpVr.mjs";
import { n as Testimonials, t as Statistics } from "./testimonials-CCBI6O7a.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BxqijgeE.js
var import_jsx_runtime = require_jsx_runtime();
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden bg-hero-mesh",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.12)_1px,transparent_1px)] bg-[size:44px_44px]" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page relative py-16 sm:py-24 lg:py-28 grid gap-12 lg:grid-cols-[1.15fr_1fr] items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
					initial: {
						opacity: 0,
						y: 10
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .5 },
					className: "inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-[oklch(0.55_0.12_85)]" }), "#1 Certification Partner · Trusted by 100,000+ Learners"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
					initial: {
						opacity: 0,
						y: 20
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .6,
						delay: .05
					},
					className: "mt-6 font-display font-black text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] tracking-tight text-foreground",
					children: [
						"Learn in-demand skills for",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "tomorrow's jobs"
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: {
						opacity: 0,
						y: 20
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .6,
						delay: .15
					},
					className: "mt-6 max-w-xl text-lg text-muted-foreground",
					children: "Enterprise-grade certification training in project management, cloud, cyber security, DevOps and analytics — engineered for professionals who don't have time to waste."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
					onSubmit: (e) => e.preventDefault(),
					initial: {
						opacity: 0,
						y: 20
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .6,
						delay: .25
					},
					className: "mt-8 flex flex-col sm:flex-row items-stretch gap-3 max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							placeholder: "Try 'PMP', 'AWS', 'Azure AZ-104'…",
							className: "w-full rounded-full border border-border bg-card pl-11 pr-4 py-3.5 text-sm shadow-soft outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						className: "rounded-full h-auto bg-gold text-gold-foreground hover:bg-gold/90 shadow-gold px-6 font-semibold",
						children: ["Search courses ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-4 w-4" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: { opacity: 0 },
					animate: { opacity: 1 },
					transition: {
						duration: .6,
						delay: .35
					},
					className: "mt-6 flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						variant: "outline",
						className: "rounded-full border-gold/50 text-foreground hover:bg-gold hover:text-gold-foreground font-semibold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/courses",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "mr-1.5 h-4 w-4" }), " Free Consultation"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						variant: "ghost",
						className: "rounded-full text-foreground hover:bg-gold/10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/courses",
							children: ["Explore Courses ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-4 w-4" })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: { opacity: 0 },
					animate: { opacity: 1 },
					transition: { delay: .5 },
					className: "mt-10 grid grid-cols-3 gap-4 max-w-lg",
					children: [
						{
							k: "12.5K+",
							v: "Learners"
						},
						{
							k: "25",
							v: "Countries"
						},
						{
							k: "9K+",
							v: "Certified"
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card rounded-2xl p-4 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-2xl font-bold text-foreground",
							children: s.k
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground uppercase tracking-widest",
							children: s.v
						})]
					}, s.v))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					scale: .94
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				transition: {
					duration: .7,
					delay: .1
				},
				className: "relative aspect-square max-w-xl w-full mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 overflow-hidden rounded-[2rem] border border-gold/20 shadow-gold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: images.hero,
							alt: "Professionals collaborating in a certification training session",
							className: "h-full w-full object-cover",
							loading: "eager"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						animate: { y: [
							0,
							-10,
							0
						] },
						transition: {
							duration: 5,
							repeat: Infinity,
							ease: "easeInOut"
						},
						className: "absolute -left-2 sm:left-2 top-14 rounded-2xl border border-border bg-card/95 backdrop-blur-sm p-3 shadow-soft flex items-center gap-3 w-[200px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-muted-foreground",
							children: "Just passed"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-semibold",
							children: "CISSP · 92%"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						animate: { y: [
							0,
							12,
							0
						] },
						transition: {
							duration: 6,
							repeat: Infinity,
							ease: "easeInOut"
						},
						className: "absolute -right-2 sm:right-2 bottom-16 rounded-2xl border border-border bg-card/95 backdrop-blur-sm p-3 shadow-soft flex items-center gap-3 w-[220px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-10 w-10 place-items-center rounded-xl bg-gold/15 text-[oklch(0.55_0.12_85)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-muted-foreground",
							children: "Live cohort"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-semibold",
							children: "PMP · 240 seats"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						animate: { y: [
							0,
							-8,
							0
						] },
						transition: {
							duration: 4.5,
							repeat: Infinity,
							ease: "easeInOut"
						},
						className: "absolute right-8 top-4 rounded-full border border-border bg-card/95 backdrop-blur-sm py-2 px-3 shadow-soft flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-[oklch(0.55_0.12_85)]",
							children: "★ 4.9"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: "/ 5 · 18k reviews"
						})]
					})
				]
			})]
		})]
	});
}
function TrustedCompanies() {
	const doubled = [...trustedBrands, ...trustedBrands];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-y border-border bg-card/50 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-page",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground",
				children: "More than 1,500 companies trust TotallyLearns"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 group relative overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-background to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-background to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex w-max animate-marquee group-hover:[animation-play-state:paused] gap-14 items-center",
					children: doubled.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display font-bold text-xl sm:text-2xl text-muted-foreground/60 grayscale hover:grayscale-0 hover:text-[oklch(0.55_0.12_85)] transition duration-500 whitespace-nowrap",
						children: b
					}, i))
				})
			]
		})]
	});
}
function PopularCourses() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Bestsellers",
				title: "Popular",
				accent: "Courses",
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					className: "text-[oklch(0.55_0.12_85)] hover:bg-gold/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/courses",
						children: ["See more ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-4 w-4" })]
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: courses.slice(0, 4).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, {
					course: c,
					index: i
				}, c.id))
			})]
		})
	});
}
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
function Categories() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-24 bg-gradient-to-b from-transparent via-muted/40 to-transparent",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Explore",
				title: "Outstanding",
				accent: "Categories"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: categories.map((c, i) => {
					const Icon = iconMap[c.icon] ?? Briefcase;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-60px"
						},
						transition: {
							duration: .4,
							delay: i * .05
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/courses",
							className: "group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow-soft",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: c.image,
											alt: "",
											className: "absolute inset-0 h-full w-full object-cover",
											loading: "lazy"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-br ${c.gradient} opacity-55 mix-blend-multiply` }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute inset-0 grid place-items-center text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6 drop-shadow" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display font-bold text-lg text-foreground truncate",
										children: c.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-muted-foreground",
										children: [c.count, " Courses · Instructor-led"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-muted-foreground shrink-0 transition group-hover:translate-x-1 group-hover:text-[oklch(0.55_0.12_85)]" })
							]
						})
					}, c.slug);
				})
			})]
		})
	});
}
function CloudCertifications() {
	const list = courses.filter((c) => c.categorySlug === "cloud-computing").slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Microsoft · AWS · GCP",
				title: "Cloud",
				accent: "Certifications",
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					className: "text-[oklch(0.55_0.12_85)] hover:bg-gold/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/courses",
						children: ["Explore ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-4 w-4" })]
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: list.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, {
					course: c,
					index: i
				}, c.id))
			})]
		})
	});
}
var benefits = [
	{
		icon: ShieldCheck,
		title: "Pass guarantee",
		desc: "Retake for free if you don't pass the first attempt."
	},
	{
		icon: Award,
		title: "Accredited content",
		desc: "Aligned with PMI, Microsoft, AWS, ISACA and (ISC)² blueprints."
	},
	{
		icon: Users,
		title: "Live mentor support",
		desc: "Small-batch cohorts with senior industry practitioners."
	},
	{
		icon: Rocket,
		title: "Outcome-focused",
		desc: "Every module maps to a real workplace deliverable."
	},
	{
		icon: Earth,
		title: "Global recognition",
		desc: "Certificates trusted by employers in 25+ countries."
	},
	{
		icon: Headphones,
		title: "24/7 support",
		desc: "Real humans on chat, email and phone — always."
	}
];
function Benefits() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Why TotallyLearns",
				title: "Certification benefits",
				accent: "built for professionals"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: benefits.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-60px"
					},
					transition: {
						duration: .4,
						delay: i * .05
					},
					className: "group rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-[oklch(0.65_0.14_75)] text-gold-foreground shadow-gold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 font-display text-lg font-bold",
							children: b.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: b.desc
						})
					]
				}, b.title))
			})]
		})
	});
}
var VOUCHER_PRICE = 107999;
var VOUCHER_ORIGINAL = 182999;
function VoucherBanner() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-page",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-muted/50 via-background to-muted/30 p-8 sm:p-12 grid gap-8 md:grid-cols-[1.5fr_1fr] items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-gold" }), " Limited Time"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight",
								children: ["Save BIG on Microsoft, CompTIA & AWS exams with ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient-gold",
									children: "TotallyLearns"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-muted-foreground max-w-lg",
								children: "Bundle your exam voucher with our prep course and save up to 40%. Includes practice exams, mentor support and a pass guarantee."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									className: "rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/courses",
										children: ["Explore Vouchers ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-4 w-4" })]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									variant: "outline",
									className: "rounded-full border-gold/40 text-foreground hover:bg-gold/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										children: "Talk to sales"
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-hidden rounded-3xl border border-gold/30 shadow-gold aspect-[4/3]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: images.voucher,
								alt: "Student studying for professional certification exams",
								className: "h-full w-full object-cover",
								loading: "lazy"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass-card bg-card rounded-3xl p-6 shadow-gold border border-gold/40",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-[oklch(0.65_0.15_60)] text-gold-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "h-6 w-6" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display font-bold",
										children: "Voucher + Course"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Ready-to-book bundle"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 flex items-baseline gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-4xl font-black text-foreground",
										children: formatCurrency(VOUCHER_PRICE)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground line-through",
										children: formatCurrency(VOUCHER_ORIGINAL)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 text-xs text-emerald-600 font-semibold",
									children: [
										"Save ",
										formatCurrency(VOUCHER_ORIGINAL - VOUCHER_PRICE),
										" · 41% off"
									]
								})
							]
						})]
					})
				]
			})
		})
	});
}
function LatestBlogs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Insights",
				title: "Latest",
				accent: "News",
				right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					className: "text-[oklch(0.55_0.12_85)] hover:bg-gold/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/blog",
						children: ["See more ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1 h-4 w-4" })]
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-3",
				children: blogPosts.slice(0, 3).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.article, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-60px"
					},
					transition: {
						duration: .4,
						delay: i * .06
					},
					className: "group overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/blog",
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative aspect-[16/10] overflow-hidden bg-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: p.image,
									alt: p.title,
									className: "absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105",
									loading: "lazy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute top-3 left-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-card/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground",
										children: p.category
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold text-foreground group-hover:text-[oklch(0.55_0.12_85)] transition line-clamp-2 leading-tight",
									children: p.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground line-clamp-2",
									children: p.excerpt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 flex items-center justify-between text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										p.author,
										" · ",
										p.date
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), p.readTime]
									})]
								})
							]
						})]
					})
				}, p.slug))
			})]
		})
	});
}
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustedCompanies, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopularCourses, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Categories, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudCertifications, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statistics, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Benefits, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoucherBanner, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LatestBlogs, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {})
	] });
}
//#endregion
export { HomePage as component };
