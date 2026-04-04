"use client";

import Link from "next/link";
import { Search, BookOpen, Flame, Clock, ArrowRight, Sparkles } from "lucide-react";

const categories = [
  "All Courses",
  "Investment",
  "Law & Compliance",
  "Property Management",
  "Interior Design",
  "NRI Guide",
  "Commercial",
];

export default function AcademyHero() {
  return (
    <section
      id="academy-hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--academy-bg)" }}
    >
      {/* Background layers */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% -5%, rgba(124,58,237,0.2) 0%, transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 40% at 80% 30%, rgba(6,182,212,0.08) 0%, transparent 60%)",
        }}
      />

      {/* Floating blobs */}
      <div
        aria-hidden
        className="absolute top-1/3 left-10 w-72 h-72 rounded-full pointer-events-none animate-float"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full pointer-events-none animate-float"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
          filter: "blur(50px)",
          animationDelay: "2s",
        }}
      />

      {/* Grid overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase mb-8 animate-fade-in"
          style={{
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.3)",
            color: "#A78BFA",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          <Sparkles size={12} />
          India's #1 Real Estate Learning Platform
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 animate-fade-in-up"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--academy-text)" }}
        >
          Master Real Estate.
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #9D5FF0 40%, #06B6D4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Build Wealth.
          </span>
        </h1>

        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-12 animate-fade-in-up animate-delay-200"
          style={{
            color: "rgba(248,245,255,0.6)",
            lineHeight: 1.8,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Expert-led courses on investment, property law, management & wealth
          creation. Learn from India's top real estate professionals.
        </p>

        {/* Search */}
        <div
          className="max-w-2xl mx-auto rounded-2xl p-2.5 flex gap-3 mb-8 animate-fade-in-up animate-delay-300"
          style={{
            background: "rgba(19,9,51,0.8)",
            border: "1px solid rgba(124,58,237,0.25)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="flex-1 flex items-center gap-3 px-4">
            <Search size={17} style={{ color: "var(--academy-purple-light)" }} />
            <input
              type="text"
              placeholder="Search for a course, topic or skill..."
              className="flex-1 bg-transparent text-sm outline-none"
              style={{ color: "var(--academy-text)", fontFamily: "'Inter', sans-serif" }}
            />
          </div>
          <button
            id="academy-search-btn"
            className="btn-purple px-6 py-3 text-sm rounded-xl flex items-center gap-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Search size={15} />
            Search
          </button>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-14 animate-fade-in-up animate-delay-400">
          {categories.map((cat, i) => (
            <Link
              key={cat}
              href={`/academy/courses?category=${cat.toLowerCase().replace(/ /g, "-")}`}
              className="px-4 py-2 rounded-full text-xs font-medium transition-all duration-200"
              style={{
                background: i === 0 ? "rgba(124,58,237,0.25)" : "rgba(124,58,237,0.06)",
                border: `1px solid ${i === 0 ? "rgba(124,58,237,0.5)" : "rgba(124,58,237,0.15)"}`,
                color: i === 0 ? "#A78BFA" : "rgba(248,245,255,0.55)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.2)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.4)";
                (e.currentTarget as HTMLElement).style.color = "#A78BFA";
              }}
              onMouseLeave={(e) => {
                if (i !== 0) {
                  (e.currentTarget as HTMLElement).style.background = "rgba(124,58,237,0.06)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.15)";
                  (e.currentTarget as HTMLElement).style.color = "rgba(248,245,255,0.55)";
                }
              }}
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Quick stats */}
        <div className="flex items-center justify-center gap-10 animate-fade-in-up animate-delay-500">
          {[
            { icon: BookOpen, val: "50+", label: "Courses" },
            { icon: Flame, val: "10K+", label: "Students" },
            { icon: Clock, val: "200+", label: "Hours of Content" },
          ].map(({ icon: Icon, val, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon size={17} style={{ color: "#A78BFA" }} />
              <div
                className="text-2xl font-bold"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "var(--academy-text)",
                }}
              >
                {val}
              </div>
              <div
                className="text-xs"
                style={{ color: "rgba(248,245,255,0.5)", fontFamily: "'Inter', sans-serif" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animate-delay-600"
        style={{ color: "rgba(124,58,237,0.5)" }}
      >
        <span
          className="text-[10px] tracking-widest uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Explore
        </span>
        <div
          className="w-px h-8 animate-pulse"
          style={{ background: "rgba(124,58,237,0.4)" }}
        />
      </div>
    </section>
  );
}
