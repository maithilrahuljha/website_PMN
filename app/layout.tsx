import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { SITE_NAME, SITE_URL, CHECKOUT_URL, EMAIL } from "@/lib/site";
import { FAQS } from "@/lib/content";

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

const DESCRIPTION =
  "India's most trusted coaching for IMU-CET with a 95% first-attempt success rate. DNS company sponsorship, B.Sc. Nautical Science, Marine Engineering & GME, and GP Rating preparation with 1-on-1 mentorship by Master Mariners.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — IMU-CET Coaching, DNS Sponsorship & Merchant Navy Courses`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "IMU-CET coaching",
    "merchant navy coaching",
    "DNS sponsorship",
    "B.Sc. Nautical Science",
    "marine engineering",
    "GME",
    "GP Rating",
    "DG Shipping",
    "merchant navy Jaipur",
    "shipping company sponsorship",
  ],
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [{ url: "/llms.txt" }, { url: "/llms-full.txt" }],
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} — IMU-CET Coaching, DNS Sponsorship & Merchant Navy Courses`,
    description: DESCRIPTION,
    images: [
      { url: "/og-cover.png", width: 1376, height: 768, alt: "Paramount Merchant Navy" },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — IMU-CET Coaching, DNS Sponsorship & Merchant Navy Courses`,
    description: DESCRIPTION,
    images: ["/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  icons: {
    icon: [{ url: "/app-icon.png", sizes: "1024x1024", type: "image/png" }],
    apple: [{ url: "/app-icon.png", sizes: "1024x1024", type: "image/png" }],
  },
};

/** Site-wide structured data: organization + website + FAQ (feeds search & LLM answer boxes). */
const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/app-icon.png` },
      description: DESCRIPTION,
      telephone: "+91-98290-12345",
      email: EMAIL,
      founder: { "@type": "Person", name: "Ajay Singh" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Paramount Maritime House, Central Spine, Vidhyadhar Nagar",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302039",
        addressCountry: "IN",
      },
      areaServed: "IN",
      availableLanguage: "en",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${helvetica.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <Header checkoutUrl={CHECKOUT_URL} />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </MotionConfig>
      </body>
    </html>
  );
}
