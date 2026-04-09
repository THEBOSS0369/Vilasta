"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue, animate } from "framer-motion";
import AcademyTeamSection from "@/components/academy/AcademyTeamSection";
import AcademyFAQ from "@/components/academy/AcademyFAQ";
import AcademyCTA from "@/components/academy/AcademyCTA";

const AnimatedNumber = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(v) {
        node.textContent = Math.round(v).toLocaleString() + suffix;
      },
    });

    return () => controls.stop();
  }, [value, suffix]);

  return <span ref={nodeRef}>0{suffix}</span>;
};

export default function AcademyAboutClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax and Scaling
  const scaleValue = useTransform(scrollYProgress, [0, 0.4], [0.9, 1]);
  const smoothScale = useSpring(scaleValue, { stiffness: 100, damping: 30 });
  
  const yParallax1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yParallax2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const smoothY1 = useSpring(yParallax1, { stiffness: 100, damping: 30 });
  const smoothY2 = useSpring(yParallax2, { stiffness: 100, damping: 30 });

  return (
    <div ref={containerRef} className="bg-white min-h-screen overflow-hidden">
      {/* Hero & Stats Unified Section */}
      <section className="pt-32 md:pt-40 pb-24 bg-white relative">
        <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
          
          {/* Top Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-10 mb-20">
            <div className="flex-1 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2 mb-6"
              >
                <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
                </div>
                <span className="text-[14px] font-bold text-[#111827] tracking-widest uppercase">ABOUT VILASTA ACADEMY</span>
              </motion.div>
              
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  className="text-[40px] sm:text-5xl md:text-[64px] lg:text-[72px] font-medium text-[#111827] leading-[1.05] tracking-tight"
                >
                  Empowering the next <br className="hidden sm:block" />generation of leaders.
                </motion.h1>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="flex-1 max-w-md pt-0 md:pt-16"
            >
              <p className="text-gray-500 text-[18px] md:text-[20px] leading-relaxed mb-10 font-light">
                We're more than an academy — we're your professional launchpad. We equip you with the exact negotiating, marketing, and legal frameworks used by top-producing brokers in India's luxury market.
              </p>
              <Link href="/academy/contact" className="group bg-[#1e7380] text-white px-10 py-4 rounded-full text-[16px] font-bold hover:bg-[#165a64] transition-all inline-flex items-center gap-2 shadow-2xl shadow-teal-900/10 active:scale-95">
                Contact Admissions
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </motion.div>
          </div>

          {/* Images Row with Enhanced Scroll Scaling & Parallax */}
          <div className="grid grid-cols-3 md:grid-cols-3 gap-1 md:gap-8 mb-20 md:mb-36 h-[250px] sm:h-[450px] md:h-[700px]">
            <motion.div 
              style={{ scale: smoothScale, y: smoothY1 }}
              className="col-span-1 rounded-[14px] overflow-hidden w-full h-full shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] relative border border-gray-100"
            >
              <img src="https://framerusercontent.com/images/NF52iQ1h9pFkfBs6EWMTTUTBoU.jpg?scale-down-to=1024&width=3648&height=5472" alt="Training Session" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </motion.div>
            <motion.div 
              style={{ scale: smoothScale, y: smoothY2 }}
              className="col-span-2 md:col-span-2 rounded-[14px] overflow-hidden w-full h-full shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] relative border border-gray-100"
            >
              <img src="https://framerusercontent.com/images/hfhQ9zuTHLTOsYEuVgV8nrmdAQ.jpg?scale-down-to=2048&width=4240&height=2832" alt="Collaborative Learning" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </motion.div>
          </div>

          {/* Stats Row with Reveal & Counters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-400/50  pb-16">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 pt-8 pb-10 md:pt-0 md:pb-0 md:pr-12"
            >
              <h2 className="text-[48px] sm:text-6xl md:text-[80px] font-semibold text-[#1e7380] leading-none tracking-tighter">
                <AnimatedNumber value={10000} suffix="+" />
              </h2>
              <h4 className="text-[16px] md:text-[20px] text-[#111827] font-semibold uppercase tracking-wider">Active Students</h4>
              <p className="text-gray-500 text-[14px] md:text-[16px] leading-relaxed font-light opacity-80">
                Over 10,000 driven individuals actively mastering the art of high-ticket real estate sales and closing techniques across India.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 pt-10 pb-10 md:pt-0 md:pb-0 md:px-14"
            >
              <h2 className="text-[48px] sm:text-6xl md:text-[80px] font-semibold text-[#1e7380] leading-none tracking-tighter">
                <AnimatedNumber value={200} suffix="+" />
              </h2>
              <h4 className="text-[16px] md:text-[20px] text-[#111827] font-semibold uppercase tracking-wider">Course Modules</h4>
              <p className="text-gray-500 text-[14px] md:text-[16px] leading-relaxed font-light opacity-80">
                More than 200 hours of premium curriculum spanning property law, lead generation, and elite marketing strategies.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 pt-10 md:pt-0 md:pl-12"
            >
              <h2 className="text-[48px] sm:text-6xl md:text-[80px] font-semibold text-[#1e7380] leading-none tracking-tighter">
                <AnimatedNumber value={98} suffix="%" />
              </h2>
              <h4 className="text-[16px] md:text-[20px] text-[#111827] font-semibold uppercase tracking-wider">Success Rate</h4>
              <p className="text-gray-500 text-[14px] md:text-[16px] leading-relaxed font-light opacity-80">
                An industry-leading success rate for our graduates transitioning directly into high-producing independent brokerages.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* Academy Specific Team Section */}
      <AcademyTeamSection />

      <AcademyFAQ />
      <AcademyCTA />
    </div>
  );
}
