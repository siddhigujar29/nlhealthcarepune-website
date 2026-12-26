import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingEnquiryWidget from "./components/FloatingEnquiryWidget";
import {
  ALL_COMBINED_SEO_KEYWORDS,
  LOCAL_BUSINESS_JSON_LD,
  getSeoMetadata,
} from "@/app/seo/seoKeywords";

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

export const metadata: Metadata = getSeoMetadata("home", {
  keywords: ALL_COMBINED_SEO_KEYWORDS.join(", "),
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <head>
        {/* Google Schema.org Structured Data for LocalBusiness & MedicalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />
      </head>
      <body>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LCX2K94YXG"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LCX2K94YXG');
          `}
        </Script>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingEnquiryWidget />
      </body>
    </html>
  );
}
