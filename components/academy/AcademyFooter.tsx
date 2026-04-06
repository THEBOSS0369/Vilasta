"use client";

import Link from "next/link";
import {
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
    { label: "Contact Us", href: "/contact" },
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
      className="relative overflow-hidden bg-[#FDFBF7]"
      style={{
        borderTop: "1px solid #E5E7EB",
      }}
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 pt-20 pb-10">
        
        {/* Newsletter Section */}
        <div className="bg-white rounded-[32px] p-8 md:p-12 mb-20 flex flex-col lg:flex-row items-center justify-between gap-10 border border-gray-100 shadow-sm">
          <div className="max-w-xl text-center lg:text-left">
            <h3 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4 tracking-tight">
              Master your future with <span className="text-[#227878]">Vilasta</span>
            </h3>
            <p className="text-gray-500 text-lg font-light">
              Join 10,000+ students and get the latest course updates, live session alerts, and exclusive early-bird offers delivered to your inbox.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full sm:w-80 px-6 py-4 rounded-full text-[15px] outline-none bg-gray-50 border border-transparent focus:bg-white focus:border-[#227878] transition-all font-light"
            />
            <button className="bg-[#227878] hover:bg-[#1a5d5d] text-white px-8 py-4 rounded-full text-[15px] font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-teal-900/10 active:scale-95">
              Subscribe Now <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Main Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-[#111827] tracking-tight">Vilasta</span>
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#227878] mt-1">ACADEMY</span>
            </Link>
            <p className="text-gray-500 text-[15px] leading-relaxed font-light">
              India's premier real estate learning ecosystem. We bridge the gap between theory and practical wealth creation through expert-led mentorship.
            </p>
            <div className="flex flex-col gap-4 pt-2">
              {[
                { Icon: MapPin, val: "Cyber City, Phase 3, Gurugram" },
                { Icon: Phone, val: "+91 98765 43210" },
                { Icon: Mail, val: "hello@vilasta.academy" },
              ].map(({ Icon, val }) => (
                <div key={val} className="flex items-center gap-3 text-[14px] text-gray-600 font-light">
                  <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-[#227878]">
                    <Icon size={14} />
                  </div>
                  {val}
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="lg:pl-8">
              <h4 className="text-[13px] font-bold tracking-widest uppercase text-[#111827] mb-8">
                {heading}
              </h4>
              <ul className="flex flex-col gap-4">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[15px] text-gray-500 hover:text-[#227878] transition-colors font-light"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[13px] text-gray-400 font-light">
            © 2025 Vilasta Real Estate Academy. Designed for the builders of tomorrow.
          </p>
          <div className="flex items-center gap-4">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#227878] hover:text-white hover:border-[#227878] transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
