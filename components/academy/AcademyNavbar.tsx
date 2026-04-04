"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, GraduationCap, BookOpen, Users, Star, LogIn } from "lucide-react";

const navLinks = [
  { label: "Courses", href: "/academy/courses", icon: BookOpen },
  { label: "Instructors", href: "/academy/instructors", icon: Users },
  { label: "Community", href: "/academy/community", icon: Star },
  { label: "Pricing", href: "/academy/pricing", icon: GraduationCap },
];

export default function AcademyNavbar() {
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
            ? "rgba(9, 3, 26, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(124, 58, 237, 0.18)" : "none",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/academy" className="flex items-center gap-2.5 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
              }}
            >
              <GraduationCap size={16} color="#fff" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className="text-sm font-bold tracking-widest uppercase"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: "linear-gradient(135deg, #9D5FF0 0%, #06B6D4 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                VILASTA
              </span>
              <span
                className="text-[10px] font-semibold tracking-[0.2em] uppercase"
                style={{ color: "rgba(167, 139, 250, 0.7)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Academy
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium flex items-center gap-1.5 transition-colors duration-200 group"
                  style={{ color: "rgba(248, 245, 255, 0.65)", fontFamily: "'Space Grotesk', sans-serif" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#A78BFA")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(248, 245, 255, 0.65)")
                  }
                >
                  <link.icon size={14} />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/academy/login"
              className="flex items-center gap-1.5 text-sm font-medium transition-colors duration-200"
              style={{ color: "rgba(167, 139, 250, 0.8)", fontFamily: "'Space Grotesk', sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#A78BFA")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(167, 139, 250, 0.8)")}
            >
              <LogIn size={14} />
              Login
            </Link>
            <Link
              href="/academy/enroll"
              id="academy-enroll-btn"
              className="btn-purple px-5 py-2.5 text-sm rounded-lg"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Enroll Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg"
            style={{ color: "var(--academy-text)" }}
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
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.7)" }} />
          <div
            className="absolute top-0 right-0 w-72 h-full flex flex-col pt-24 px-8 gap-5"
            onClick={(e) => e.stopPropagation()}
            style={{ background: "rgba(9,3,26,0.98)", borderLeft: "1px solid rgba(124,58,237,0.2)" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 text-base font-medium py-2 border-b transition-colors"
                style={{
                  color: "rgba(248,245,255,0.8)",
                  borderColor: "rgba(124,58,237,0.12)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onClick={() => setMobileOpen(false)}
              >
                <link.icon size={15} />
                {link.label}
              </Link>
            ))}
            <Link
              href="/academy/enroll"
              className="btn-purple px-5 py-3 text-sm rounded-lg text-center mt-4"
              onClick={() => setMobileOpen(false)}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Enroll Now
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
