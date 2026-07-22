import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/site-layout";
import { Hero } from "@/components/sections/hero";
import { TrustedCompanies } from "@/components/sections/trusted-companies";
import { PopularCourses } from "@/components/sections/popular-courses";
import { Categories } from "@/components/sections/categories";
import { CloudCertifications } from "@/components/sections/cloud-certifications";
import { Statistics } from "@/components/sections/statistics";
import { Benefits } from "@/components/sections/benefits";
import { VoucherBanner } from "@/components/sections/voucher-banner";
import { LatestBlogs } from "@/components/sections/latest-blogs";
import { Testimonials } from "@/components/sections/testimonials";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildPageHead, webPageJsonLd } from "@/lib/seo";

const TITLE = "Totally Learns (TotallyLearns) — PMP, AWS & Azure Certification Training";
const DESCRIPTION =
  "Totally Learns offers premium PMP, AWS, Azure, CompTIA and cybersecurity certification training. Expert-led courses trusted by professionals in 25+ countries.";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => buildPageHead({ title: TITLE, description: DESCRIPTION, path: "/" }),
});

function HomePage() {
  return (
    <SiteLayout>
      <JsonLd
        data={[
          webPageJsonLd({ title: TITLE, description: DESCRIPTION, path: "/" }),
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
        ]}
      />
      <Hero />
      <TrustedCompanies />
      <PopularCourses />
      <Categories />
      <CloudCertifications />
      <Statistics />
      <Benefits />
      <VoucherBanner />
      <LatestBlogs />
      <Testimonials />
    </SiteLayout>
  );
}
