import type { Metadata, Viewport } from "next";
import { Quicksand, Fredoka } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DISCORD_URL, GROUPS, X_URL } from "@/lib/data";
import { gamePicture } from "@/lib/numbers";
import { AHEAD, TRAVEL } from "@/lib/travel";

const quicksand = Quicksand({ subsets: ["latin"], variable: "--fw-quicksand", display: "swap" });

const fredoka = Fredoka({ subsets: ["latin"], variable: "--fw-fredoka", display: "swap" });

const TITLE = "GoLazy - the Roblox studio behind Deep Fishing";
const DESCRIPTION =
  "GoLazy makes Roblox games: Deep Fishing, Squishy Dumpling Duel, Crush for Brainrots, Jetpack Training and more. Play them, look up trading values and use our free tools.";
const SHARE = { url: gamePicture("deep-fishing", "share.jpg"), width: 1200, height: 630, alt: "Deep Fishing, a Roblox game by GoLazy" };

export const metadata: Metadata = {
  title: { default: TITLE, template: "%s | GoLazy" },
  description: DESCRIPTION,
  authors: [{ name: "GoLazy" }],
  metadataBase: new URL("https://www.golazy.net"),
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    siteName: "GoLazy",
    description: DESCRIPTION,
    url: "https://www.golazy.net/",
    type: "website",
    locale: "en_US",
    images: [SHARE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@GoLazyStudios",
    creator: "@GoLazyStudios",
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE],
  },
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  appleWebApp: {
    capable: true,
    title: "GoLazy",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      {
        url: "/assets/branding/GoLazyFav/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/assets/branding/GoLazyFav/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/assets/branding/GoLazyFav/apple-touch-icon.png",
        sizes: "180x180",
      },
    ],
    shortcut: "/assets/branding/GoLazyFav/favicon.ico",
  },
  manifest: "/assets/branding/GoLazyFav/site.webmanifest",
  other: {
    "msapplication-TileColor": "#0b0d1a",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d1a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.golazy.net/#organization",
  name: "GoLazy",
  alternateName: ["GoLazy Studios", "LazyGames", "ActiveGames", "CrashSmash"],
  url: "https://www.golazy.net",
  logo: "https://www.golazy.net/assets/branding/GoLazyBraindingMain.png",
  description: "Roblox game studio behind Deep Fishing, Squishy Dumpling Duel and Crush for Brainrots.",
  foundingDate: "2023",
  sameAs: [DISCORD_URL, X_URL, ...GROUPS.map((group) => group.url)],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "GoLazy",
  url: "https://www.golazy.net",
  inLanguage: "en-US",
  publisher: { "@id": "https://www.golazy.net/#organization" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${quicksand.variable} ${fredoka.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: TRAVEL }} />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: AHEAD }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        {children}
        <Analytics />
        <SpeedInsights />
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          data-cf-beacon='{"token": "4b70de09d99f4a84a5c58b5c30b61966"}'
        />
      </body>
    </html>
  );
}
