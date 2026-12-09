import type {
  FAQPage,
  Graph,
  Organization,
  WebPage,
  WebSite,
} from "schema-dts";
import { faqItems } from "@/config/catalog";
import { siteConfig, siteUrl } from "@/config/seo";

export function JsonLd() {
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${siteUrl}/#webpage`;
  const faqId = `${siteUrl}/#faq`;

  const organization: Organization = {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.brandName,
    url: siteUrl,
    telephone: "+91 74258 95235",
    logo: `${siteUrl}/brand-icon.jpg`,
    image: `${siteUrl}/brand-icon.jpg`,
    description: siteConfig.description,
    areaServed: siteConfig.serviceAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, ${siteConfig.city}, ${siteConfig.region}`,
    })),
  };

  const website: WebSite = {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: siteConfig.brandName,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": organizationId },
  };

  const webpage: WebPage = {
    "@type": "WebPage",
    "@id": webpageId,
    url: siteUrl,
    name: siteConfig.title,
    description: siteConfig.description,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteUrl}/opengraph-image`,
    },
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    inLanguage: siteConfig.language,
  };

  const faqPage: FAQPage = {
    "@type": "FAQPage",
    "@id": faqId,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [organization, website, webpage, faqPage],
  };

  const safeJson = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
