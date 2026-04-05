import type { Metadata } from "next";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import Link from "next/link";
import { Award, Target, Eye, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Vilasta Real Estate",
  description:
    "Learn about Vilasta's mission to redefine luxury real estate in India with transparency, expertise, and exceptional client service.",
};

const values = [
  {
    icon: Eye,
    title: "Transparency",
    desc: "Complete honesty in every transaction. No hidden fees, no surprises.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "15 years of delivering world-class real estate experiences.",
  },
  {
    icon: Target,
    title: "Precision",
    desc: "Every property is meticulously vetted to match your exact requirements.",
  },
  {
    icon: Heart,
    title: "Care",
    desc: "Your home is your sanctuary — we treat it with the reverence it deserves.",
  },
];

export default function AboutPage() {
  return (
    <main className="home-page">
      <HomeNavbar />

      {/* Hero & Stats Unified Section */}
      <section className="pt-32 pb-24 bg-[#FAF9F6]">
        <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
          
          {/* Top Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
            <div className="flex-1 max-w-2xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
                </div>
                <span className="text-[14px] font-semibold text-[#111827] tracking-widest uppercase">ABOUT US</span>
              </div>
              <h1 className="text-5xl md:text-[64px] lg:text-[72px] font-medium text-[#111827] leading-[1.1] tracking-tight">
                Building dreams, <br/>one home at a time
              </h1>
            </div>
            
            <div className="flex-1 max-w-md pt-2 md:pt-16">
              <p className="text-gray-600 text-[18px] md:text-[20px] leading-relaxed mb-8 font-light">
                We're more than real estate agents — we're your trusted partners, helping you find the right property with confidence and ease.
              </p>
              <Link href="/contact" className="bg-[#111827] text-white px-8 py-3.5 rounded-full text-[15px] font-medium hover:bg-gray-800 transition-colors inline-block shadow-lg">
                Contact us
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
              <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] leading-none">$150M+</h2>
              <h4 className="text-[18px] text-[#111827] font-medium">Properties sold</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                Over $150M in sales, helping clients find homes and investments with ease and confidence.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-8 md:pt-0 md:px-12">
              <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] leading-none">500+</h2>
              <h4 className="text-[18px] text-[#111827] font-medium">Happy clients</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                More than 500 satisfied clients trust us to make their real estate journey smooth and successful.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-8 md:pt-0 md:pl-12">
              <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] leading-none">20+</h2>
              <h4 className="text-[18px] text-[#111827] font-medium">Years of expertise</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                Over 20 years of experience guiding clients with market insight and professional advice.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 lg:px-10" style={{ background: "var(--home-bg)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: "var(--home-gold)" }}
            >
              ✦ What We Stand For
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
            >
              Our Core{" "}
              <span className="gold-text italic">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(201,150,44,0.35)]"
                style={{
                  background: "var(--home-surface)",
                  border: "1px solid var(--home-border)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: "rgba(201,150,44,0.1)",
                    border: "1px solid rgba(201,150,44,0.2)",
                  }}
                >
                  <Icon size={22} style={{ color: "var(--home-gold)" }} strokeWidth={1.5} />
                </div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--home-text-muted)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
}
