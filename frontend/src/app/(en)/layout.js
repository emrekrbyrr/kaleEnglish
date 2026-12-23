import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedScaffold from "@/components/AnimatedScaffold";
import JsonLd from "@/components/JsonLd";
import { baseMetadata } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";

export const metadata = baseMetadata;

export const dynamic = "force-static";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <JsonLd data={organizationSchema} />
        <Header />
        <AnimatedScaffold />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
