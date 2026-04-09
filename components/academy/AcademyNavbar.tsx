"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/academy" },
  { label: "About Us", href: "/academy/about" },
  { label: "Courses", href: "/academy/courses" },
  // { label: "FAQs", href: "/academy/#faq" },
  { label: "Contact Us", href: "/academy/contact" },
];

export default function AcademyNavbar() {
  const pathname = usePathname();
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
          background: scrolled ? "rgba(255, 255, 255, 0.65)" : "transparent",
          backdropFilter: scrolled ? "blur(36px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(229, 231, 235, 0.6)" : "none",
          paddingTop: scrolled ? "0.5rem" : "0.75rem",
          paddingBottom: scrolled ? "0.5rem" : "0",
        }}
      >
        <nav className="max-w-[1600px] w-full mx-auto px-6 lg:px-12 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/academy" className="flex items-center gap-2 group">
            <span
              className="text-2xl font-bold tracking-tight"
              style={{ color: "#111827" }}
            >
              Vilasta Academy
            </span>
          </Link>

          {/* Desktop Nav (Light Theme Pill) */}
          <ul className="hidden lg:flex items-center bg-[#edf3f5] rounded-full overflow-hidden p-1.5 border border-[#e5f0f2]">
            {navLinks.map((link) => {
              const isActive = link.href === "/academy" ? pathname === "/academy" : pathname?.startsWith(link.href);
              
              return (
                <li key={link.label} className="relative">
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill-academy"
                      className="absolute inset-0 bg-white rounded-full z-0 shadow-sm"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Link
                    href={link.href}
                    className={`relative z-10 text-[15px] font-medium transition-colors duration-200 px-7 py-2.5 rounded-full flex items-center justify-center ${
                      isActive ? 'text-[#111827]' : 'text-gray-600 hover:text-[#111827] hover:bg-white/40'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Contact & CTA */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="/" className="flex items-center gap-2 group text-gray-900 hover:text-black">
              {/* <Phone size={17} strokeWidth={2.5} className="text-gray-800 group-hover:text-black" /> */}
              <span className="text-[15px] font-medium border-b hover:border-b-[1.5px] border-gray-900 group-hover:border-black pb-[0.5px]">
                Vilasta Realty
              </span>
            </a>
            <Link
              href="/academy/courses"
              className="bg-[#1e7380] hover:bg-[#165a64] text-white px-9 py-3 text-[15px] font-medium rounded-full transition-colors"
            >
              Join our Course
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: "#111827" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] lg:hidden flex justify-end"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" 
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-72 h-full bg-white flex flex-col pt-8 px-8 gap-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              style={{ borderLeft: "1px solid #e5e7eb" }}
            >
              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                className="self-end p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-900 mb-2"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-lg font-medium py-2 border-b ${isActive ? 'text-gray-900 border-black' : 'text-gray-500 border-gray-100'} transition-colors`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-4 flex flex-col gap-6">
                  <a 
                    href="/" 
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-start gap-2 group text-gray-900 py-2"
                  >
                  {/* <Phone size={17} strokeWidth={2.5} className="text-gray-800" /> */}
                  <span className="text-[16px] font-medium border-b border-gray-900 pb-[0.5px]">
                     Vilasta Realty
                  </span>
                </a>
                <Link
                  href="/academy/courses"
                  onClick={() => setMobileOpen(false)}
                  className="bg-[#1e7380] text-white px-5 py-3.5 text-[15px] font-medium rounded-full text-center hover:bg-[#165a64] transition-colors"
                >
                  Join our Course
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
