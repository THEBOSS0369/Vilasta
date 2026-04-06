"use client";

import { useRef } from "react";
import { Play } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function AcademyHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Scroll-based scaling for the image card
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scale from 0.7 to 1 as we scroll more slowly through the hero
  const scaleValue = useTransform(scrollYProgress, [0, 1], [0.7, 0.9]);
  const scale = useSpring(scaleValue, { stiffness: 90, damping: 20 });
  const opacity = 1; // Removed scroll-based opacity to prevent dullness on load

  return (
    <section ref={containerRef} className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#fbf7ef]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        


        {/* Headline - Updated to Real Estate Sales focus */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[40px] md:text-[56px] font-bold tracking-tight text-[#111827] leading-[1.1] mb-6 max-w-5xl"
        >
          Master the Science of <span className="text-[#1e7380]">Real Estate Sales</span> <br/> & Build Your Empire
        </motion.h1>

        {/* Subtitle - More concise Brokerage/Sales focus */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-lg md:text-[20px] font-light max-w-3xl leading-relaxed mb-8"
        >
          Master high-ticket negotiation, lead generation, and the elite sales strategies to dominate the real estate market from India's top-performing brokers.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-1"
        >
          <button className="w-full sm:w-auto bg-[#1e7380] hover:bg-[#165a64] text-white px-8 py-3 rounded-full text-[15px] font-semibold transition-all shadow-lg shadow-teal-500/10 active:scale-[0.98]">
            Explore Courses
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-[#1e7380] text-[#1e7380] hover:bg-teal-50 px-8 py-3 rounded-full text-[15px] font-semibold transition-all active:scale-[0.98]">
            <div className="w-6 h-6 rounded-full border border-[#1e7380] flex items-center justify-center">
              <Play size={10} fill="currentColor" className="ml-0.5" />
            </div>
            Watch Preview
          </button>
        </motion.div>

        {/* Hero Visual Container with Scroll Scaling */}
        <motion.div 
          style={{ scale, opacity }}
          className="relative w-full"
        >
          <div className="bg-white p-3 rounded-[44px] shadow-[0_45px_90px_rgba(34,120,120,0.12)] border border-gray-100/50">
            {/* Aspect ratio updated to match 2568/2184 approx (1.17/1) */}
            <div className="relative aspect-[16/14] md:aspect-[25/14] rounded-[36px] bg-white overflow-hidden">
              
              {/* Overlapping Avatars inside image */}
              <div className="absolute top-8 left-8 z-20 flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-11 h-11 rounded-full border-2 border-white overflow-hidden shadow-md">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>

              {/* Main Instructor Image - Updated to local public path */}
              <img 
                src="/images/Academy_Hero.png" 
                alt="Academy Masterclass" 
                className="w-full h-full object-cover object-center "
              />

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
