import { courses, type Course } from "@/lib/mock-data";
import { DEFAULT_KEYWORDS, siteContact } from "@/lib/site-config";

export type PageSeoInput = {
  title: string;
  description: string;
  /** Path starting with `/`, e.g. `/about` or `/courses/pmp`. */
  path: string;
  keywords?: string;
  image?: string;
  type?: "website" | "article" | "product";
  noIndex?: boolean;
  author?: string;
};

/** Absolute URL for a site path or absolute URL passthrough. */
export function absoluteUrl(pathOrUrl = "/") {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = siteContact.siteUrl.replace(/\/$/, "");
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${path === "/" ? "" : path}` || base;
}

export function ogImageUrl(image?: string) {
  const candidate = image || siteContact.defaultOgImage || siteContact.logoPath;
  return absoluteUrl(candidate);
}

/**
 * TanStack Router `head()` payload — equivalent to Next.js Metadata API
 * (title, description, robots, OG, Twitter, canonical).
 */
export function buildPageHead(input: PageSeoInput) {
  const url = absoluteUrl(input.path);
  const image = ogImageUrl(input.image);
  const robots = input.noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const author = input.author ?? "Totally Learns";
  const keywords = input.keywords ?? DEFAULT_KEYWORDS;
  const type = input.type ?? "website";

  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      { name: "keywords", content: keywords },
      { name: "author", content: author },
      { name: "robots", content: robots },
      { name: "googlebot", content: input.noIndex ? "noindex, nofollow" : "index, follow" },
      { name: "theme-color", content: "#D4AF37" },
      { property: "og:title", content: input.title },
      { property: "og:description", content: input.description },
      { property: "og:type", content: type },
      { property: "og:site_name", content: siteContact.siteName },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: input.title },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: siteContact.twitterHandle },
      { name: "twitter:title", content: input.title },
      { name: "twitter:description", content: input.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function organizationJsonLd() {
  const logo = absoluteUrl(siteContact.logoPath);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    name: siteContact.brandName,
    alternateName: ["Totally Learns", "Totallylearns", "Totally Learns Academy"],
    url: siteContact.siteUrl,
    logo,
    image: ogImageUrl(),
    email: siteContact.email,
    telephone: siteContact.phone,
    description:
      "Premium certification training for PMP, AWS, Azure, CompTIA, CISM and more — trusted worldwide.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector 4",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201301",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteContact.phone,
      contactType: "customer support",
      email: siteContact.email,
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [siteContact.whatsappHref.split("?")[0]],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteContact.siteName,
    alternateName: [siteContact.brandName, "Totallylearns"],
    url: siteContact.siteUrl,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: siteContact.brandName,
      logo: absoluteUrl(siteContact.logoPath),
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteContact.siteUrl}/courses?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function webPageJsonLd(input: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    isPartOf: {
      "@type": "WebSite",
      name: siteContact.siteName,
      url: siteContact.siteUrl,
    },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function courseJsonLd(course: Course) {
  const url = absoluteUrl(`/courses/${course.slug}`);
  const image = absoluteUrl(course.image);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.short,
    url,
    image,
    provider: {
      "@type": "Organization",
      name: siteContact.brandName,
      sameAs: siteContact.siteUrl,
    },
    offers: {
      "@type": "Offer",
      category: "Paid",
      price: course.price,
      priceCurrency: "USD",
      url,
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: course.duration,
    },
    educationalLevel: course.difficulty,
    inLanguage: "en",
    ...(course.rating > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: course.rating,
        bestRating: 5,
        ratingCount: Math.max(50, Math.round(course.students / 50)),
      },
    }),
  };
}

/** All indexable public paths for sitemap generation. */
export function getSitemapEntries() {
  const staticPages: { path: string; priority: string; changefreq: string }[] = [
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/courses", priority: "0.9", changefreq: "daily" },
    { path: "/about", priority: "0.8", changefreq: "monthly" },
    { path: "/blog", priority: "0.8", changefreq: "weekly" },
    { path: "/contact", priority: "0.7", changefreq: "monthly" },
    { path: "/verification", priority: "0.6", changefreq: "monthly" },
  ];

  const coursePages = courses.map((c) => ({
    path: `/courses/${c.slug}`,
    priority: "0.8",
    changefreq: "weekly",
  }));

  return [...staticPages, ...coursePages];
}
