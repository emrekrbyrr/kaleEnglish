import { LOCALES } from "@/lib/site";

// Plain <a> tags: English and localized pages use different root layouts.
const LanguageLinks = ({ current = "en", className = "" }) => (
  <ul className={`flex flex-wrap gap-x-4 gap-y-2 text-sm ${className}`}>
    {LOCALES.map((locale) => (
      <li key={locale.code}>
        <a
          href={locale.path}
          hrefLang={locale.code}
          lang={locale.code}
          aria-current={locale.code === current ? "true" : undefined}
          className="hover:text-red-400 transition-colors aria-[current]:font-semibold"
        >
          {locale.label}
        </a>
      </li>
    ))}
  </ul>
);

export default LanguageLinks;
