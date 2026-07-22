import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/layout/site-layout";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs, images } from "@/lib/mock-data";
import { siteContact } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildPageHead, webPageJsonLd } from "@/lib/seo";

const TITLE = "Contact Totally Learns — Sales, Support & Corporate Training";
const DESCRIPTION =
  "Talk to the Totally Learns team about individual certification training, corporate programs and enterprise onboarding. We respond within 4 business hours.";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    buildPageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/contact",
      keywords: "contact Totally Learns, certification training support, corporate training India",
    }),
});

function ContactPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={[
          webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: "/contact" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <section className="bg-hero-mesh py-16 sm:py-24">
        <div className="container-page">
          <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight max-w-3xl">Let's talk about your <span className="text-gradient-brand">next certification</span>.</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">Individual learners, corporate teams and partners — our team responds within 4 business hours.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl border border-border bg-card p-8 shadow-soft space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" placeholder="Ada" />
              <Field label="Last name" placeholder="Lovelace" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Work email" type="email" placeholder={siteContact.email} />
              <Field label="Phone" placeholder={siteContact.phone} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Interest</label>
              <select className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm">
                <option>Individual certification</option>
                <option>Corporate / team training</option>
                <option>Partner / affiliate</option>
                <option>General inquiry</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea rows={5} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" placeholder="Tell us about your goals…" />
            </div>
            <Button size="lg" className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold">Send message</Button>
          </form>

          <div className="space-y-4">
            {[
              { Icon: Mail, t: "Email", v: siteContact.email, href: siteContact.emailHref },
              { Icon: Phone, t: "Phone", v: siteContact.phone, href: siteContact.phoneHref },
              { Icon: MessageCircle, t: "WhatsApp / chat", v: siteContact.whatsapp, href: siteContact.whatsappHref },
              { Icon: MapPin, t: "Company address", v: siteContact.address, href: undefined },
            ].map((i) => (
              <div key={i.t} className="rounded-2xl border border-border bg-card p-6 shadow-soft flex items-center gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-gold to-[oklch(0.65_0.14_75)] text-gold-foreground"><i.Icon className="h-5 w-5" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{i.t}</div>
                  {i.href ? (
                    <a href={i.href} className="font-semibold hover:text-gold transition">{i.v}</a>
                  ) : (
                    <div className="font-semibold">{i.v}</div>
                  )}
                </div>
              </div>
            ))}
            <div className="rounded-2xl overflow-hidden border border-border shadow-soft aspect-[4/3] relative bg-muted">
              <img
                src={images.contact}
                alt="Modern office workspace"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container-page max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-[oklch(0.55_0.12_85)] text-center">Support</div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-center">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-10">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`i${i}`} className="rounded-xl border border-border bg-card px-5 mb-3 shadow-soft">
                <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
      <input {...rest} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/20" />
    </div>
  );
}
