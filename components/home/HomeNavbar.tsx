"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Properties", href: "/properties" },
  { label: "Services", href: "/#services" },
  { label: "FAQs", href: "/#faq" },
];

export default function HomeNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handles anchor links (e.g. /#services, /#faq):
  // - If already on the target page, smooth-scroll to the section
  // - Otherwise let the <Link> navigate normally (browser scrolls to anchor after load)
  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return; // not an anchor link, do nothing extra

    const targetPath = href.slice(0, hashIndex) || "/";
    const hash = href.slice(hashIndex + 1);

    // Only intercept if we're already on the target page
    if (pathname === targetPath) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    // else: let normal navigation happen — browser will scroll to anchor after load
    setMobileOpen(false);
  }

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
          <Link href="/" className="flex items-center gap-2 group">
            {/* <div
              className="w-7 h-7 rounded-md flex items-center justify-center transform rotate-45"
              style={{ background: "var(--home-gold)" }}
            >
              <div className="w-3 h-3 bg-white transform -rotate-45" />
            </div> */}
            <span
              className="text-2xl font-bold tracking-tight"
              style={{ color: "var(--home-text)" }}
            >
              Vilasta
            </span>
          </Link>

          {/* Desktop Nav (Perfect Nestora Style White Pill) */}
          <ul className="hidden lg:flex items-center bg-white rounded-full shadow-sm overflow-hidden p-1.5">
            {navLinks.map((link) => {
              const isActive = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
              
              return (
                <li key={link.label} className="relative">
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 bg-black rounded-full z-0"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative z-10 text-[15px] font-medium transition-colors duration-200 px-7 py-2.5 rounded-full flex items-center justify-center ${
                      isActive ? 'text-white' : 'text-gray-900 hover:bg-gray-50'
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
            <a href="/contact" className="flex items-center gap-2 group text-gray-900 hover:text-black">
              <Phone size={17} strokeWidth={2.5} className="text-gray-800 group-hover:text-black" />
              <span className="text-[15px] font-medium border-b hover:border-b-[1.5px] border-gray-900 group-hover:border-black pb-[0.5px]">
              Contact Us
              </span>
            </a>
            <Link
              href="/academy"
              className="bg-black hover:bg-black/80 text-white px-9 py-3 text-[15px] font-medium rounded-full transition-colors"
            >
             Join Academy 
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: "var(--home-text)" }}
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
              style={{ borderLeft: "1px solid var(--home-border)" }}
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
                const isActive = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-lg font-medium py-2 border-b ${isActive ? 'text-gray-900' : 'text-gray-500'} transition-colors`}
                    style={{
                      borderColor: isActive ? "var(--home-text)" : "var(--home-surface-2)",
                    }}
                    onClick={(e) => { handleNavClick(e, link.href); setMobileOpen(false); }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-4 flex flex-col gap-6">
                <a 
                  href="/contact" 
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-start gap-2 group text-gray-900 py-2"
                >
                  <Phone size={17} strokeWidth={2.5} className="text-gray-800" />
                  <span className="text-[16px] font-medium border-b border-gray-900 pb-[0.5px]">
                    Contact Us
                  </span>
                </a>
                <Link
                  href="/academy"
                  onClick={() => setMobileOpen(false)}
                  className="bg-black text-white px-5 py-3.5 text-[15px] font-medium rounded-full text-center hover:bg-black/80 transition-colors"
                >
                  Join Academy
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
