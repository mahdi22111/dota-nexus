import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Ambient from "@/components/Ambient";
import Sidebar from "@/components/Sidebar";
import QuickSearch from "@/components/QuickSearch";
import { getSnapshot } from "@/lib/data";
import Motion from "@/components/Motion";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const vazir = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazir",
  display: "swap",
  weight: ["300", "400", "500", "700", "900"],
});

const DESCRIPTION =
  "آمار زندهٔ قهرمان‌های Dota 2 شامل نرخ انتخاب، نرخ برد و نرخ بن، به زبان فارسی و بر پایهٔ داده‌ی OpenDota.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dota Nexus | آمار و متای Dota 2 به فارسی",
    template: "%s | Dota Nexus",
  },
  description: DESCRIPTION,
  keywords: ["Dota 2", "متای Dota 2", "آمار Dota 2", "نرخ برد قهرمان‌ها", "تحلیل Dota 2", "Dota Nexus"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE_NAME,
    title: "Dota Nexus | آمار و متای Dota 2 به فارسی",
    description: DESCRIPTION,
    url: "/",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dota Nexus | آمار و متای Dota 2 به فارسی",
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const heroes = (await getSnapshot()).heroes.map((h) => h.name);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "fa",
    description: DESCRIPTION,
  };

  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="font-sans text-nexus-text antialiased min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Ambient />
        <Motion />
        <QuickSearch heroes={heroes} />
        <div className="flex min-h-screen flex-col md:flex-row">
          <Sidebar />
          <main className="min-w-0 flex-1 px-4 py-6 md:px-10 md:py-10">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
