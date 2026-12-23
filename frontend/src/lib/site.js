const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kalelift.com";

// Localized landing pages. "en" is the home page and the x-default.
const LOCALES = [
  { code: "en", label: "English", path: "/", ogLocale: "en_GB" },
  { code: "de", label: "Deutsch", path: "/de", ogLocale: "de_DE" },
  { code: "fr", label: "Français", path: "/fr", ogLocale: "fr_FR" },
  { code: "es", label: "Español", path: "/es", ogLocale: "es_ES" },
  { code: "it", label: "Italiano", path: "/it", ogLocale: "it_IT" },
  { code: "pt", label: "Português", path: "/pt", ogLocale: "pt_PT" },
  { code: "pl", label: "Polski", path: "/pl", ogLocale: "pl_PL" },
  { code: "ar", label: "العربية", path: "/ar", ogLocale: "ar_AR" },
];

const hreflangAlternates = () => ({
  ...Object.fromEntries(LOCALES.map((l) => [l.code, l.path])),
  "x-default": "/",
});

const absoluteUrl = (path) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

// Every page needs its own canonical and og:url, so build them in one place.
// `title` is used as-is: include the brand where it fits.
const pageMetadata = ({ title, description, path, languages, ogLocale = "en_GB" }) => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path, ...(languages ? { languages } : {}) },
  openGraph: {
    type: "website",
    url: path,
    siteName: "KaleLift",
    locale: ogLocale,
    title,
    description,
    images: [
      {
        url: "/og-kalelift.jpg",
        width: 1200,
        height: 630,
        alt: "KaleLift suspended platform working on a high-rise facade",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-kalelift.jpg"],
  },
});

const baseMetadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icon-192.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Set GOOGLE_SITE_VERIFICATION at build time to verify Search Console.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export {
  SITE_URL,
  LOCALES,
  hreflangAlternates,
  absoluteUrl,
  pageMetadata,
  baseMetadata,
};
