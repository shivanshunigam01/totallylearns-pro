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
      <span className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-black shadow-[0_12px_30px_-8px_rgba(37,211,102,0.65)] ring-2 ring-[#25D366]/50 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/70">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/25" />
        <img
          src="/images/whatsapp-float.svg"
          alt=""
          width={34}
          height={34}
          className="relative h-[34px] w-[34px]"
          draggable={false}
        />
      </span>
    </a>
  );
}
