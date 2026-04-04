"use client";

import { Award, Star, BookOpen, Users } from "lucide-react";

const instructors = [
  {
    id: "vikram-anand",
    name: "Vikram Anand",
    role: "Senior Investment Strategist",
    expertise: "Residential & Commercial Investment",
    courses: 8,
    students: 14200,
    rating: 4.9,
    initials: "VA",
    gradient: "linear-gradient(135deg, #7C3AED, #9D5FF0)",
  },
  {
    id: "adv-meena-kapoor",
    name: "Adv. Meena Kapoor",
    role: "Supreme Court Advocate",
    expertise: "Property Law & RERA Compliance",
    courses: 5,
    students: 9800,
    rating: 4.8,
    initials: "MK",
    gradient: "linear-gradient(135deg, #06B6D4, #0891B2)",
  },
  {
    id: "rajan-sethi",
    name: "Rajan Sethi",
    role: "CRE Portfolio Manager",
    expertise: "Commercial Real Estate",
    courses: 6,
    students: 7500,
    rating: 4.7,
    initials: "RS",
    gradient: "linear-gradient(135deg, #9D5FF0, #06B6D4)",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    role: "NRI Financial Advisor",
    expertise: "NRI Investments & Compliance",
    courses: 4,
    students: 11000,
    rating: 4.9,
    initials: "PN",
    gradient: "linear-gradient(135deg, #C9962C, #E5B94B)",
  },
];

export default function InstructorSection() {
  return (
    <section
      id="instructors"
      className="py-24 px-6 lg:px-10"
      style={{ background: "var(--academy-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3 flex items-center justify-center gap-1.5"
            style={{ color: "#A78BFA", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Award size={12} />
            World-Class Faculty
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--academy-text)" }}
          >
            Learn From{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              The Best
            </span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((inst) => (
            <div
              key={inst.id}
              className="rounded-2xl p-6 flex flex-col items-center text-center gap-4 transition-all duration-300 group"
              style={{
                background: "var(--academy-surface)",
                border: "1px solid var(--academy-border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.45)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 12px 40px rgba(0,0,0,0.4), 0 0 20px rgba(124,58,237,0.08)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.2)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-xl font-bold relative"
                style={{
                  background: inst.gradient,
                  color: "#fff",
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: `0 0 30px rgba(124,58,237,0.3)`,
                }}
              >
                {inst.initials}
                <div
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "#1a0a2e", border: "2px solid var(--academy-surface)" }}
                >
                  <Award size={10} style={{ color: "#A78BFA" }} />
                </div>
              </div>

              {/* Info */}
              <div>
                <h3
                  className="font-bold text-base mb-0.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--academy-text)" }}
                >
                  {inst.name}
                </h3>
                <p
                  className="text-xs mb-1"
                  style={{ color: "#A78BFA", fontFamily: "'Inter', sans-serif" }}
                >
                  {inst.role}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "rgba(248,245,255,0.4)", fontFamily: "'Inter', sans-serif" }}
                >
                  {inst.expertise}
                </p>
              </div>

              {/* Stats */}
              <div
                className="w-full grid grid-cols-3 gap-2 pt-3"
                style={{ borderTop: "1px solid var(--academy-border)" }}
              >
                {[
                  { Icon: BookOpen, val: inst.courses, label: "Courses" },
                  { Icon: Users, val: `${(inst.students / 1000).toFixed(1)}k`, label: "Students" },
                  { Icon: Star, val: inst.rating, label: "Rating" },
                ].map(({ Icon, val, label }) => (
                  <div key={label} className="flex flex-col items-center gap-0.5">
                    <Icon size={11} style={{ color: "#A78BFA" }} />
                    <span
                      className="text-sm font-bold"
                      style={{ color: "var(--academy-text)", fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {val}
                    </span>
                    <span
                      className="text-[10px]"
                      style={{ color: "rgba(248,245,255,0.35)" }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
