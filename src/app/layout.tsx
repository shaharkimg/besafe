import type { Metadata, Viewport } from "next";
import { Assistant, Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { DraftBanner } from "@/components/layout/DraftBanner";
import { A11yProvider, a11yBootScript } from "@/components/layout/A11yProvider";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd, businessJsonLd } from "@/lib/seo";

const assistant = Assistant({
  subsets: ["hebrew", "latin"],
  variable: "--font-assistant",
  display: "swap",
});

const frank = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  variable: "--font-frank",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `הערכת בליעה למבוגרים בבית | ${site.brandName}`,
    template: `%s | ${site.brandName}`,
  },
  description:
    "קלינאית תקשורת להערכות בליעה למבוגרים בבית המטופל. מידע על קשיי בליעה (דיספגיה), סימנים שכדאי להכיר, שאלון מודעות והסבר על תהליך ההערכה.",
  applicationName: site.brandName,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.brandName,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.brandName }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#111818" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl" className={`${assistant.variable} ${frank.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: a11yBootScript }} />
        <JsonLd data={businessJsonLd()} />
      </head>
      <body className="grain min-h-[100dvh] pb-[calc(4.25rem+env(safe-area-inset-bottom))] antialiased md:pb-0">
        <a href="#main" className="skip-link">
          דילוג לתוכן הראשי
        </a>
        <A11yProvider>
          <DraftBanner />
          <Header />
          <main id="main" tabIndex={-1} className="relative z-[2] outline-none">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
        </A11yProvider>
        <Analytics />
      </body>
    </html>
  );
}
