"use client";

import Link from "next/link";
import { useState } from "react";

import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          WS<span> Test</span>
        </Link>

        <button
          className="nav-toggle"
          aria-label="Меню"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>

        <nav className={open ? "nav open" : "nav"}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/contacts" className="btn btn-primary" onClick={() => setOpen(false)}>
            Оставить заявку
          </Link>
        </nav>
      </div>
    </header>
  );
}
