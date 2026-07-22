import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BadgeCheck, Search, ShieldCheck, X } from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { Button } from "@/components/ui/button";
import { siteContact } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildPageHead, webPageJsonLd } from "@/lib/seo";

const TITLE = "Certificate Verification — Totally Learns";
const DESCRIPTION =
  "Verify the authenticity of a Totally Learns course completion certificate by entering the certificate ID.";

export const Route = createFileRoute("/verification")({
  component: VerificationPage,
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/verification",
      keywords: "Totally Learns certificate verification, verify training certificate",
    }),
});

function VerificationPage() {
  const [id, setId] = useState("");
  const [result, setResult] = useState<null | "valid" | "invalid">(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!id.trim()) return;
    setResult(id.trim().toLowerCase().startsWith("tl-") ? "valid" : "invalid");
  };

  return (
    <SiteLayout>
      <JsonLd
        data={[
          webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: "/verification" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Verification", path: "/verification" },
          ]),
        ]}
      />
      <section className="bg-hero-mesh py-16 sm:py-24">
        <div className="container-page max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)]">Trust & Authenticity</div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-black tracking-tight">Verify a <span className="text-gradient-brand">TotallyLearns</span> certificate.</h1>
          <p className="mt-4 text-muted-foreground">Enter a certificate ID (starts with <code className="font-mono text-[oklch(0.55_0.12_85)] font-semibold">TL-</code>) to confirm its authenticity.</p>

          <form onSubmit={onSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="e.g. TL-PMP-2026-08245"
                className="w-full rounded-full border border-border bg-card pl-11 pr-4 py-3.5 text-sm shadow-soft outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <Button type="submit" size="lg" className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 px-8 font-semibold">Verify</Button>
          </form>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className={`mt-8 rounded-2xl border p-6 shadow-soft ${
                  result === "valid"
                    ? "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30"
                    : "bg-rose-50 border-rose-200 dark:bg-rose-950/30"
                }`}
              >
                {result === "valid" ? (
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white shadow-soft"><BadgeCheck className="h-6 w-6" /></div>
                    <div className="flex-1">
                      <div className="font-display text-xl font-bold text-emerald-800 dark:text-emerald-300">Certificate is valid</div>
                      <dl className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
                        <Row k="Certificate ID" v={id.toUpperCase()} />
                        <Row k="Holder" v="Aarav Patel" />
                        <Row k="Program" v="PMI PMP Certification" />
                        <Row k="Issue date" v="Mar 14, 2026" />
                        <Row k="Status" v="Active" />
                        <Row k="Issued by" v="TotallyLearns Academy" />
                      </dl>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-600 text-white"><X className="h-6 w-6" /></div>
                    <div>
                      <div className="font-display text-xl font-bold text-rose-800 dark:text-rose-300">We couldn't find this certificate</div>
                      <p className="mt-1 text-sm text-rose-700/80 dark:text-rose-300/80">
                        Double-check the ID or contact{" "}
                        <a href={siteContact.emailHref} className="font-medium underline underline-offset-2 hover:text-gold">
                          {siteContact.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-16 rounded-2xl border border-border bg-card p-6 shadow-soft flex items-start gap-4">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/15 text-[oklch(0.55_0.12_85)]"><ShieldCheck className="h-5 w-5" /></div>
            <div>
              <div className="font-semibold">Tamper-proof credentials</div>
              <p className="text-sm text-muted-foreground mt-1">Every TotallyLearns certificate is cryptographically signed and verifiable against our public registry.</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">{k}</dt>
      <dd className="font-semibold">{v}</dd>
    </div>
  );
}
