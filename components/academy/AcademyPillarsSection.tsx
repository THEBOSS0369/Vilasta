"use client";

import React from "react";
import { BookOpen, Users, Compass, Globe, Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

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
        
        {/* Header Block with Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24 items-start">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-6xl font-medium text-[#111827] tracking-tight leading-[1.1]"
          >
            Our Four Pillars <br className="hidden md:block"/> Of Success.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start md:mt-2"
          >
            <p className="text-gray-500 text-[16px] md:text-[18px] leading-relaxed max-w-[95%] font-light">
              At <span className="font-bold text-[#1e7380]">Vilasta Academy</span>, we follow a rigorous, 360-degree approach that ensures our graduates don't just learn real estate — they dominate the luxury market.
            </p>
          </motion.div>
        </div>

        {/* Pillars Grid with Staggered Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="border border-gray-100/80 rounded-[40px] p-10 md:p-14 flex flex-col items-start transition-all duration-500 hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] bg-[#fcfcfc] group"
            >
              <div className="w-[64px] h-[64px] rounded-[20px] bg-[#f2f7f8] border border-gray-100/50 flex items-center justify-center text-[#1e7380] mb-14 group-hover:bg-[#1e7380] group-hover:text-white transition-all duration-500 shadow-sm shadow-[#1e7380]/5">
                <pillar.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-[28px] md:text-[32px] font-medium text-[#111827] tracking-tight mb-4 group-hover:text-[#1e7380] transition-colors duration-300">
                {pillar.title}
              </h3>
              <p className="text-gray-500 text-[16px] md:text-[18px] leading-relaxed max-w-[95%] font-light opacity-90 transition-opacity group-hover:opacity-100">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
