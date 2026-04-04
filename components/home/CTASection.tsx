"use client";

import Link from "next/link";
import { GraduationCap, BookOpen, TrendingUp, ArrowRight, Star } from "lucide-react";

const features = [
  { icon: BookOpen, label: "50+ Expert-Led Courses" },
  { icon: TrendingUp, label: "Live Market Masterclasses" },
  { icon: GraduationCap, label: "Industry Certifications" },
  { icon: Star, label: "Community of 10,000+ Learners" },
];

export default function CTASection() {
  return (
    <section
      id="academy-cta"
      className="py-24 px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "var(--home-bg)" }}
    >
      {/* Background gradient */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-8"
          style={{
            background: "rgba(124,58,237,0.1)",
            border: "1px solid rgba(124,58,237,0.25)",
            color: "#A78BFA",
          }}
        >
          <GraduationCap size={13} />
          Vilasta Academy
        </div>

        <h2
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
        >
          Learn Real Estate.
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #9D5FF0 40%, #06B6D4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontStyle: "italic",
            }}
          >
            Build Wealth.
          </span>
        </h2>

        <p
          className="text-lg max-w-2xl mx-auto mb-10"
          style={{ color: "var(--home-text-muted)", lineHeight: 1.75 }}
        >
          Join thousands of students mastering real estate investment, property
          law, interior design, and wealth-building strategies through Vilasta's
          world-class online academy.
        </p>

        {/* Features list */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm"
              style={{
                background: "var(--home-surface)",
                border: "1px solid rgba(124,58,237,0.2)",
                color: "rgba(248,245,255,0.75)",
              }}
            >
              <Icon size={14} style={{ color: "#A78BFA" }} />
              {label}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/academy"
            id="join-academy-cta-btn"
            className="btn-purple px-10 py-4 text-base rounded-xl flex items-center gap-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Join Academy Free
            <ArrowRight size={17} />
          </Link>
          <Link
            href="/academy/courses"
            className="btn-purple-outline px-8 py-4 text-base rounded-xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Browse Courses
          </Link>
        </div>

        <p
          className="mt-5 text-xs"
          style={{ color: "var(--home-text-dim)" }}
        >
          No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
