import Link from "next/link";

import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="logo" style={{ color: "#fff" }}>
            WS<span> Test</span>
          </div>
          <p style={{ marginTop: 8, maxWidth: 320 }}>{site.description}</p>
        </div>

        <nav className="footer-nav">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div>
          <p>{site.phone}</p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p style={{ marginTop: 12, fontSize: "0.85rem" }}>
            © {new Date().getFullYear()} {site.name}. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
