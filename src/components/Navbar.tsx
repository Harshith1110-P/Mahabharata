"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/characters", label: "Characters" },
  { href: "/kingdoms", label: "Kingdoms" },
  { href: "/weapons", label: "Weapons & Astras" },
  { href: "/timeline", label: "Timeline" },
  { href: "/gita", label: "Bhagavad Gita" },
  { href: "/war", label: "Kurukshetra War" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`navbar${scrolled ? " navbar--scrolled" : ""}${menuOpen ? " navbar--open" : ""}`}
      aria-label="Main navigation"
    >
      <div className="navbar__inner">
        {/* Logo */}
        <Link href="/" className="navbar__logo" aria-label="Mahabharat Universe Home">
          <span className="navbar__logo-icon" aria-hidden="true">☸</span>
          <span className="navbar__logo-text">
            <span className="navbar__logo-main">Mahabharat</span>
            <span className="navbar__logo-sub">Universe</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link href="/characters" className="navbar__cta">
          Explore
        </Link>

        {/* Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="navbar__mobile" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/characters" className="navbar__mobile-cta" onClick={() => setMenuOpen(false)}>
            Explore Universe
          </Link>
        </nav>
      )}
    </header>
  );
}
