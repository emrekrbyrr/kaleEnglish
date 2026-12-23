import { companyInfo } from "@/mock";
import { SITE_URL, absoluteUrl } from "@/lib/site";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: companyInfo.name,
      alternateName: "Kale Platform",
      url: SITE_URL,
      logo: `${SITE_URL}/kalelift-logo.png`,
      image: `${SITE_URL}/og-kalelift.jpg`,
      description: companyInfo.description,
      email: companyInfo.email,
      telephone: companyInfo.phone,
      foundingDate: companyInfo.established,
      address: {
        "@type": "PostalAddress",
        streetAddress: companyInfo.streetAddress,
        addressLocality: "Büyükçekmece",
        addressRegion: "Istanbul",
        addressCountry: "TR",
      },
      sameAs: [
        "https://kaleplatform.com",
        "https://www.linkedin.com/company/kale-platform/",
        "https://www.instagram.com/kaleplatformasmaiskele/",
        "https://www.youtube.com/channel/UC7hO-P7SET0U-I7x8TWxwBA",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "KaleLift",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const faqSchema = (faq, lang = "en") => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: lang,
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

export const serviceSchema = ({ name, description, path, areaServed }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: absoluteUrl(path),
  provider: { "@id": ORGANIZATION_ID },
  ...(areaServed ? { areaServed } : {}),
});
