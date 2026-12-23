import { Mail, Phone, MapPin } from "lucide-react";
import { companyInfo } from "@/mock";
import ContactForm from "@/components/ContactForm";
import WhatsAppLink from "@/components/WhatsAppLink";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = pageMetadata({
  title: "Contact KaleLift | Suspended Platform Quotes",
  description:
    "Get a quote for a suspended platform, building cradle or mast climber. Send building height, facade width and delivery city by form, phone or WhatsApp.",
  path: "/contact",
});

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Get a Suspended Platform Quote
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Send us the building height, facade width, type of work and delivery city. We reply with
              the right system and a price for buying or renting.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h2>
                <ContactForm />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Phone</h3>
                      <a
                        href={`tel:${companyInfo.phone}`}
                        className="text-slate-600 hover:text-red-600 transition-colors"
                      >
                        {companyInfo.phone}
                      </a>
                      <p className="text-sm text-slate-500 mt-1">24/7 Emergency Support</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-slate-600 hover:text-red-600 transition-colors"
                      >
                        {companyInfo.email}
                      </a>
                      <p className="text-sm text-slate-500 mt-1">Sales & General Inquiries</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Headquarters</h3>
                      <p className="text-slate-600">{companyInfo.streetAddress}</p>
                      <p className="text-slate-600">{companyInfo.address}</p>
                      <p className="text-sm text-slate-500 mt-1">Visit by appointment</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">Warehouse - Africa</h3>
                      <p className="text-slate-600">{companyInfo.warehouseAddress}</p>
                      <p className="text-sm text-slate-500 mt-1">Storage & Distribution Center</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-xl p-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Business Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Monday - Friday</span>
                      <span className="font-medium text-slate-900">8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Saturday</span>
                      <span className="font-medium text-slate-900">9:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Sunday</span>
                      <span className="font-medium text-slate-900">Closed</span>
                    </div>
                    <div className="pt-3 mt-3 border-t border-slate-200">
                      <p className="text-red-600 font-medium">Emergency support available 24/7</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Visit Our Location</h2>
            <p className="text-slate-600 mb-8">
              Headquartered in Istanbul with an Africa warehouse in Johannesburg for faster regional delivery.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Kale+Platform+Buyukcekmece+Istanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Open in Google Maps
              </a>
              <WhatsAppLink />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
