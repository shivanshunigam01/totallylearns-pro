import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as Clock, f as Search } from "../_libs/lucide-react.mjs";
import { n as SiteLayout, r as blogPosts } from "./site-layout-BLOnr2KM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog-BKvXLkfb.js
var import_jsx_runtime = require_jsx_runtime();
function BlogPage() {
	const [featured, ...rest] = blogPosts;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-hero-mesh py-16 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]",
					children: "The Journal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-2 font-display text-4xl sm:text-6xl font-black tracking-tight max-w-3xl",
					children: [
						"Insights for people who take ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "certification seriously"
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 relative max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						placeholder: "Search articles…",
						className: "w-full rounded-full border border-border bg-card pl-11 pr-4 py-3 text-sm shadow-soft"
					})]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page grid gap-8 lg:grid-cols-[1.6fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/blog",
				className: "group rounded-3xl overflow-hidden border border-border bg-card shadow-soft hover:shadow-glow transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "aspect-[16/9] relative overflow-hidden bg-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: featured.image,
							alt: featured.title,
							className: "absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105",
							loading: "eager"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-4 left-4 rounded-full bg-card/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground",
							children: featured.category
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-bold group-hover:text-[oklch(0.55_0.12_85)] transition",
							children: featured.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: featured.excerpt
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 text-xs text-muted-foreground",
							children: [
								featured.author,
								" · ",
								featured.date,
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), featured.readTime]
								})
							]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: rest.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/blog",
					className: "group flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-glow transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.image,
							alt: "",
							className: "absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105",
							loading: "lazy"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-[oklch(0.55_0.12_85)]",
								children: p.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 font-display font-bold group-hover:text-[oklch(0.55_0.12_85)] transition line-clamp-2 leading-snug",
								children: p.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 text-xs text-muted-foreground",
								children: [
									p.date,
									" · ",
									p.readTime
								]
							})
						]
					})]
				}, p.slug))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-page mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: blogPosts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/blog",
				className: "group overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-3 left-3 rounded-full bg-card/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground",
							children: p.category
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display font-bold line-clamp-2 group-hover:text-[oklch(0.55_0.12_85)] transition",
						children: p.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground line-clamp-2",
						children: p.excerpt
					})]
				})]
			}, `grid-${p.slug}`))
		})]
	})] });
}
//#endregion
export { BlogPage as component };
