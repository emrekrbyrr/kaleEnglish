import CountryLandingPage from "@/components/CountryLandingPage";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = pageMetadata({
  title: "Suspended Platform & Scaffold Hire South Africa | KaleLift",
  description:
    "Suspended platform and suspended scaffold hire and sales in South Africa. Shipped directly from the manufacturer to Johannesburg, Cape Town and Durban.",
  path: "/suspended-platform-rental-south-africa",
});

const southAfricaData = {
  name: "South Africa",
  region: "Southern Africa",
  slug: "suspended-platform-rental-south-africa",
  h1: "Suspended Platform & Suspended Scaffold Hire in South Africa",
  metaDescription:
    "Suspended platform rental and sales in South Africa, shipped directly from the manufacturer in Turkey.",
  intro:
    "KaleLift supplies suspended platforms to South Africa directly from our factory in Istanbul. We rent and sell ZLP800 and ZLP630 class systems for high-rise construction, facade restoration and industrial maintenance in Gauteng, the Western Cape and KwaZulu-Natal.",
  intro2:
    "All systems are CE marked and TSE certified. You receive the declaration of conformity and the user manual with the platform, for your safety file.",
  whyUs:
    "You deal with the manufacturer, not a reseller. The platform is configured for your building before it leaves the factory, and the same team supports you with parts and technical questions.",
  benefits: [
    "Shipped directly from the factory in Turkey",
    "ZLP800 and ZLP630 class platforms for Johannesburg and Pretoria projects",
    "Supports Cape Town, Durban, and regional markets",
    "CE marked, with declaration of conformity and manual",
    "On-site installation support and crew training",
    "Only one hour of time difference for support calls",
    "Short-term and long-term rental packages",
    "Bundle pricing for multi-platform projects",
  ],
  logistics:
    "We ship by sea from Turkey to ports such as Durban and Cape Town. Inland transport to Johannesburg, Pretoria or your site can be included in the quote. We confirm the delivery time with your order.",
  logisticsDetails: [
    { value: "Direct", label: "Shipping from the factory" },
    { value: "Durban / Cape Town", label: "Entry ports" },
    { value: "CE + EN 1808", label: "Documentation" },
  ],
  faq: [
    {
      q: "Where do the platforms ship from?",
      a: "Directly from our factory in Istanbul, Turkey. We do not keep stock in South Africa, so plan the sea freight time into your schedule.",
    },
    {
      q: "Can you service Cape Town and Durban projects?",
      a: "Yes. We ship to Durban and Cape Town, and can arrange transport to other cities. Tell us the site address and we include it in the quote.",
    },
    {
      q: "What safety standards apply for scaffold rental in South Africa?",
      a: "South African construction sites operate under OHS Act regulations. Our CE/TSE certified platforms include full documentation aligned with international safety standards that satisfy local compliance requirements.",
    },
    {
      q: "How quickly can you deliver suspended platforms in South Africa?",
      a: "It depends on production and the sailing schedule from Turkey. Send us your start date and we will tell you in the quote whether we can meet it. For urgent short jobs, a local hire company is usually faster.",
    },
  ],
  relatedMarkets: [
    { slug: "suspended-platform-rental-nigeria", label: "Nigeria" },
    { slug: "suspended-platform-rental-ghana", label: "Ghana" },
    { slug: "suspended-platform-rental-kenya", label: "Kenya" },
    { slug: "suspended-platform-rental-germany", label: "Germany" },
  ],
};

export default function SouthAfricaPage() {
  return <CountryLandingPage country={southAfricaData} />;
}
