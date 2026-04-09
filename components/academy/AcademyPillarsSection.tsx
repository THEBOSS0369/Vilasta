"use client";

import React from "react";
import { BookOpen, Users, Compass, Globe } from "lucide-react";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const pillars = [
  {
    icon: BookOpen,
    title: "Currated Curriculum",
    desc: "Over 50+ masterclasses designed to transform a novice into a high-producin real estate professional in under 12 weeks.",
  },
  {
    icon: Users,
    title: "Elite Mastermind Groups",
    desc: "Gain lifelong access to an invite-only network of students, alumni, and top investors across the globe to build your deals.",
  },
  {
    icon: Compass,
    title: "Personalized Coaching",
    desc: "Weekly breakout sessions with veteran mentors to audit your negotiating tactics and refine your lead-gen systems.",
  },
  {
    icon: Globe,
    title: "International Standards",
    desc: "Learn from global frameworks and adapt them to Indian market realities, ensuring you always stay three steps ahead.",
  },
];

export default function AcademyPillarsSection() {
  return (
    <section id="pillars" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">

        {/* Header Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24 items-start">
          <motion.h2
            initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="text-5xl md:text-6xl font-medium text-[#111827] tracking-tight leading-[1.1]"
          >
            Our Four Pillars <br className="hidden md:block" />Of Success.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.15 }}
            className="flex items-start md:mt-2"
          >
            <p className="text-gray-500 text-[16px] md:text-[18px] leading-relaxed max-w-[95%] font-light">
              At <span className="font-bold text-[#1e7380]">Vilasta Academy</span>, we follow a rigorous, 360-degree approach that ensures our graduates don&apos;t just learn real estate — they dominate the luxury market.
            </p>
          </motion.div>
        </div>

        {/* Pillars Grid — staggered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: EASE, delay: i * 0.1 }}
              className="border border-gray-300 rounded-[32px] p-8 md:p-10 flex flex-col items-start transition-shadow duration-300 hover:shadow-sm bg-white"
            >
              <div className="w-[52px] h-[52px] rounded-full bg-[#f2f7f8] border border-gray-200 flex items-center justify-center text-[#1e7380] mb-12">
                <pillar.icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="text-[26px] font-medium text-[#111827] tracking-tight mb-3">
                {pillar.title}
              </h3>
              <p className="text-gray-500 text-[15px] leading-relaxed max-w-[90%]">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
