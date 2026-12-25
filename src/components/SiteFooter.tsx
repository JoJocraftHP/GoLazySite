import Link from "next/link";
import { DISCORD_URL, TOOLS_URL, VALUES_URL, X_URL } from "@/lib/data";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__row wrap">
        <p>GoLazy, since 2023. Not made or endorsed by Roblox.</p>
        <nav aria-label="Footer">
          <Link href="/games">Games</Link>
          <a href={VALUES_URL}>Values</a>
          <a href={TOOLS_URL}>Tools</a>
          <a href={DISCORD_URL}>Discord</a>
          <a href={X_URL}>X</a>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
