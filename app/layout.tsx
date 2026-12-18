import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { GTM_ID, SITE } from "@/lib/constants";
import { DEFAULT_DESCRIPTION, SITE_URL } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name} | NGO in Islamabad, Pakistan`,
    template: `%s | ${SITE.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.founder }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [
    "The Helping Hand Community",
    "NGO Islamabad",
    "charity Pakistan",
    "donate Pakistan",
    "clean water Pakistan",
    "orphan education",
    "volunteer Islamabad",
    "medical camps Pakistan",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: SITE.name,
    title: `${SITE.name} | NGO in Islamabad, Pakistan`,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: "/images/logo.png", alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | NGO in Islamabad, Pakistan`,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/logo.png"],
  },
  icons: {
    icon: "/images/favicon.ico",
    apple: "/images/favicon.jpeg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-ink">
        <Script id="google-tag" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          `}
        </Script>
        <Script
          id="gtm"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="beforeInteractive"
        />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
