import type { Metadata, Viewport } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HideOnAdmin from "@/components/HideOnAdmin";
import { site } from "@/lib/site";

// Nunito — rounded, warm, confident. Headings + wordmark.
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-nunito",
});

// Nunito Sans — the highly legible body companion.
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.name} — Personal Training, In Person & Online`,
    template: `%s · ${site.name}`,
  },
  description: site.intro,
  applicationName: site.name,
  appleWebApp: { title: site.name },
  openGraph: { siteName: site.name, type: "website" },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2c6e9b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${nunitoSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
        {/* Storefront chrome — hidden on the internal /admin console. */}
        <HideOnAdmin>
          <Navigation />
        </HideOnAdmin>
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <HideOnAdmin>
          <Footer />
        </HideOnAdmin>
      </body>
    </html>
  );
}
