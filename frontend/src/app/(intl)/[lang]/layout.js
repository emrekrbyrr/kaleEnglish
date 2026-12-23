import "../../globals.css";
import Image from "next/image";
import { Globe } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import LanguageLinks from "@/components/LanguageLinks";
import { companyInfo } from "@/mock";
import { dictionaries } from "@/content/locales";
import { baseMetadata } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";

export const metadata = baseMetadata;

export const dynamicParams = false;

export const generateStaticParams = () =>
  Object.keys(dictionaries).map((lang) => ({ lang }));

export default async function LocaleLayout({ children, params }) {
  const { lang } = await params;
  const t = dictionaries[lang];

  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body className="min-h-screen bg-white text-slate-900">
        <JsonLd data={organizationSchema} />
        <header className="fixed top-0 inset-x-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
          <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-6">
            <a href={`/${lang}`}>
              <Image
                src="/kalelift-logo.png"
                alt="KaleLift"
                width={160}
                height={40}
                priority
                className="h-10 w-auto"
              />
            </a>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              {Object.entries(t.nav).map(([id, label]) => (
                <a key={id} href={`#${id}`} className="hover:text-red-600">
                  {label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <a href="#languages" className="p-2 text-slate-600 hover:text-red-600">
                <Globe className="w-5 h-5" aria-hidden="true" />
                <span className="sr-only">Languages</span>
              </a>
              <a
                href="#contact"
                className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
              >
                {t.cta}
              </a>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-slate-900 text-slate-300">
          <div className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-8 text-sm">
            <div>
              <p className="text-white text-lg font-bold mb-3">KaleLift</p>
              <p className="mb-4">{t.footer}</p>
              <a href="/" hrefLang="en" className="underline hover:text-red-400">
                {t.englishSite}
              </a>
            </div>
            <address className="not-italic space-y-2" dir="ltr">
              <p>{companyInfo.streetAddress}</p>
              <p>{companyInfo.address}</p>
              <p>
                <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`} className="hover:text-red-400">
                  {companyInfo.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${companyInfo.email}`} className="hover:text-red-400">
                  {companyInfo.email}
                </a>
              </p>
            </address>
            <div id="languages">
              <LanguageLinks current={lang} />
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
