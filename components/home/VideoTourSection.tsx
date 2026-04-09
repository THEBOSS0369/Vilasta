"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function VideoTourSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        <motion.div
          ref={sectionRef}
          className="relative w-full h-[500px] md:h-[600px] rounded-[32px] overflow-hidden shadow-sm"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <img 
            src="/Images/Apartments.webp" 
            alt="Vilasta Apartments" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
          
          {/* Text content — slides up once the image fadesin */}
          <motion.div
            className="absolute bottom-10 left-6 right-6 md:left-16 md:bottom-16 md:right-auto z-10 max-w-2xl text-left px-0"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          >
            <h3 className="text-3xl md:text-[42px] font-medium text-white mb-4 tracking-tight leading-tight">
              Get to Know Vilasta?
            </h3>
            <p className="text-[15px] md:text-[16px] text-gray-200 leading-relaxed font-light max-w-xl">
              Vilasta is a premium real estate brand that blends modern design <br className="hidden md:block"/> with seamless experiences. We help you.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
