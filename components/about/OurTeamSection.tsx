"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function FadeUp({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 36, filter: "blur(4px)" }
      }
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const teamMembers = [
  {
    id: 1,
    name: "Sanjay Sharma",
    title: "Founder & Lead Consultant",
    description: "With over 20 years in real estate, Sanjay specializes in luxury homes and investments, helping clients make smart property decisions.",
    image: "https://framerusercontent.com/images/ySy6aS5uM73dYJiJehkEpy1uCow.png?scale-down-to=1024&width=1000&height=1429"
  },
  {
    id: 2,
    name: "Priya Kapoor",
    title: "Senior Property Advisor",
    description: "Expert in residential sales, Priya is known for personalized service and matching families with their dream homes.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Rajesh Gupta",
    title: "Investment Specialist",
    description: "Focused on high-return opportunities, Rajesh provides insights into market trends and portfolio growth.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Anjali Mehta",
    title: "Client Relations Manager",
    description: "Ensures every client receives clear communication, seamless support, and a stress-free experience.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function OurTeamSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">

        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
          <div className="flex-1 max-w-2xl">
            <FadeUp delay={0}>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                </div>
                <span className="text-[14px] font-semibold text-[#111827] tracking-widest uppercase">OUR TEAM</span>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="text-4xl md:text-[52px] lg:text-[60px] font-medium text-[#111827] leading-[1.1] tracking-tight">
                Dedicated experts,<br />working for you
              </h2>
            </FadeUp>
          </div>

          <FadeUp className="flex-1 max-w-md pt-2 md:pt-14 text-left" delay={0.2}>
            <p className="text-gray-600 text-[18px] md:text-[20px] leading-relaxed mb-4 font-light">
              Behind every successful property journey is a team of professionals committed to guiding you with trust, expertise, and care.
            </p>
          </FadeUp>
        </div>

        {/* Team Grid — each card staggers in */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member, i) => (
            <FadeUp key={member.id} delay={0.1 + i * 0.1}>
              <div className="flex flex-col group cursor-pointer">
                <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden mb-6 bg-gray-100 shadow-sm relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="text-[22px] font-medium text-[#111827] mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-500 text-[16px] font-light">
                  {member.title}
                </p>
                {/* Expandable Description purely via CSS Hover */}
                <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-300 ease-in-out group-hover:max-h-[150px] group-hover:opacity-100 group-hover:mt-3">
                  <p className="text-gray-500 text-[15px] leading-relaxed font-light">
                    {member.description}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

      </div>
    </section>
  );
}
