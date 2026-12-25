import Link from "next/link";
import ProductMenu from "./ProductMenu";
import { VALUES_URL } from "@/lib/data";

export default function SiteHeader() {
  return (
    <header className="header">
      <a href="#main" className="skip-link">
        Skip to the page
      </a>
      <div className="header__row wrap">
        <ProductMenu />
        <Link href="/" className="header__name">
          GoLazy
        </Link>
        <nav className="header__nav" aria-label="Main">
          <Link href="/games">Games</Link>
          <a href={VALUES_URL}>Values</a>
          <Link href="/sponsors#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
