"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/", active: true },
  { label: "Property", href: "/properties" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function HomeNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? "1px solid var(--home-border)" : "none",
          paddingTop: scrolled ? "0.5rem" : "1.5rem",
          paddingBottom: scrolled ? "0.5rem" : "0",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-6 h-6 rounded-sm flex items-center justify-center transform rotate-45"
              style={{ background: "var(--home-gold)" }}
            >
              <div className="w-2.5 h-2.5 bg-white transform -rotate-45" />
            </div>
            <span
              className="text-xl font-bold tracking-tight"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "var(--home-text)",
              }}
            >
              Vilasta
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-2 bg-white/80 rounded-full px-2 py-1.5 border border-gray-100 shadow-sm" style={{ backdropFilter: "blur(10px)" }}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 px-4 py-2 rounded-full ${link.active ? 'bg-gray-900 text-white' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Contact & CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+919876543210" className="text-sm font-semibold text-gray-800 hover:text-gray-500 transition-colors">
              +91 98765 43210
            </a>
            <Link
              href="/academy"
              id="join-academy-nav-btn"
              className="btn-gold px-6 py-2.5 text-sm rounded-full flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <span>Join Academy</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{ color: "var(--home-text)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden flex justify-end"
          onClick={() => setMobileOpen(false)}
        >
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" />
          <div
            className="relative w-72 h-full bg-white flex flex-col pt-24 px-8 gap-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{ borderLeft: "1px solid var(--home-border)" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-lg font-medium py-2 border-b ${link.active ? 'text-gray-900' : 'text-gray-500'} transition-colors`}
                style={{
                  borderColor: "var(--home-surface-2)",
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-4">
              <a href="tel:+919876543210" className="text-base font-semibold text-gray-800 text-center">
                +91 98765 43210
              </a>
              <Link
                href="/academy"
                className="btn-gold px-5 py-3 text-sm rounded-full text-center flex items-center justify-center gap-2"
                onClick={() => setMobileOpen(false)}
              >
                Join Academy
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
