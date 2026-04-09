"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function AcademyVideoSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const scaleValue = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const springScale = useSpring(scaleValue, { stiffness: 100, damping: 30 });
  const opacityValue = useTransform(scrollYProgress, [0, 0.5], [0.3, 1]);

  return (
    <section ref={containerRef} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        <motion.div 
          style={{ scale: springScale, opacity: opacityValue }}
          className="relative w-full h-[500px] md:h-[650px] rounded-[40px] overflow-hidden shadow-2xl border-[8px] border-[#f2f7f8]"
        >
          {/* Background Image/Placeholder for Video */}
          <img 
            src="/images/Academy_Hero_3.webp" 
            alt="Academy Masterclass Preview" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 group cursor-pointer transition-colors hover:bg-black/40">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-2xl relative z-10"
            >
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-[#1e7380] border-b-[12px] border-b-transparent ml-2" />
            </motion.div>
            
            {/* Ripple Effect Animation */}
            <div className="absolute w-24 h-24 rounded-full border-2 border-white/50 animate-ping opacity-75" />
          </div>
          
          {/* Subtle dark gradient overlay at the bottom for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20 z-10 max-w-2xl">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl md:text-[48px] font-bold text-white mb-6 tracking-tight leading-tight"
            >
              Experience the masterclass <br/>from your own home.
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[16px] md:text-[18px] text-gray-200 leading-relaxed font-light max-w-xl opacity-90"
            >
              Take a walk through our offline campus and see how our instructors transform complex market data into actionable wealth-building strategies.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
