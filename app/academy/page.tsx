import type { Metadata } from "next";
import AcademyHero from "@/components/academy/AcademyHero";
import AcademyWhyChooseUs from "@/components/academy/AcademyWhyChooseUs";
import AcademyPillarsSection from "@/components/academy/AcademyPillarsSection";
import AcademyMission from "@/components/academy/AcademyMission";
import CoursesGrid from "@/components/academy/CoursesGrid";
import AcademyVideoSection from "@/components/academy/AcademyVideoSection";
import AcademyTestimonials from "@/components/academy/AcademyTestimonials";
import AcademyFAQ from "@/components/academy/AcademyFAQ";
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
      <AcademyPillarsSection />
      <AcademyMission />
      <CoursesGrid />
      <AcademyVideoSection />
      <AcademyTestimonials />
      <AcademyFAQ />
      <AcademyCTA />
    </>
  );
}
