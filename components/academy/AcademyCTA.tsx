import React from "react";
import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";

export default function AcademyCTA() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-[1600px] mx-auto bg-[#1e7380] rounded-[32px] md:rounded-[48px] relative overflow-hidden flex flex-col lg:flex-row items-center justify-between px-10 md:px-20 py-16 lg:py-0 min-h-[460px]">
        
        {/* Abstract Wavy SVG Background */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
          <svg 
            className="absolute -right-[10%] top-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20" 
            viewBox="0 0 800 800" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M 0 400 C 200 200, 400 600, 800 200" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 0 500 C 200 300, 400 700, 800 300" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 0 600 C 200 400, 400 800, 800 400" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        </div>

        {/* Content (Left) */}
        <div className="relative z-10 w-full lg:w-1/2 max-w-xl text-center lg:text-left mb-16 lg:mb-0 pt-8 lg:pt-0">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] tracking-tight mb-10"
          >
            Are you ready to start your course?
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Link 
              href="/academy/courses" 
              className="inline-flex items-center justify-center bg-[#b8e0a3] text-[#111827] px-10 py-4 rounded-full font-semibold text-[15px] hover:bg-[#a5cf8f] transition-colors shadow-lg active:scale-95"
            >
              Browse All Courses
            </Link>
          </motion.div>
        </div>

        {/* Image (Right) */}
        <div className="relative z-10 w-full lg:w-1/2 flex justify-center lg:justify-end items-end h-full">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-[320px] md:w-[400px] h-[360px] md:h-[450px] rounded-t-full rounded-b-[32px] overflow-hidden border-8 border-white/10 shadow-2xl lg:translate-y-8"
          >
            <Image 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Real Estate Professional"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
