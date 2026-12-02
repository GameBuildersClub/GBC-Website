import type { Metadata } from "next";
import faqs from "../data/faqs";
import { JsonLd, breadcrumbSchema, faqSchema, pageOg } from "../lib/seo";
import { ContactPage } from "../components/SitePages";

export const metadata: Metadata = {
  title: "FAQ & Contact",
  description: "Find answers about club projects and meetings, or reach GBC on Discord, Instagram, and email.",
  alternates: { canonical: "/contact" },
  openGraph: pageOg("/contact", "FAQ & Contact", "Reach GBC on Discord, Instagram, or by email."),
};

export default function Contact() {
  return (
    <>
      <ContactPage />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "FAQ & Contact", path: "/contact" }])} />
    </>
  );
}
