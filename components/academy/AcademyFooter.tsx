"use client";

import Link from "next/link";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Share2,
  Rss,
  ArrowRight,
} from "lucide-react";

const footerLinks = {
  Academy: [
    { label: "All Courses", href: "/academy/courses" },
    { label: "Instructors", href: "/academy/instructors" },
    { label: "Community", href: "/academy/community" },
    { label: "Certifications", href: "/academy/certifications" },
  ],
  Learn: [
    { label: "Investment Basics", href: "/academy/courses?category=investment" },
    { label: "Property Law", href: "/academy/courses?category=law" },
    { label: "NRI Guide", href: "/academy/courses?category=nri" },
    { label: "Interior Design", href: "/academy/courses?category=interior" },
  ],
  Support: [
    { label: "Help Center", href: "/academy/help" },
    { label: "Pricing", href: "/academy/pricing" },
    { label: "Refund Policy", href: "/academy/refunds" },
    { label: "Contact Us", href: "/academy/contact" },
  ],
};

const socials = [
  { Icon: Globe, href: "#", label: "Website" },
  { Icon: MessageCircle, href: "#", label: "Community" },
  { Icon: Share2, href: "#", label: "Share" },
  { Icon: Rss, href: "#", label: "Blog" },
];

export default function AcademyFooter() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "var(--academy-bg)",
        borderTop: "1px solid rgba(124,58,237,0.12)",
      }}
    >
      {/* Top gradient line */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), rgba(6,182,212,0.4), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-8">
        {/* Newsletter */}
        <div
          className="rounded-2xl p-8 md:p-10 mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{
            background: "var(--academy-surface)",
            border: "1px solid rgba(124,58,237,0.2)",
          }}
        >
          <div>
            <h3
              className="text-2xl font-bold mb-2"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: "var(--academy-text)",
              }}
            >
              Never Miss a New Course
            </h3>
            <p
              className="text-sm"
              style={{ color: "rgba(248,245,255,0.5)", fontFamily: "'Inter', sans-serif" }}
            >
              Get updates on new courses, live sessions and early-bird offers.
            </p>
          </div>
          <div className="flex w-full md:w-auto gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-4 py-3 rounded-xl text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(124,58,237,0.2)",
                color: "var(--academy-text)",
                fontFamily: "'Inter', sans-serif",
              }}
            />
            <button
              className="btn-purple px-5 py-3 text-sm rounded-xl flex items-center gap-1.5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Subscribe <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/academy" className="flex items-center gap-2.5 mb-5">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7C3AED, #06B6D4)" }}
              >
                <GraduationCap size={14} color="#fff" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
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
                  className="text-[9px] tracking-[0.18em] uppercase"
                  style={{ color: "rgba(167, 139, 250, 0.6)" }}
                >
                  Academy
                </span>
              </div>
            </Link>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{
                color: "rgba(248,245,255,0.45)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              India's #1 real estate learning platform. Expert-led courses that transform careers and build generational wealth.
            </p>
            <div className="flex flex-col gap-2">
              {[
                { Icon: MapPin, val: "DLF Cyber City, Gurugram, India" },
                { Icon: Phone, val: "+91 98765 43200" },
                { Icon: Mail, val: "academy@vilasta.in" },
              ].map(({ Icon, val }) => (
                <span
                  key={val}
                  className="flex items-center gap-2 text-xs"
                  style={{ color: "rgba(248,245,255,0.3)" }}
                >
                  <Icon size={11} style={{ color: "#7C3AED" }} />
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
                style={{
                  color: "#7C3AED",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {heading}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm transition-colors duration-200"
                      style={{
                        color: "rgba(248,245,255,0.45)",
                        fontFamily: "'Inter', sans-serif",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#A78BFA")}
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "rgba(248,245,255,0.45)")
                      }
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
          style={{ borderTop: "1px solid rgba(124,58,237,0.1)" }}
        >
          <p
            className="text-xs"
            style={{
              color: "rgba(248,245,255,0.25)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            © 2025 Vilasta Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: "rgba(124,58,237,0.08)",
                  border: "1px solid rgba(124,58,237,0.15)",
                  color: "rgba(248,245,255,0.4)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.2)";
                  (e.currentTarget as HTMLElement).style.color = "#A78BFA";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.08)";
                  (e.currentTarget as HTMLElement).style.color = "rgba(248,245,255,0.4)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.15)";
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
