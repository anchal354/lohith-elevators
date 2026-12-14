
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Services", "/services"],
    ["Gallery", "/gallery"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="le-header">
      <div className="le-nav-container">

        {/* Logo - Left */}
        <Link href="/" className="le-brand">
          <img
            src="/logo.png"
            alt="Lohith Elevators"
          />
        </Link>

        {/* Navigation - Center */}
        <nav className="le-nav-links">
          {links.map(([name, path]) => (
            <Link key={path} href={path}>
              {name}
            </Link>
          ))}
        </nav>

        {/* Quote Button - Right */}
        <Link href="/get-a-quote" className="le-quote-btn">
          Get a Quote
          <span>↗</span>
        </Link>

        {/* Mobile Menu */}
        <button
          className="le-menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav className={`le-mobile-nav ${open ? "show" : ""}`}>
        {links.map(([name, path]) => (
          <Link
            key={path}
            href={path}
            onClick={() => setOpen(false)}
          >
            {name}
          </Link>
        ))}

        <Link
          href="/get-a-quote"
          onClick={() => setOpen(false)}
        >
          Get a Quote ↗
        </Link>
      </nav>
    </header>
  );
}
