import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Ambient from "@/components/Ambient";
import Sidebar from "@/components/Sidebar";

const vazir = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazir",
  display: "swap",
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Dota Nexus | تحلیل آماری Dota 2",
  description: "پلتفرم تحلیل آماری Dota 2 به زبان فارسی",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="font-sans text-nexus-text antialiased min-h-screen">
        <Ambient />
        <div className="flex min-h-screen flex-col md:flex-row">
          <Sidebar />
          <main className="min-w-0 flex-1 px-4 py-6 md:px-10 md:py-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
