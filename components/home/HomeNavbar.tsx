"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Properties", href: "/properties" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function HomeNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(8, 12, 24, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201, 150, 44, 0.12)" : "none",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-8 h-8 rounded-sm flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #C9962C 0%, #E5B94B 100%)" }}
            >
              <span
                className="text-xs font-bold"
                style={{ color: "#080C18", fontFamily: "'Playfair Display', serif" }}
              >
                V
              </span>
            </div>
            <span
              className="text-xl font-bold tracking-wide"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: "linear-gradient(135deg, #FFFFFF 0%, #E5B94B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              VILASTA
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: "rgba(245, 240, 232, 0.75)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#E5B94B")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(245, 240, 232, 0.75)")
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/academy"
              id="join-academy-nav-btn"
              className="btn-gold px-5 py-2.5 text-sm rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <span>Join Academy</span>
              <ChevronDown size={14} className="-rotate-90" />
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
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.6)" }} />
          <div
            className="absolute top-0 right-0 w-72 h-full glass-home flex flex-col pt-24 px-8 gap-6"
            onClick={(e) => e.stopPropagation()}
            style={{ background: "rgba(8,12,24,0.97)", borderLeft: "1px solid rgba(201,150,44,0.15)" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium py-2 border-b transition-colors"
                style={{
                  color: "rgba(245,240,232,0.8)",
                  borderColor: "rgba(201,150,44,0.1)",
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/academy"
              className="btn-gold px-5 py-3 text-sm rounded-lg text-center mt-4"
              onClick={() => setMobileOpen(false)}
            >
              Join Academy
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
