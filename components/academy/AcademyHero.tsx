"use client";

import { useRef } from "react";
import { Play, Star } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Link from "next/link";

export default function AcademyHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLElement>(null);
  
  // Apple-style scroll reveal for the large hero image
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "center center"], // Animates as it enters the viewport
  });

  // Scale from 0.8 to 1 and fade in
  const scaleValue = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityValue = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  
  // Apply smooth spring physics
  const scale = useSpring(scaleValue, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const opacity = useSpring(opacityValue, { stiffness: 100, damping: 30 });

  const logos = ['COURSERA', 'LOGITECH G', 'TRUSTPILOT', 'COURSERA', 'ÛDEMY', 'TEACH:ABLE'];

  return (
    <div ref={containerRef} className="overflow-hidden">
      {/* SECTION 1: Light Area (Text & Testimonials) */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-24 bg-white">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex flex-col items-center">
          
          {/* Text Area Container (Anchor for Testimonials) */}
          <div className="relative text-center flex flex-col items-center z-10 w-full max-w-4xl mb-12">
            
            {/* Floating Testimonials - Hidden on mobile, visible on desktop */}
            <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
              {/* Card 1: Top Left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{ delay: 0.5, y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
                className="absolute -left-40 top-0 flex flex-col items-center gap-2 pointer-events-auto"
              >
                <div className="bg-white px-5 py-1 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.06)] border border-gray-100/50 relative rotate-3 transition-transform hover:rotate-0 cursor-default">
                  <p className="text-[14px] font-medium text-[#111827]">"Best marketing training!"</p>
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-gray-100/50 rotate-45"></div>
                </div>
                <div className="w-14 h-14 bg-[#9bc8db] rounded-full border-2 border-white shadow-lg overflow-hidden">
                  <img src="https://untitledui.com/images/avatars/transparent/zaid-schwartz" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Card 2: Bottom Left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, 12, 0] }}
                transition={{ delay: 0.7, y: { repeat: Infinity, duration: 5, ease: "easeInOut" } }}
                className="absolute -left-40 bottom-10 flex flex-col items-center gap-2 pointer-events-auto"
              >
                <div className="bg-white px-5 py-3 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.06)] border border-gray-100/50 relative -rotate-6 transition-transform hover:rotate-0 cursor-default">
                  <p className="text-[14px] font-medium text-[#111827]">"Course is amazing!"</p>
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-gray-100/50 rotate-45"></div>
                </div>
                <div className="w-14 h-14 bg-[#faaab6] rounded-full border-2 border-white shadow-lg overflow-hidden">
                  <img src="https://untitledui.com/images/avatars/transparent/owen-harding" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Card 3: Top Right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                transition={{ delay: 0.6, y: { repeat: Infinity, duration: 4.5, ease: "easeInOut" } }}
                className="absolute -right-40 top-5 flex flex-col items-center gap-2 pointer-events-auto"
              >
                <div className="bg-white px-2 py-1 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.06)] border border-gray-100/50 relative -rotate-3 transition-transform hover:rotate-0 cursor-default">
                  <p className="text-[14px] font-medium text-[#111827]">"Unmatched value here."</p>
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-gray-100/50 rotate-45"></div>
                </div>
                <div className="w-14 h-14 bg-[#e0ac80] rounded-full border-2 border-white shadow-lg overflow-hidden">
                  <img src="https://untitledui.com/images/avatars/transparent/lyle-kauffman" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Card 4: Bottom Right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, 15, 0] }}
                transition={{ delay: 0.8, y: { repeat: Infinity, duration: 6, ease: "easeInOut" } }}
                className="absolute -right-40 bottom-15 flex flex-col items-center gap-2 pointer-events-auto"
              >
                <div className="bg-white px-4 py-3 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.06)] border border-gray-100/50 relative rotate-6 transition-transform hover:rotate-0 cursor-default">
                  <p className="text-[14px] font-medium text-[#111827]">"Learned so much!"</p>
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-gray-100/50 rotate-45"></div>
                </div>
                <div className="w-14 h-14 rounded-full border-2 border-white bg-yellow-500 shadow-lg overflow-hidden">
                  <img src="https://untitledui.com/images/avatars/transparent/ashwin-santiago" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>

            {/* Headline - Exactly 7 Words */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[36px] sm:text-[44px] md:text-[64px] font-bold tracking-tight text-[#111827] leading-[1.1] mb-6 max-w-4xl relative z-20 px-2 sm:px-0"
            >
              Master <span className="text-[#1e7380]">Real Estate Sales</span> <br className="hidden sm:block"/> and Build Wealth
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 text-[16px] sm:text-lg md:text-[20px] font-light max-w-3xl leading-relaxed mb-8 relative z-20 px-4 sm:px-0"
            >
              Learn high-ticket negotiation and elite sales strategies to dominate the real estate market from India's top-performing brokers.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 relative z-20 w-full sm:w-auto px-4 sm:px-0"
            >
              <Link href="/academy/courses" className="w-full sm:w-auto bg-[#1e7380] hover:bg-[#165a64] text-white px-8 sm:px-10 py-3.5 sm:py-3 rounded-full text-[15px] font-semibold transition-all shadow-lg shadow-teal-500/10 active:scale-[0.98]">
                Explore Courses
              </Link>
              <Link href="/academy/contact" className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#e0eaee] text-black hover:bg-teal-50 px-8 sm:px-10 py-3.5 sm:py-3 rounded-full text-[15px] font-semibold transition-all active:scale-[0.98]">
                {/* <div className="w-6 h-6 rounded-full border border-[#1e7380] flex items-center justify-center">
                  <Play size={10} fill="currentColor" className="ml-0.5" />
                </div> */}
                Contact Us Now
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Full-Width Visual Section (Deep Teal) */}
      <section ref={visualRef} className="bg-[#1e7380] py-20 px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          {/* Main Visual Container */}
          <motion.div 
            style={{ scale, opacity }}
            className="relative w-full max-w-6xl mx-auto mb-16 md:mb-20 overflow-hidden rounded-[20px] md:rounded-[32px] shadow-[0_40px_100px_rgba(0,0,0,0.5)] transform-gpu"
          >
            <div className="relative aspect-[4/5] sm:aspect-[4/3] md:aspect-[21/10] bg-black">
              <img 
                src="/images/Academy_Hero_3.webp" 
                alt="Academy Masterclass" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 md:h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>

              {/* Text Overlay for Offline Campus */}
              <div className="absolute bottom-6 left-5 right-5 md:bottom-16 md:left-16 md:right-auto z-10 max-w-2xl text-left">
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-2xl sm:text-3xl md:text-[40px] font-medium text-white mb-2 md:mb-4 tracking-tight leading-tight drop-shadow-lg"
                >
                  Experience elite in-person training.
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-[16px] md:text-[18px] text-gray-200 leading-relaxed font-light max-w-xl opacity-95 drop-shadow-md"
                >
                  Step inside our state-of-the-art offline campus. See firsthand how our industry-leading instructors transform raw ambition into actionable, high-ticket real estate closing strategies.
                </motion.p>
              </div>
            </div>
          </motion.div>

          {/* Infinite Scrolling Logo Slider (Left to Right) */}
          <div className="relative w-full overflow-hidden mask-fade-edges">
            <motion.div 
              className="flex items-center gap-20 whitespace-nowrap"
              animate={{ x: ["-100%", "0%"] }}
              transition={{ 
                duration: 25, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {/* Double up the list for infinite animation */}
              {[...logos, ...logos, ...logos].map((logo, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-white/40 text-[20px] md:text-[24px] font-black tracking-tighter uppercase italic hover:text-white/60 transition-colors cursor-default">
                    {logo === 'TRUSTPILOT' ? (
                      <span className="flex items-center gap-1.5">
                        <Star size={18} fill="currentColor" /> {logo}
                      </span>
                    ) : logo}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Global Mask effects for smooth infinite scrolling fade at edges */}
        <style jsx>{`
          .mask-fade-edges {
            mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          }
        `}</style>
      </section>
    </div>
  );
}
