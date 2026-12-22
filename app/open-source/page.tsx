import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Open Source Contributions",
  description: `Merged upstream open-source contributions by ${siteConfig.name} across Kubernetes SIGs, cloud infrastructure, Git maintenance, and DevOps tooling.`,
  alternates: {
    canonical: "/open-source/",
  },
  openGraph: {
    title: `Open Source Contributions | ${siteConfig.name}`,
    description: `Merged upstream pull requests in Kubernetes Cluster API IPAM Provider In-Cluster and Gitea MQ by ${siteConfig.name}.`,
    url: "/open-source/",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `Open Source Contributions | ${siteConfig.name}`,
    description: `Merged upstream pull requests in Kubernetes SIGs and Gitea MQ by ${siteConfig.name}.`,
    images: ["/og-image.png"],
  },
};

export default function OpenSourcePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <OpenSourceSection headingLevel="h1" />
      </main>
      <Footer />
    </>
  );
}
