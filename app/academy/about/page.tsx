import type { Metadata } from "next";
import Link from "next/link";
import OurTeamSection from "@/components/about/OurTeamSection";
import AcademyFAQ from "@/components/academy/AcademyFAQ";
import AcademyCTA from "@/components/academy/AcademyCTA";

export const metadata: Metadata = {
  title: "About Us | Vilasta Academy",
  description:
    "Learn about Vilasta Academy's mission to redefine luxury real estate in India with transparency, expertise, and exceptional client service.",
};

export default function AcademyAboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero & Stats Unified Section */}
      <section className="pt-32 md:pt-40 pb-24 bg-white">
        <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
          
          {/* Top Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
            <div className="flex-1 max-w-2xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
                </div>
                <span className="text-[14px] font-semibold text-[#111827] tracking-widest uppercase">ABOUT ACADEMY</span>
              </div>
              <h1 className="text-5xl md:text-[64px] lg:text-[72px] font-medium text-[#111827] leading-[1.1] tracking-tight">
                Building India's top <br/>real estate leaders
              </h1>
            </div>
            
            <div className="flex-1 max-w-md pt-2 md:pt-16">
              <p className="text-gray-600 text-[18px] md:text-[20px] leading-relaxed mb-8 font-light">
                We're more than an academy — we're your professional launchpad, equipping you with the exact negotiating, marketing, and legal frameworks used by top-producing brokers.
              </p>
              <Link href="/academy/contact" className="bg-[#1e7380] text-white px-8 py-3.5 rounded-full text-[15px] font-medium hover:bg-[#165a64] transition-colors inline-block shadow-lg">
                Contact Admissions
              </Link>
            </div>
          </div>

          {/* Images Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24 h-[400px] md:h-[600px]">
            <div className="col-span-1 rounded-[32px] overflow-hidden w-full h-full shadow-sm">
              <img src="/Images/Hero.png" alt="Interior Details" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-1 md:col-span-2 rounded-[32px] overflow-hidden w-full h-full shadow-sm">
              <img src="/Images/Apartments.png" alt="Modern House Exterior" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200/60 pb-12">
            
            <div className="flex flex-col gap-4 pt-8 md:pt-0 md:pr-8">
              <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] leading-none">10K+</h2>
              <h4 className="text-[18px] text-[#111827] font-medium">Active Students</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                Over 10,000 driven individuals actively mastering the art of high-ticket real estate sales and closing techniques.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-8 md:pt-0 md:px-12">
              <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] leading-none">200+</h2>
              <h4 className="text-[18px] text-[#111827] font-medium">Hours of Curriculum</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                More than 200 hours of premium, regularly updated curriculum spanning property law, sales, and digital marketing.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-8 md:pt-0 md:pl-12">
              <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] leading-none">98%</h2>
              <h4 className="text-[18px] text-[#111827] font-medium">Placement Rate</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                An industry-leading 98% placement rate for our graduates moving directly into tier-1 brokerages and real estate firms.
              </p>
            </div>

          </div>

        </div>
      </section>
      {/* Our Team Section */}
      <OurTeamSection />

      <AcademyFAQ />
      <AcademyCTA />
    </div>
  );
}
