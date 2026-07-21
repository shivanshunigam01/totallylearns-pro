import { Link } from "@tanstack/react-router";
import { Linkedin, Instagram, Facebook, Twitter, Youtube, MessageCircle, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/mock-data";
import { siteContact } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[oklch(0.16_0.02_80)] via-[oklch(0.12_0.015_80)] to-[oklch(0.1_0.01_80)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.12] bg-[radial-gradient(circle_at_20%_10%,#D4AF37,transparent_40%),radial-gradient(circle_at_80%_100%,#C5A059,transparent_40%)]" />

      {/* Newsletter */}
      <div className="container-page pt-16 pb-12">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border-white/10 bg-white/[0.03] grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
              <Mail className="h-3.5 w-3.5" /> Newsletter
            </span>
            <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Level up with weekly <span className="text-gradient-gold">certification insights</span>.
            </h3>
            <p className="mt-3 text-white/70">Career playbooks, discount codes, and new course drops. No fluff.</p>
          </div>
          <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input type="email" required placeholder="you@company.com" className="flex-1 rounded-full bg-white/10 border border-white/15 text-white placeholder:text-white/50 px-5 py-3 outline-none focus:border-gold" />
            <Button type="submit" className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 font-semibold">
              Subscribe <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>

      <div className="container-page pb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5 text-white/80">
        <div className="lg:col-span-2">
          <Logo size={110} />
          <p className="mt-4 max-w-sm text-sm text-white/60">
            Premium certification training for professionals. PMP, AWS, Azure, Cyber Security and more — trusted by teams in 25+ countries.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-white/70">
            <li>
              <a href={siteContact.phoneHref} className="inline-flex items-center gap-2 hover:text-gold transition">
                <Phone className="h-4 w-4 shrink-0" />
                {siteContact.phone}
              </a>
            </li>
            <li>
              <a href={siteContact.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold transition">
                <MessageCircle className="h-4 w-4 shrink-0" />
                WhatsApp {siteContact.whatsapp}
              </a>
            </li>
            <li>
              <a href={siteContact.emailHref} className="inline-flex items-center gap-2 hover:text-gold transition">
                <Mail className="h-4 w-4 shrink-0" />
                {siteContact.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{siteContact.address}</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            {[
              { Icon: Linkedin, href: "#", label: "LinkedIn" },
              { Icon: Instagram, href: "#", label: "Instagram" },
              { Icon: Facebook, href: "#", label: "Facebook" },
              { Icon: Twitter, href: "#", label: "Twitter" },
              { Icon: Youtube, href: "#", label: "YouTube" },
              { Icon: MessageCircle, href: siteContact.whatsappHref, label: "WhatsApp" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 hover:bg-gold hover:text-gold-foreground hover:border-gold transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Categories" items={categories.slice(0, 6).map(c => ({ label: c.name, to: "/courses" }))} />
        <FooterCol title="Approach" items={[
          { label: "Sales Support", to: "/contact" },
          { label: "No Hidden Fee", to: "/about" },
          { label: "Transparency", to: "/about" },
          { label: "24/7 Support", to: "/contact" },
        ]} />
        <FooterCol title="Company" items={[
          { label: "About Us", to: "/about" },
          { label: "Blog", to: "/blog" },
          { label: "Verification", to: "/verification" },
          { label: "Contact", to: "/contact" },
          { label: "Corporate Training", to: "/contact" },
          { label: "Refer & Earn", to: "/about" },
        ]} />
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} TotallyLearns. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/about" className="cursor-pointer hover:text-gold transition">Privacy Policy</Link>
            <Link to="/about" className="cursor-pointer hover:text-gold transition">Refund Policy</Link>
            <Link to="/about" className="cursor-pointer hover:text-gold transition">Terms & Conditions</Link>
          </div>
        </div>
      </div>
      <div className="bg-navy text-[10px] text-white/60 py-2 text-center px-4">
        PMP®, PMI®, PMI-ACP® and PMBOK® are registered marks of the Project Management Institute, Inc.
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
      <ul className="space-y-2 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <Link to={i.to} className="cursor-pointer text-white/60 hover:text-gold transition">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
