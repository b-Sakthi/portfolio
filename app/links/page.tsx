import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { LinksHub } from "@/components/LinksHub";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Links | Shareable Portfolio & Project Hub",
  description: `All important links for ${siteConfig.name} — portfolio, GitHub, LinkedIn, resume, live project demos, case studies, open-source PRs, and direct contact.`,
  alternates: {
    canonical: "/links/",
  },
  openGraph: {
    title: `${siteConfig.name} — Links`,
    description: `Shareable hub with ${siteConfig.name}'s portfolio, GitHub, LinkedIn, resume, live demos, and open-source contributions.`,
    url: "/links/",
    type: "profile",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Links`,
    description: `All important links for ${siteConfig.name} in one shareable page.`,
    images: ["/og-image.png"],
  },
};

export default function LinksPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <LinksHub />
      </main>
      <Footer />
    </>
  );
}
