/** Site-wide contact + SEO base URL (canonical domain). */
export const siteContact = {
  /** Canonical production origin — always www, no trailing slash. */
  siteUrl: "https://www.totallylearns.com",
  siteName: "Totally Learns",
  brandName: "TotallyLearns",
  phone: "+91 9318436347",
  phoneHref: "tel:+919318436347",
  email: "totallylearns1307@gmail.com",
  emailHref: "mailto:totallylearns1307@gmail.com",
  address: "Sector 4, Noida, Uttar Pradesh 201301",
  addressLines: ["Sector 4", "Noida, Uttar Pradesh 201301"],
  paymentUrl: "https://paypal.me/consultant2001",
  whatsapp: "+91 9318436347",
  whatsappHref:
    "https://wa.me/919318436347?text=" +
    encodeURIComponent("Hi TotallyLearns! I want help with certification training."),
  /** Default social / OG image (1200×630 preferred; logo is fallback). */
  defaultOgImage: "/images/og-default.webp",
  logoPath: "/images/logo.webp",
  twitterHandle: "@totallylearns",
} as const;

export const DEFAULT_KEYWORDS =
  "Totally Learns, TotallyLearns, PMP training, AWS certification, Azure certification, PMI ACP, CompTIA Security+, CISM, CISA, online certification courses, cloud training India";
