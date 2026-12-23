import { LOCALES, absoluteUrl, hreflangAlternates } from "@/lib/site";
import { productPages } from "@/content/products";

export const dynamic = "force-static";

// Change this when page content really changes. A date that moves on every
// build teaches Google to ignore lastmod.
const LAST_MODIFIED = "2026-12-24";

const pages = [
  "/products",
  ...productPages.map((page) => `/products/${page.slug}`),
  "/suspended-platform-manufacturer-turkey",
  "/suspended-platform-rental-africa-europe",
  "/suspended-cradle-hire-uk",
  "/suspended-platform-rental-germany",
  "/suspended-platform-rental-nigeria",
  "/suspended-platform-rental-ghana",
  "/suspended-platform-rental-kenya",
  "/suspended-platform-rental-south-africa",
  "/guides/suspended-platform-price",
  "/guides/suspended-platform-types",
  "/about",
  "/contact",
];

export default function sitemap() {
  const languages = Object.fromEntries(
    Object.entries(hreflangAlternates()).map(([code, path]) => [code, absoluteUrl(path)])
  );

  return [
    ...LOCALES.map(({ path }) => ({
      url: absoluteUrl(path),
      lastModified: LAST_MODIFIED,
      alternates: { languages },
    })),
    ...pages.map((path) => ({ url: absoluteUrl(path), lastModified: LAST_MODIFIED })),
  ];
}
