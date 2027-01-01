import type { Metadata, Viewport } from "next";
import { Kalam, Nunito, Nunito_Sans, Roboto_Slab } from "next/font/google";
import Script from "next/script";
import { connection } from "next/server";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { COLORS } from "@/lib/colors";
import { getSiteNav } from "@/lib/pilot-light";
import { RECAPTCHA_SITE_KEY } from "@/lib/recaptcha-client";
import { navLinks, site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-nunito",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito-sans",
});

/** Ashley's handwriting: her notes, the letter and the training log. */
const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalam",
});

/** The lettering of her logo: what's stamped on iron, and prices. */
const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-roboto-slab",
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
  themeColor: COLORS.skyDeep,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Every page is made when it's asked for: one made at deploy would keep that day's menus.
  await connection();
  const nav = await getSiteNav(navLinks);
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${nunitoSans.variable} ${kalam.variable} ${robotoSlab.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navigation links={nav.links} />
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <Footer columns={nav.footer} />
        {RECAPTCHA_SITE_KEY && <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
