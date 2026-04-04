"use client";

import Link from "next/link";
import CourseCard, { type CourseData } from "./CourseCard";
import { ArrowRight, Zap } from "lucide-react";

const courses: CourseData[] = [
  {
    id: "real-estate-fundamentals",
    title: "Real Estate Fundamentals: From Zero to First Property",
    instructor: "Vikram Anand",
    instructorRole: "15-yr Investment Expert",
    rating: 4.9,
    reviews: 3241,
    students: 8500,
    hours: "18h 30m",
    lessons: 64,
    price: "₹1,999",
    originalPrice: "₹7,999",
    category: "Investment",
    tag: "Bestseller",
    tagColor: "linear-gradient(135deg, #C9962C, #E5B94B)",
    gradient: "linear-gradient(135deg, #130933 0%, #1a0a4a 50%, #09031a 100%)",
    level: "Beginner",
  },
  {
    id: "property-law-india",
    title: "Property Law Masterclass: RERA, Contracts & Due Diligence",
    instructor: "Adv. Meena Kapoor",
    instructorRole: "Supreme Court Advocate",
    rating: 4.8,
    reviews: 1876,
    students: 5200,
    hours: "24h 15m",
    lessons: 88,
    price: "₹2,499",
    originalPrice: "₹9,999",
    category: "Law & Compliance",
    tag: "Top Rated",
    tagColor: "rgba(6,182,212,0.8)",
    gradient: "linear-gradient(135deg, #091a33 0%, #0d2a4a 50%, #030d1a 100%)",
    level: "Intermediate",
  },
  {
    id: "commercial-real-estate",
    title: "Commercial Real Estate: Office, Retail & Industrial",
    instructor: "Rajan Sethi",
    instructorRole: "CRE Portfolio Manager",
    rating: 4.7,
    reviews: 984,
    students: 3100,
    hours: "21h 00m",
    lessons: 72,
    price: "₹3,499",
    originalPrice: "₹12,999",
    category: "Commercial",
    gradient: "linear-gradient(135deg, #0a1a33 0%, #1a3050 50%, #050f1a 100%)",
    level: "Intermediate",
  },
  {
    id: "nri-investment-guide",
    title: "NRI Real Estate Investment: Complete Guide 2025",
    instructor: "Priya Nair",
    instructorRole: "NRI Financial Advisor",
    rating: 4.9,
    reviews: 2109,
    students: 6700,
    hours: "15h 45m",
    lessons: 56,
    price: "₹1,799",
    originalPrice: "₹6,999",
    category: "NRI Guide",
    tag: "New",
    tagColor: "rgba(124,58,237,0.85)",
    gradient: "linear-gradient(135deg, #1a0933 0%, #2a1050 50%, #0a0419 100%)",
    level: "Beginner",
  },
  {
    id: "luxury-interior-design",
    title: "Luxury Interior Design for Real Estate Investors",
    instructor: "Shreya Iyer",
    instructorRole: "Principal Designer, Mumbai",
    rating: 4.8,
    reviews: 1543,
    students: 4200,
    hours: "12h 20m",
    lessons: 44,
    price: "₹2,199",
    originalPrice: "₹8,499",
    category: "Interior Design",
    gradient: "linear-gradient(135deg, #2a0a1a 0%, #450d2a 50%, #150510 100%)",
    level: "Intermediate",
  },
  {
    id: "wealth-through-realestate",
    title: "Wealth Building Through Real Estate: Advanced Strategies",
    instructor: "Suresh Malhotra",
    instructorRole: "₹500Cr+ Portfolio Manager",
    rating: 5.0,
    reviews: 876,
    students: 2900,
    hours: "30h 00m",
    lessons: 110,
    price: "₹4,999",
    originalPrice: "₹18,999",
    category: "Investment",
    tag: "Premium",
    tagColor: "linear-gradient(135deg, #7C3AED, #06B6D4)",
    gradient: "linear-gradient(135deg, #0a0a33 0%, #1a0a4a 50%, #040414 100%)",
    level: "Advanced",
  },
];

export default function CoursesGrid() {
  return (
    <section
      id="courses"
      className="py-24 px-6 lg:px-10"
      style={{ background: "var(--academy-bg-2)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3 flex items-center gap-1.5"
              style={{ color: "#A78BFA", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <Zap size={12} />
              Expert Curriculum
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--academy-text)" }}
            >
              Featured
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #7C3AED 0%, #9D5FF0 40%, #06B6D4 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Courses
              </span>
            </h2>
          </div>
          <Link
            href="/academy/courses"
            className="btn-purple-outline px-6 py-3 rounded-xl text-sm flex items-center gap-2 self-start md:self-auto"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            All Courses <ArrowRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
