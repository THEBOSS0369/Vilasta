"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Share2,
  MessageCircle,
  Globe,
  Rss,
  ArrowRight,
} from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
    { label: "Contact", href: "/contact" },
  ],
  Properties: [
    { label: "Villas", href: "/properties?type=villa" },
    { label: "Apartments", href: "/properties?type=apartment" },
    { label: "Penthouses", href: "/properties?type=penthouse" },
    { label: "Commercial", href: "/properties?type=commercial" },
  ],
  Services: [
    { label: "Property Valuation", href: "/services/valuation" },
    { label: "Legal Advisory", href: "/services/legal" },
    { label: "Interior Design", href: "/services/interior" },
    { label: "NRI Services", href: "/services/nri" },
  ],
};

const socials = [
  { Icon: Globe, href: "#", label: "Website" },
  { Icon: MessageCircle, href: "#", label: "Community" },
  { Icon: Share2, href: "#", label: "Share" },
  { Icon: Rss, href: "#", label: "Blog" },
];

export default function HomeFooter() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "var(--home-navy)", borderTop: "1px solid rgba(201,150,44,0.1)" }}
    >
      {/* Top gradient */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,150,44,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-8">
        {/* Newsletter */}
        <div
          className="rounded-2xl p-8 md:p-10 mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ background: "var(--home-surface)", border: "1px solid var(--home-border)" }}
        >
          <div>
            <h3
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
            >
              Get Exclusive Listings
            </h3>
            <p className="text-sm" style={{ color: "var(--home-text-muted)" }}>
              Be first to know about premium properties before they go public.
            </p>
          </div>
          <div className="flex w-full md:w-auto gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-4 py-3 rounded-xl text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,150,44,0.2)",
                color: "var(--home-text)",
              }}
            />
            <button className="btn-gold px-5 py-3 text-sm rounded-xl flex items-center gap-1.5">
              Subscribe <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div
                className="w-7 h-7 rounded-sm flex items-center justify-center"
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
                className="text-lg font-bold"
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
            <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--home-text-muted)" }}>
              India's premier luxury real estate platform. Where exceptional homes meet extraordinary buyers.
            </p>
            <div className="flex flex-col gap-2">
              {[
                { Icon: MapPin, val: "DLF Cyber City, Gurugram, India" },
                { Icon: Phone, val: "+91 98765 43210" },
                { Icon: Mail, val: "hello@vilasta.in" },
              ].map(({ Icon, val }) => (
                <span key={val} className="flex items-center gap-2 text-xs" style={{ color: "var(--home-text-dim)" }}>
                  <Icon size={11} style={{ color: "var(--home-gold)" }} />
                  {val}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4
                className="text-xs font-bold tracking-widest uppercase mb-5"
                style={{ color: "var(--home-gold)" }}
              >
                {heading}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: "var(--home-text-muted)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#E5B94B")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--home-text-muted)")}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between pt-6 gap-4"
          style={{ borderTop: "1px solid rgba(201,150,44,0.1)" }}
        >
          <p className="text-xs" style={{ color: "var(--home-text-dim)" }}>
            © 2025 Vilasta. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: "rgba(201,150,44,0.08)",
                  border: "1px solid rgba(201,150,44,0.15)",
                  color: "var(--home-text-muted)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,150,44,0.18)";
                  (e.currentTarget as HTMLElement).style.color = "#E5B94B";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,150,44,0.08)";
                  (e.currentTarget as HTMLElement).style.color = "var(--home-text-muted)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.15)";
                }}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
