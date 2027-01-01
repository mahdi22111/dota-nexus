import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

/**
 * متای استاندارد هر صفحه.
 * index=false یعنی صفحه برای گوگل noindex شود (مثلاً وقتی داده نمایشی است یا صفحه هنوز محتوای واقعی ندارد).
 */
export function pageMeta(title: string, description: string, path: string, index = true): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1 } }
      : { index: false, follow: true },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      images: ["/opengraph-image"],
      siteName: SITE_NAME,
      locale: "fa_IR",
      type: "website",
    },
  };
}
