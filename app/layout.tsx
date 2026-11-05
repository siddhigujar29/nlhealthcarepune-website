import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingEnquiryWidget from "./components/FloatingEnquiryWidget";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NL Healthcare Pune – Hospital Equipment, Accessories & More",
  description:
    "NL Healthcare Pune is your trusted source for hospital-grade medical equipment, mobility aids, patient care products, and healthcare accessories. Buy or rent today.",
  keywords:
    "medical equipment pune, hospital beds pune, wheelchairs pune, BP monitors, nebulizers, patient care, healthcare pune",
  openGraph: {
    title: "NL Healthcare Pune – Hospital Equipment, Accessories & More",
    description:
      "Buy or rent premium medical equipment and healthcare accessories in Pune. Trusted by 10,000+ families.",
    siteName: "NL Healthcare Pune",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingEnquiryWidget />
      </body>
    </html>
  );
}
