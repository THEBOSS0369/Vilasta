"use client";

import { useRef } from "react";
import { Play } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AcademyHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Scroll-based scaling for the image card
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scale from 0.7 (approx previous 5xl width) to 1 (full 1600px width) as we scroll
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.7, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

  return (
    <section ref={containerRef} className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden bg-[#FDFBF7]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        


        {/* Headline - Updated to 56px per user request */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[40px] md:text-[56px] font-bold tracking-tight text-[#111827] leading-[1.1] mb-8 max-w-5xl"
        >
          Build a <span className="text-[#227878]">₹1 cr coaching business</span> using AI even with zero followers
        </motion.h1>

        {/* Subtitle - Updated to 20px per user request */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-lg md:text-[20px] font-light max-w-3xl leading-relaxed mb-12"
        >
          Join Rahul's masterclass to launch and scale your coaching business with AI, no audience, and no tech skills needed.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-24"
        >
          <button className="w-full sm:w-auto bg-[#227878] hover:bg-[#1a5d5d] text-white px-10 py-4 rounded-full text-[16px] font-semibold transition-all shadow-lg shadow-teal-900/10 active:scale-[0.98]">
            Book now
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#227878] text-[#227878] hover:bg-teal-50 px-10 py-4 rounded-full text-[16px] font-semibold transition-all active:scale-[0.98]">
            <div className="w-6 h-6 rounded-full border border-[#227878] flex items-center justify-center">
              <Play size={10} fill="currentColor" className="ml-0.5" />
            </div>
            Watch the intro
          </button>
        </motion.div>

        {/* Hero Visual Container with Scroll Scaling */}
        <motion.div 
          style={{ scale, opacity }}
          className="relative w-full"
        >
          <div className="bg-white p-3 rounded-[44px] shadow-[0_45px_90px_rgba(34,120,120,0.12)] border border-gray-100/50">
            <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[36px] overflow-hidden bg-[#E6F0F0]">
              
              {/* Overlapping Avatars inside image */}
              <div className="absolute top-8 left-8 z-20 flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-11 h-11 rounded-full border-2 border-white overflow-hidden shadow-md">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>

              {/* Main Instructor Image - Updated to user provided URL */}
              <img 
                src="https://framerusercontent.com/images/dMeuBameXsoi2ab6R6K60DXaMN8.png?scale-down-to=2048&width=2568&height=2184" 
                alt="Academy Masterclass" 
                className="w-full h-full object-cover object-center transform transition-transform duration-1000"
              />

              {/* Subtle Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#227878]/10 to-transparent"></div>
            </div>
          </div>
          
          {/* Enhanced background decoration */}
          <div className="absolute -z-10 -top-16 -right-16 w-64 h-64 bg-teal-100/40 rounded-full blur-[100px]"></div>
          <div className="absolute -z-10 -bottom-16 -left-16 w-80 h-80 bg-teal-50/60 rounded-full blur-[120px]"></div>
        </motion.div>

      </div>
    </section>
  );
}
