"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function AcademyCTA() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax for the wavy paths
  const pathParallax1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const pathParallax2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const pathParallax3 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  // Reveal animations
  const scaleValue = useTransform(scrollYProgress, [0, 0.4], [0.9, 1]);
  const opacityValue = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const springScale = useSpring(scaleValue, { stiffness: 100, damping: 30 });

  return (
    <section ref={containerRef} className="py-24 bg-white overflow-hidden">
      <motion.div 
        style={{ scale: springScale, opacity: opacityValue }}
        className="max-w-[1600px] mx-auto bg-[#1e7380] rounded-[40px] relative flex flex-col lg:flex-row items-center justify-between px-10 md:px-20 py-16 lg:py-0 min-h-[500px] shadow-[0_40px_100px_-20px_rgba(30,115,128,0.3)] mx-6 lg:mx-12"
      >
        
        {/* Abstract Wavy SVG Background with Parallax */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
          <svg 
            className="absolute -right-[10%] top-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20" 
            viewBox="0 0 800 800" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path style={{ y: pathParallax1 }} d="M 0 400 C 200 200, 400 600, 800 200" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
            <motion.path style={{ y: pathParallax2 }} d="M 0 500 C 200 300, 400 700, 800 300" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
            <motion.path style={{ y: pathParallax3 }} d="M 0 600 C 200 400, 400 800, 800 400" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        </div>

        {/* Content (Left) */}
        <div className="relative z-10 w-full lg:w-1/2 max-w-xl text-center lg:text-left mb-16 lg:mb-0 pt-8 lg:pt-0">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-[60px] font-medium text-white leading-[1.1] tracking-tight mb-12"
          >
            Are you ready to build your legacy?
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link 
              href="/academy/courses" 
              className="group inline-flex items-center justify-center bg-white text-[#1e7380] px-12 py-5 rounded-full font-bold text-[16px] hover:bg-white/95 transition-all shadow-xl active:scale-95"
            >
              Start Learning Now
              <svg className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </motion.div>
        </div>

        {/* Image (Right) */}
        <div className="relative z-10 w-full lg:w-1/2 flex justify-center lg:justify-end items-end h-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 60 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[340px] md:w-[420px] h-[380px] md:h-[480px] rounded-t-full rounded-b-[40px] overflow-hidden border-[12px] border-white/10 shadow-2xl lg:translate-y-12"
          >
            <Image 
              src="/Images/Academy_Cta.webp"
              alt="Real Estate Professional"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e7380]/40 to-transparent"></div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}
