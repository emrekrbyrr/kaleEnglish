import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import SpecTable from "@/components/SpecTable";
import WhatsAppLink from "@/components/WhatsAppLink";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

const relatedLinks = [
  { path: "/products/electric-suspended-platform", label: "Electric suspended platform" },
  { path: "/products/mast-climbing-work-platform", label: "Mast climbing work platform" },
  { path: "/products/turning-climber-platform", label: "Turning Climber" },
  { path: "/products/suspension-rigs-davits-monorails", label: "Davits and monorails" },
  { path: "/products/hoists-spare-parts", label: "Hoists and spare parts" },
  { path: "/suspended-platform-manufacturer-turkey", label: "Manufacturer in Turkey" },
  { path: "/suspended-platform-rental-africa-europe", label: "Rental in Africa and Europe" },
  { path: "/guides/suspended-platform-price", label: "Price guide" },
  { path: "/guides/suspended-platform-types", label: "Types compared" },
];

// Shared template for product, market and guide pages.
const DetailPage = ({ page, path, parent, isService = true }) => {
  const trail = [
    { name: "Home", path: "/" },
    ...(parent ? [parent] : []),
    { name: page.breadcrumb, path },
  ];

  return (
    <div className="min-h-screen">
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(page.faq)} />
      {isService ? (
        <JsonLd
          data={serviceSchema({
            name: page.breadcrumb,
            description: page.metaDescription,
            path,
            areaServed: page.areaServed,
          })}
        />
      ) : null}

      <section className="pt-28 pb-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
            <ol className="flex flex-wrap gap-2">
              {trail.map((item, index) => (
                <li key={item.path} className="flex gap-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {index < trail.length - 1 ? (
                    <Link href={item.path} className="hover:text-red-600">
                      {item.name}
                    </Link>
                  ) : (
                    <span aria-current="page">{item.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className={page.image ? "grid md:grid-cols-2 gap-12 items-center" : "max-w-3xl"}>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{page.h1}</h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">{page.intro}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <WhatsAppLink />
              </div>
            </div>
            {page.image ? (
              <div className="relative h-80 md:h-96 bg-white rounded-xl shadow-sm overflow-hidden">
                <Image
                  src={page.image}
                  alt={page.imageAlt}
                  fill
                  priority
                  className="object-contain p-4"
                  sizes="(min-width: 768px) 45vw, 90vw"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl space-y-14">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              {page.specsTitle || "Technical data"}
            </h2>
            <SpecTable rows={page.specs} />
          </div>

          {page.sections.map((section) => (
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

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Frequently asked questions</h2>
            <div className="space-y-4">
              {page.faq.map((item) => (
                <div key={item.q} className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900">{item.q}</h3>
                  <p className="text-slate-600 mt-2">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Related pages</h2>
            <div className="flex flex-wrap gap-3">
              {relatedLinks
                .filter((link) => link.path !== path)
                .map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className="px-4 py-2 bg-white rounded-lg text-sm text-slate-700 hover:text-red-600 border border-gray-200"
                  >
                    {link.label}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DetailPage;
