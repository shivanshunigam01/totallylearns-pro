import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as motion } from "../_libs/framer-motion.mjs";
import { D as Heart, F as Clock, V as BookOpen, h as Play, i as Users, s as Star } from "../_libs/lucide-react.mjs";
import { c as formatCurrency, t as Button } from "./site-layout-BLOnr2KM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/course-card-DnMyHpVr.js
var import_jsx_runtime = require_jsx_runtime();
function CourseCard({ course, index = 0 }) {
	const discount = course.originalPrice ? Math.round((course.originalPrice - course.price) / course.originalPrice * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			y: 24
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
			duration: .45,
			delay: index * .06
		},
		className: "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative aspect-[16/10] bg-gradient-to-br ${course.gradient} overflow-hidden`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: course.image,
					alt: course.title,
					className: "absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105",
					loading: "lazy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-3 left-3 z-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-foreground shadow-md",
						children: course.category
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": "Save",
					className: "absolute top-3 right-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-card/90 backdrop-blur hover:bg-card transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-4 w-4 text-foreground" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-x-4 bottom-4 z-10 text-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-xl font-bold leading-tight drop-shadow-md line-clamp-2",
						children: course.title
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-5 flex flex-col flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: course.instructor
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-foreground/80 line-clamp-2",
					children: course.short
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-gold text-gold" }),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									className: "text-foreground",
									children: course.rating
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3.5 w-3.5" }),
								" ",
								course.students.toLocaleString()
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }),
								" ",
								course.lessons,
								" lessons"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
								" ",
								course.duration
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] uppercase tracking-widest text-muted-foreground",
						children: course.difficulty
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline gap-2 mt-1",
						children: [
							course.originalPrice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground line-through",
								children: formatCurrency(course.originalPrice)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl font-display font-bold text-[oklch(0.55_0.12_85)]",
								children: formatCurrency(course.price)
							}),
							discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-bold text-emerald-600",
								children: [
									"-",
									discount,
									"%"
								]
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						className: "rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/courses",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "mr-1 h-3.5 w-3.5" }), " Enroll"]
						})
					})]
				})
			]
		})]
	});
}
function SectionHeading({ eyebrow, title, accent, right }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end justify-between gap-4 mb-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]",
			children: eyebrow
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: "mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground",
			children: [
				title,
				" ",
				accent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-gradient-brand",
					children: accent
				})
			]
		})] }), right]
	});
}
//#endregion
export { SectionHeading as n, CourseCard as t };
