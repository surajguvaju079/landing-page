import type { Metadata } from "next";
import ContactUs from "@/common/components/layout/contact-us";
import Footer from "@/common/components/layout/Footer";
import HeroSection from "@/common/components/layout/hero-section";
import Navbar from "@/common/components/layout/navbar";
import OurProjects from "@/common/components/layout/our-projects";
import Specialization from "@/common/components/layout/specialization";
import TeamMembers from "@/common/components/layout/team-members";
import WhoWeAre from "@/common/components/layout/who-we-are";
import { env } from "@/config/env";

export const metadata: Metadata = {
  title:
    "Standard Interior Pvt. Ltd — Trusted Interior Design Company in Nepal",
  description:
    "Standard Interior Pvt. Ltd offers expert interior and exterior design services in Nepal — including false ceiling, flooring, furniture, lighting, Vaastu consultation, and site supervision.",
  alternates: {
    canonical: env.siteUrl,
  },
  openGraph: {
    title:
      "Standard Interior Pvt. Ltd — Trusted Interior Design Company in Nepal",
    description:
      "Expert interior and exterior design services in Lalitpur, Nepal. False ceiling, flooring, furniture, lighting, landscape & Vaastu consultation.",
    url: env.siteUrl,
    images: [
      {
        url: `${env.siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Standard Interior Pvt. Ltd Projects",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="full-width">
        <HeroSection />
        <WhoWeAre />
        <Specialization />
        <OurProjects />
        <TeamMembers />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
