import "./globals.css";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Page not found | KaleLift",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <Header />
        <main className="min-h-[70vh] pt-40 pb-20 px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Page not found</h1>
          <p className="text-slate-600 mb-8">
            The page may have moved. These links cover most of what we do.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="text-red-600 font-medium hover:underline">Home</Link>
            <Link href="/products" className="text-red-600 font-medium hover:underline">Products</Link>
            <Link href="/suspended-platform-rental-africa-europe" className="text-red-600 font-medium hover:underline">Rental</Link>
            <Link href="/contact" className="text-red-600 font-medium hover:underline">Contact</Link>
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
