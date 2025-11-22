import "./globals.css";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import Breadcrumb from "@/components/Layout/Breadcrumb";
import GoBackButton from "@/components/GoBackButton"

export const metadata = {
  title: "Home | MyWebsite",
  description: "Professional Next.js website homepage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 bg-white">
        {/* Breadcrumb */}
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-10">
          <GoBackButton fallback="/" />
          {/* Breadcrumb */}
          <Breadcrumb />

          <main className="min-h-screen">{children}</main>
          
        </div>
        <Footer />
      </body>
    </html>
  );
}
