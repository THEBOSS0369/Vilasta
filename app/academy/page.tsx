import type { Metadata } from "next";
import AcademyHero from "@/components/academy/AcademyHero";
import AcademyWhyChooseUs from "@/components/academy/AcademyWhyChooseUs";
import AcademyMission from "@/components/academy/AcademyMission";
import CoursesGrid from "@/components/academy/CoursesGrid";
import AcademyTestimonials from "@/components/academy/AcademyTestimonials";
import AcademyFAQ from "@/components/academy/AcademyFAQ";
import InstructorSection from "@/components/academy/InstructorSection";
import AcademyCTA from "@/components/academy/AcademyCTA";

export const metadata: Metadata = {
  title: "Vilasta Academy | Learn Real Estate. Build Wealth.",
  description:
    "50+ expert-led real estate courses. Learn investment strategies, property law, NRI guidance and more from India's top professionals.",
};

export default function AcademyPage() {
  return (
    <>
      <AcademyHero />
      <AcademyWhyChooseUs />
      <AcademyMission />
      <CoursesGrid />
      <AcademyTestimonials />
      <AcademyFAQ />
      <InstructorSection />
      <AcademyCTA />

      {/* Stats banner */}
      <section className="py-24 px-6 lg:px-12 bg-[#fbf7ef] border-t border-gray-100">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {[
              { val: "50+", label: "Expert Courses" },
              { val: "10K+", label: "Active Students" },
              { val: "200+", label: "Hours of Content" },
              { val: "4.9★", label: "Average Rating" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center flex flex-col gap-2">
                <div className="text-4xl md:text-5xl font-bold text-[#111827] tracking-tight">
                  <span className="text-[#1e7380]">{val.slice(0, -1)}</span>
                  <span className="text-gray-300 ml-0.5">{val.slice(-1)}</span>
                </div>
                <p className="text-gray-400 text-[13px] font-bold tracking-[0.2em] uppercase">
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
