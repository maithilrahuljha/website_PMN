import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_NAME, SITE_URL, CHECKOUT_URL } from "@/lib/site";

const helvetica = localFont({
  src: [
    { path: "../public/fonts/HelveticaNeueRoman.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/HelveticaNeueMedium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/HelveticaNeueBold.otf", weight: "700", style: "normal" },
    { path: "../public/fonts/HelveticaNeueHeavy.otf", weight: "800", style: "normal" },
    { path: "../public/fonts/HelveticaNeueBlack.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-helvetica",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — IMU-CET Coaching, DNS Sponsorship & Merchant Navy Courses`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "India's most trusted coaching for IMU-CET with a 95% first-attempt success rate. DNS company sponsorship, B.Sc. Nautical Science, Marine Engineering & GME, and GP Rating preparation with 1-on-1 mentorship by Master Mariners.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_NAME,
  url: SITE_URL,
  telephone: "+91-98290-12345",
  email: "admissions@paramountmerchantnavy.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Paramount Maritime House, Central Spine, Vidhyadhar Nagar",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${helvetica.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header checkoutUrl={CHECKOUT_URL} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
