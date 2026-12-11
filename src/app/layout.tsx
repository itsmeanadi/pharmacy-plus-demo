import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { pharmacy } from "@/lib/pharmacy";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(pharmacy.siteUrl),
  title: `${pharmacy.name} | ${pharmacy.tagline}`,
  description: pharmacy.seoDescription,
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: `${pharmacy.name} | ${pharmacy.tagline}`,
    description: pharmacy.seoDescription,
    type: "website",
    images: ["/images/shop-front.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen bg-stone-50 font-sans text-slate-900 antialiased selection:bg-teal-100 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}
