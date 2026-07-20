import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as motion } from "../_libs/framer-motion.mjs";
import { D as Heart, j as Eye, o as Target, p as Rocket } from "../_libs/lucide-react.mjs";
import { l as images, n as SiteLayout } from "./site-layout-DyQAmVvk.mjs";
import { n as Testimonials, t as Statistics } from "./testimonials-Bde6WF0q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-BtHK0Vz6.js
var import_jsx_runtime = require_jsx_runtime();
var timeline = [
	{
		y: "2010",
		t: "TotallyLearns founded",
		d: "Started with a single PMP boot-camp in three cities."
	},
	{
		y: "2014",
		t: "Cloud certifications launched",
		d: "AWS and Azure tracks added as demand exploded."
	},
	{
		y: "2018",
		t: "Enterprise programs",
		d: "Rolled out corporate training across Fortune 500 teams."
	},
	{
		y: "2022",
		t: "Global expansion",
		d: "Live cohorts in 25+ countries across 6 continents."
	},
	{
		y: "2026",
		t: "AI-driven personalization",
		d: "Adaptive learning paths and outcome guarantees."
	}
];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative overflow-hidden bg-hero-mesh py-20 sm:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page relative grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
					initial: {
						opacity: 0,
						y: 20
					},
					animate: {
						opacity: 1,
						y: 0
					},
					className: "font-display text-4xl sm:text-6xl font-black leading-[1.05] max-w-3xl",
					children: [
						"We help professionals become ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "certified experts"
						}),
						" — faster."
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-2xl text-lg text-muted-foreground",
					children: "TotallyLearns is a premium certification training platform trusted by teams in 25+ countries. We combine world-class instructors, exam-focused content and outcome guarantees."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						scale: .96
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						duration: .6,
						delay: .1
					},
					className: "relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-gold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: images.about,
						alt: "Team collaborating in a modern learning workspace",
						className: "h-full w-full object-cover",
						loading: "eager"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" })]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-page grid gap-6 md:grid-cols-3",
				children: [
					{
						Icon: Target,
						title: "Mission",
						body: "Democratize access to premium, outcome-focused certification training worldwide."
					},
					{
						Icon: Eye,
						title: "Vision",
						body: "A world where every ambitious professional can prove their skills with a credential that opens doors."
					},
					{
						Icon: Heart,
						title: "Values",
						body: "Learner outcomes over vanity metrics. Transparency, quality, and craft in everything."
					}
				].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: { delay: i * .08 },
					className: "rounded-2xl border border-border bg-card p-8 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-[oklch(0.65_0.14_75)] text-gold-foreground shadow-gold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(v.Icon, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-5 font-display text-2xl font-bold",
							children: v.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: v.body
						})
					]
				}, v.title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Statistics, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-page",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]",
						children: "Journey"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-2 font-display text-4xl font-bold",
						children: [
							"15 years, one obsession: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-brand",
								children: "learner outcomes"
							}),
							"."
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-10",
						children: timeline.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative grid md:grid-cols-2 gap-6 md:gap-12 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:[direction:ltr]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "ml-10 md:ml-0 rounded-2xl border border-border bg-card p-6 shadow-soft",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-bold text-gold uppercase tracking-wider",
												children: e.y
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-1 font-display text-xl font-bold",
												children: e.t
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-muted-foreground",
												children: e.d
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute left-4 md:left-1/2 md:-translate-x-1/2 -translate-y-1/2 top-6 md:top-1/2 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-gold to-[oklch(0.65_0.15_60)] text-gold-foreground shadow-gold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:block" })
							]
						}, e.y))
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {})
	] });
}
//#endregion
export { AboutPage as component };
