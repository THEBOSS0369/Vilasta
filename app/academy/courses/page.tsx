import type { Metadata } from "next";
import Link from "next/link";
import CourseCard, { type CourseData } from "@/components/academy/CourseCard";
import { Filter, SlidersHorizontal } from "lucide-react";

export const metadata: Metadata = {
  title: "All Courses | Vilasta Academy",
  description:
    "Browse all real estate courses on Vilasta Academy. Filter by category, level, and price to find the perfect course for your learning journey.",
};

const allCourses: CourseData[] = [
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
  {
    id: "property-management",
    title: "Property Management Essentials for Landlords",
    instructor: "Anil Sharma",
    instructorRole: "Property Management Consultant",
    rating: 4.6,
    reviews: 721,
    students: 2400,
    hours: "10h 30m",
    lessons: 38,
    price: "₹1,499",
    originalPrice: "₹5,999",
    category: "Property Management",
    gradient: "linear-gradient(135deg, #0a2a1a 0%, #0d3a20 50%, #040f09 100%)",
    level: "Beginner",
  },
  {
    id: "rental-yield-maximizer",
    title: "Maximize Rental Yield: Advanced Landlord Strategies",
    instructor: "Kavya Reddy",
    instructorRole: "Rental Yield Specialist",
    rating: 4.7,
    reviews: 532,
    students: 1800,
    hours: "8h 45m",
    lessons: 32,
    price: "₹1,299",
    originalPrice: "₹4,999",
    category: "Investment",
    gradient: "linear-gradient(135deg, #1a0a2a 0%, #2a0a40 50%, #0a0415 100%)",
    level: "Intermediate",
  },
  {
    id: "real-estate-taxation",
    title: "Real Estate Taxation & Tax Saving Strategies",
    instructor: "CA Rohit Gupta",
    instructorRole: "Chartered Accountant, 12 yrs",
    rating: 4.8,
    reviews: 1102,
    students: 3900,
    hours: "14h 15m",
    lessons: 52,
    price: "₹1,899",
    originalPrice: "₹7,499",
    category: "Law & Compliance",
    gradient: "linear-gradient(135deg, #0a1533 0%, #101f4a 50%, #04091a 100%)",
    level: "Intermediate",
  },
];

const categories = [
  "All",
  "Investment",
  "Law & Compliance",
  "Commercial",
  "NRI Guide",
  "Interior Design",
  "Property Management",
];

export default function CoursesPage() {
  return (
    <div style={{ background: "var(--academy-bg)" }}>
      {/* Page Header */}
      <section
        className="relative pt-32 pb-16 px-6 lg:px-10 overflow-hidden"
        style={{ borderBottom: "1px solid rgba(124,58,237,0.1)" }}
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.15) 0%, transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#A78BFA", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Vilasta Academy
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--academy-text)" }}
          >
            All{" "}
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
          </h1>
          <p
            className="text-lg max-w-2xl"
            style={{ color: "rgba(248,245,255,0.5)", fontFamily: "'Inter', sans-serif" }}
          >
            {allCourses.length} expert-led courses to accelerate your real estate journey
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div
        className="sticky top-20 z-40 px-6 lg:px-10 py-4"
        style={{
          background: "rgba(9,3,26,0.9)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(124,58,237,0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">
          <div
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-xl"
            style={{
              background: "rgba(124,58,237,0.08)",
              border: "1px solid rgba(124,58,237,0.2)",
              color: "#A78BFA",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            <Filter size={13} />
            Filter
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200"
              style={{
                background: cat === "All" ? "rgba(124,58,237,0.2)" : "rgba(124,58,237,0.05)",
                border: `1px solid ${cat === "All" ? "rgba(124,58,237,0.4)" : "rgba(124,58,237,0.12)"}`,
                color: cat === "All" ? "#A78BFA" : "rgba(248,245,255,0.5)",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {cat}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 text-sm" style={{ color: "rgba(248,245,255,0.4)" }}>
            <SlidersHorizontal size={13} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Sort: Popular</span>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <section className="py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
