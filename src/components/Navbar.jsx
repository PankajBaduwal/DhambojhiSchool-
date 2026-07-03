"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Facilities", href: "/facilities" },
  { name: "Admission", href: "/admission" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="navbar-inner">
          <Link href="/" className="navbar-brand">
            <div className="navbar-logo">
              <Image
                src="/images/imgi_116_1744520574.png"
                alt="Dhambojhi Secondary School Logo"
                fill
                style={{ objectFit: "contain", padding: "2px" }}
                priority
              />
            </div>
            <div className="navbar-brand-text">
              <p className="navbar-brand-name">Dhambojhi Secondary School</p>
              <p className="navbar-brand-sub">Nepalgunj, Banke • Est. 1957</p>
            </div>
          </Link>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="navbar-link">
                {link.name}
              </Link>
            ))}
            <Link href="/admission" className="navbar-cta">Apply Now</Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="navbar-toggle"
            aria-label="Toggle menu"
          >
            <div className={`hamburger ${isOpen ? "open" : ""}`}>
              <span />
              <span />
              <span />
            </div>
          </button>
        </div>

        <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
          <div className="mobile-menu-inner">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="mobile-link"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/admission"
              onClick={() => setIsOpen(false)}
              className="mobile-cta"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
