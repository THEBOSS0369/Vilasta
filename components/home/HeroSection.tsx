"use client";

import Link from "next/link";
import { Search, MapPin, Home, Building2, ArrowRight } from "lucide-react";

const propertyTypes = ["All", "Villas", "Apartments", "Penthouses", "Commercial"];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--home-bg)" }}
    >
      {/* Background layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% -5%, rgba(201,150,44,0.13) 0%, transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-80 pointer-events-none"
        style={{
          background: "linear-gradient(to top, var(--home-bg) 0%, transparent 100%)",
        }}
      />

      {/* Floating orbs */}
      <div
        aria-hidden
        className="absolute top-1/4 left-16 w-64 h-64 rounded-full pointer-events-none animate-float"
        style={{
          background: "radial-gradient(circle, rgba(201,150,44,0.07) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-1/4 right-16 w-96 h-96 rounded-full pointer-events-none animate-float"
        style={{
          background: "radial-gradient(circle, rgba(201,150,44,0.05) 0%, transparent 70%)",
          filter: "blur(40px)",
          animationDelay: "1.8s",
        }}
      />

      {/* Grid overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,150,44,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,150,44,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-8 animate-fade-in"
          style={{
            background: "rgba(201,150,44,0.1)",
            border: "1px solid rgba(201,150,44,0.25)",
            color: "var(--home-gold-light)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          Premier Real Estate in India
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 animate-fade-in-up"
          style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
        >
          Find Your
          <br />
          <span className="gold-text italic">Dream Home.</span>
        </h1>

        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-12 animate-fade-in-up animate-delay-200"
          style={{ color: "var(--home-text-muted)", lineHeight: 1.75 }}
        >
          Discover exclusive luxury properties curated by India's most trusted
          real estate experts. Unparalleled service, exceptional living.
        </p>

        {/* Search Bar */}
        <div
          className="max-w-3xl mx-auto rounded-2xl p-3 flex flex-col md:flex-row gap-3 animate-fade-in-up animate-delay-300"
          style={{
            background: "rgba(17, 24, 39, 0.75)",
            border: "1px solid rgba(201,150,44,0.2)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="flex-1 flex items-center gap-3 px-4">
            <MapPin size={18} style={{ color: "var(--home-gold)" }} />
            <input
              type="text"
              placeholder="City, locality or project name..."
              className="flex-1 bg-transparent text-sm outline-none"
              style={{
                color: "var(--home-text)",
                fontFamily: "'Inter', sans-serif",
              }}
            />
          </div>
          <div
            className="hidden md:block w-px self-stretch"
            style={{ background: "rgba(201,150,44,0.15)" }}
          />
          <select
            className="flex-1 bg-transparent text-sm outline-none px-4 cursor-pointer"
            style={{ color: "var(--home-text-muted)" }}
          >
            {propertyTypes.map((t) => (
              <option
                key={t}
                value={t.toLowerCase()}
                style={{ background: "var(--home-surface)" }}
              >
                {t}
              </option>
            ))}
          </select>
          <button
            id="hero-search-btn"
            className="btn-gold px-7 py-3.5 text-sm rounded-xl flex items-center gap-2 whitespace-nowrap"
          >
            <Search size={16} />
            Search
          </button>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-10 mt-14 animate-fade-in-up animate-delay-400">
          {[
            { icon: Home, val: "2,400+", label: "Properties" },
            { icon: Building2, val: "48", label: "Cities" },
            { icon: MapPin, val: "12K+", label: "Happy Clients" },
          ].map(({ icon: Icon, val, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon size={18} style={{ color: "var(--home-gold)" }} />
              <div
                className="text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
              >
                {val}
              </div>
              <div className="text-xs" style={{ color: "var(--home-text-muted)" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animate-delay-600"
        style={{ color: "rgba(201,150,44,0.5)" }}
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <div
          className="w-px h-8 animate-pulse"
          style={{ background: "rgba(201,150,44,0.4)" }}
        />
      </div>
    </section>
  );
}
