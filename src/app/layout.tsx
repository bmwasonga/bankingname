import type { Metadata, Viewport } from "next";
import { Cairo, Manrope } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CBD Online Banking",
    template: "%s · CBD Online Banking",
  },
  description: "Commercial Bank of Dubai — online banking",
  applicationName: "CBD Online Banking",
  authors: [{ name: "Commercial Bank of Dubai" }],
  generator: "Next.js",
  keywords: [
    "CBD",
    "Commercial Bank of Dubai",
    "online banking",
    "UAE",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    alternateLocale: ["ar_AE"],
    siteName: "CBD Online Banking",
    title: "CBD Online Banking",
    description: "Commercial Bank of Dubai — online banking",
  },
  appleWebApp: {
    capable: true,
    title: "CBD Online Banking",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f2d6b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${manrope.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
