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
      className="py-24 px-6 lg:px-12 bg-[#FDFBF7]"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[#227878] text-[13px] font-bold tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-2">
            <Award size={14} />
            World-Class Faculty
          </p>
          <h2 className="text-[40px] md:text-[56px] font-bold text-[#111827] leading-[1.1] tracking-tight">
            Learn from <span className="text-[#227878]">The Best</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((inst) => (
            <div
              key={inst.id}
              className="bg-white rounded-[32px] p-8 flex flex-col items-center text-center gap-6 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(34,120,120,0.06)] border border-gray-100 group hover:-translate-y-2"
            >
              {/* Avatar Avatar Container */}
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold relative shadow-inner"
                style={{
                  background: inst.gradient,
                  color: "#fff",
                }}
              >
                {inst.initials}
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                  <Award size={14} className="text-[#227878]" />
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2">
                <h3 className="text-[20px] font-bold text-[#111827]">
                  {inst.name}
                </h3>
                <p className="text-[#227878] text-[13px] font-semibold tracking-wider uppercase">
                  {inst.role}
                </p>
                <p className="text-gray-400 text-[14px] font-light leading-relaxed px-2">
                  {inst.expertise}
                </p>
              </div>

              {/* Stats Bar */}
              <div className="w-full grid grid-cols-3 gap-2 pt-6 border-t border-gray-50 mt-2">
                {[
                  { Icon: BookOpen, val: inst.courses, label: "Courses" },
                  { Icon: Users, val: `${(inst.students / 1000).toFixed(1)}k`, label: "Students" },
                  { Icon: Star, val: inst.rating, label: "Rating" },
                ].map(({ Icon, val, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1">
                    <Icon size={14} className="text-gray-300" />
                    <span className="text-[15px] font-bold text-[#111827]">
                      {val}
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-tighter">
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
