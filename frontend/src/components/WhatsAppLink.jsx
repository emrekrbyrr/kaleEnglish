import { MessageCircle } from "lucide-react";
import { companyInfo } from "@/mock";

const WhatsAppLink = ({ label = "WhatsApp", className = "" }) => (
  <a
    href={`https://wa.me/${companyInfo.whatsapp}`}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 border-2 border-gray-300 rounded-lg hover:border-red-600 hover:text-red-600 transition-colors font-medium ${className}`}
  >
    <MessageCircle className="w-5 h-5" aria-hidden="true" />
    <span>{label}</span>
  </a>
);

export default WhatsAppLink;
