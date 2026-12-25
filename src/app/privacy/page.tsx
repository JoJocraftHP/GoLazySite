import type { Metadata } from "next";
import Shore from "@/components/Shore";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { DISCORD_URL } from "@/lib/data";
import { gamePicture } from "@/lib/numbers";

const DESCRIPTION = "What golazy.net measures, what your browser keeps, and who else is involved.";
const SHARE = { url: gamePicture("deep-fishing", "share.jpg"), width: 1200, height: 630, alt: "Deep Fishing" };

export const metadata: Metadata = {
  title: "Privacy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy | GoLazy", description: DESCRIPTION, url: "/privacy", type: "website", siteName: "GoLazy", images: [SHARE] },
  twitter: { card: "summary_large_image", title: "Privacy | GoLazy", description: DESCRIPTION, images: [SHARE] },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <Shore cast="free" />
      <main id="main" className="page wrap prose">
        <h1>Privacy</h1>
        <p>
          You can use golazy.net without an account. We don&apos;t ask for your name, your email or your Roblox account, and
          there are no ads here.
        </p>

        <h2>What we measure</h2>
        <p>
          Cloudflare Web Analytics, Vercel Web Analytics and Vercel Speed Insights count page visits and loading times:
          which page, which site you came from, the kind of device and browser, and the country. We use them to see what
          works and what is slow. They don&apos;t set cookies on this site.
        </p>

        <h2>What your browser contacts</h2>
        <p>
          Player numbers come from our own small server at Cloudflare. If it doesn&apos;t answer, your browser asks RoProxy,
          a public copy of Roblox&apos;s numbers run by someone else. Like every server, they see your IP address.
        </p>

        <h2>What stays on your device</h2>
        <p>
          The values pages remember the trade you&apos;re putting together, the items you mark, your place in the list and the last prices, so
          they open faster. That stays in your browser. Clearing your browser data removes it.
        </p>

        <h2>Staff pages</h2>
        <p>
          Two parts of this site are for our team and ask for a Discord login. They use a cookie to keep staff signed in.
          Visitors never need them.
        </p>

        <h2>Roblox and Discord</h2>
        <p>
          Our games run on Roblox and our community is on Discord. Once you follow a link there, their own privacy rules
          apply. This page is about the website, not the games.
        </p>

        <h2>Questions</h2>
        <p>
          Ask JoJocraftHP on <a href={DISCORD_URL}>our Discord</a>. Please don&apos;t post personal details in public
          channels.
        </p>
        <p className="prose__date">Last changed: December 25, 2026</p>
      </main>
      <SiteFooter />
    </>
  );
}
