import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/i18n/context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Expert Legal Representation | Professional Law Firm",
  description: "Professional legal services tailored to your needs. Our experienced team is dedicated to achieving the best possible outcomes with over 25 years of excellence.",
  keywords: ["law firm", "legal services", "attorney", "lawyer", "legal representation", "corporate law", "civil litigation"],
  authors: [{ name: "Law Firm" }],
  openGraph: {
    title: "Expert Legal Representation | Professional Law Firm",
    description: "Professional legal services with over 25 years of excellence. Contact us for a consultation.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_SA"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
