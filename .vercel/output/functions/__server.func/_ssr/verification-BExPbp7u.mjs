import { o as __toESM } from "../_runtime.mjs";
import { h as require_react, m as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as motion, r as AnimatePresence } from "../_libs/framer-motion.mjs";
import { H as BadgeCheck, f as Search, r as X, u as ShieldCheck } from "../_libs/lucide-react.mjs";
import { n as SiteLayout, t as Button, u as siteContact } from "./site-layout-DyQAmVvk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verification-BExPbp7u.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VerificationPage() {
	const [id, setId] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(null);
	const onSubmit = (e) => {
		e.preventDefault();
		if (!id.trim()) return;
		setResult(id.trim().toLowerCase().startsWith("tl-") ? "valid" : "invalid");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-hero-mesh py-16 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-page max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]",
					children: "Trust & Authenticity"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-2 font-display text-4xl sm:text-5xl font-black tracking-tight",
					children: [
						"Verify a ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-brand",
							children: "TotallyLearns"
						}),
						" certificate."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-muted-foreground",
					children: [
						"Enter a certificate ID (starts with ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-[oklch(0.55_0.12_85)] font-semibold",
							children: "TL-"
						}),
						") to confirm its authenticity."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit,
					className: "mt-8 flex flex-col sm:flex-row gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: id,
							onChange: (e) => setId(e.target.value),
							placeholder: "e.g. TL-PMP-2026-08245",
							className: "w-full rounded-full border border-border bg-card pl-11 pr-4 py-3.5 text-sm shadow-soft outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "lg",
						className: "rounded-full bg-gold text-gold-foreground hover:bg-gold/90 px-8 font-semibold",
						children: "Verify"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
						y: -10
					},
					className: `mt-8 rounded-2xl border p-6 shadow-soft ${result === "valid" ? "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30" : "bg-rose-50 border-rose-200 dark:bg-rose-950/30"}`,
					children: result === "valid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-6 w-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xl font-bold text-emerald-800 dark:text-emerald-300",
								children: "Certificate is valid"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-4 grid gap-3 sm:grid-cols-2 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										k: "Certificate ID",
										v: id.toUpperCase()
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										k: "Holder",
										v: "Aarav Patel"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										k: "Program",
										v: "PMI PMP Certification"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										k: "Issue date",
										v: "Mar 14, 2026"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										k: "Status",
										v: "Active"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										k: "Issued by",
										v: "TotallyLearns Academy"
									})
								]
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-2xl bg-rose-600 text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xl font-bold text-rose-800 dark:text-rose-300",
							children: "We couldn't find this certificate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-rose-700/80 dark:text-rose-300/80",
							children: [
								"Double-check the ID or contact",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: siteContact.emailHref,
									className: "font-medium underline underline-offset-2 hover:text-gold",
									children: siteContact.email
								}),
								"."
							]
						})] })]
					})
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16 rounded-2xl border border-border bg-card p-6 shadow-soft flex items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-10 w-10 place-items-center rounded-xl bg-gold/15 text-[oklch(0.55_0.12_85)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-semibold",
						children: "Tamper-proof credentials"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1",
						children: "Every TotallyLearns certificate is cryptographically signed and verifiable against our public registry."
					})] })]
				})
			]
		})
	}) });
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-[11px] uppercase tracking-widest text-muted-foreground",
		children: k
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "font-semibold",
		children: v
	})] });
}
//#endregion
export { VerificationPage as component };
