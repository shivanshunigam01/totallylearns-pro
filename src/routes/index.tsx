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

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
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
