import Image from "next/image";
import { CheckCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import SpecTable from "@/components/SpecTable";
import WhatsAppLink from "@/components/WhatsAppLink";
import { dictionaries } from "@/content/locales";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { LOCALES, hreflangAlternates, pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = dictionaries[lang];
  const locale = LOCALES.find((item) => item.code === lang);
  return pageMetadata({
    title: t.title,
    description: t.description,
    path: locale.path,
    languages: hreflangAlternates(),
    ogLocale: locale.ogLocale,
  });
}

export default async function LocalePage({ params }) {
  const { lang } = await params;
  const t = dictionaries[lang];

  return (
    <>
      <JsonLd data={faqSchema(t.faq, lang)} />
      <JsonLd
        data={serviceSchema({ name: t.h1, description: t.description, path: `/${lang}` })}
      />

      <section className="pt-32 pb-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{t.h1}</h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">{t.intro}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-red-600 text-white text-center rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                {t.cta}
              </a>
              <WhatsAppLink />
            </div>
          </div>
          <div className="relative h-72 md:h-96 rounded-xl overflow-hidden shadow-sm">
            <Image
              src="/turning-platform.jpg"
              alt={t.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 768px) 45vw, 90vw"
            />
          </div>
        </div>
      </section>

      <section id="systems" className="py-16 px-4 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">{t.systemsTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.systems.map(([name, text]) => (
              <div key={name} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{name}</h3>
                <p className="text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-4xl space-y-14">
          <div id="specs" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.specsTitle}</h2>
            <SpecTable rows={t.specs} />
          </div>
          {t.sections.map((section) => (
            <div key={section.h2}>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">{section.h2}</h2>
              {section.paragraphs?.map((text) => (
                <p key={text} className="text-slate-600 leading-relaxed mb-4">
                  {text}
                </p>
              ))}
              {section.list ? (
                <ul className="space-y-3">
                  {section.list.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <div id="faq" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.faqTitle}</h2>
            <div className="space-y-4">
              {t.faq.map((item) => (
                <div key={item.q} className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900">{item.q}</h3>
                  <p className="text-slate-600 mt-2">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 px-4 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">{t.contactTitle}</h2>
          <p className="text-slate-600 mb-8">{t.contactIntro}</p>
          <ContactForm labels={t.form} />
        </div>
      </section>
    </>
  );
}
