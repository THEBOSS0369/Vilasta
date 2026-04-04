import type { Metadata } from "next";
import AcademyHero from "@/components/academy/AcademyHero";
import CoursesGrid from "@/components/academy/CoursesGrid";
import InstructorSection from "@/components/academy/InstructorSection";

export const metadata: Metadata = {
  title: "Vilasta Academy | Learn Real Estate. Build Wealth.",
  description:
    "50+ expert-led real estate courses. Learn investment strategies, property law, NRI guidance and more from India's top professionals.",
};

export default function AcademyPage() {
  return (
    <>
      <AcademyHero />
      <CoursesGrid />
      <InstructorSection />

      {/* Stats banner */}
      <section
        className="py-16 px-6 lg:px-10"
        style={{
          background: "var(--academy-bg-2)",
          borderTop: "1px solid rgba(124,58,237,0.1)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: "50+", label: "Expert Courses" },
              { val: "10K+", label: "Active Students" },
              { val: "200+", label: "Hours of Content" },
              { val: "4.9★", label: "Average Rating" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div
                  className="text-3xl md:text-4xl font-bold mb-1"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background:
                      "linear-gradient(135deg, #7C3AED 0%, #9D5FF0 40%, #06B6D4 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {val}
                </div>
                <p
                  className="text-sm"
                  style={{
                    color: "rgba(248,245,255,0.45)",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
