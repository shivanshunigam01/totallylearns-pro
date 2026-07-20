import { MessageCircle } from "lucide-react";
import { siteContact } from "@/lib/site-config";

export function WhatsAppChat() {
  return (
    <a
      href={siteContact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-[80] flex items-center gap-3"
    >
      <span className="pointer-events-none hidden sm:inline-flex translate-x-2 opacity-0 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-semibold text-foreground shadow-soft transition duration-200 group-hover:translate-x-0 group-hover:opacity-100">
        Chat on WhatsApp
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/60">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35" />
        <MessageCircle className="relative h-7 w-7 fill-current" />
      </span>
    </a>
  );
}
