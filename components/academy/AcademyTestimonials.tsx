"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 36, filter: "blur(4px)" }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function AcademyTestimonials() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#edf3f5] overflow-hidden">
      <div className="max-w-[1600px] mx-auto">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="text-4xl md:text-5xl lg:text-[48px] font-medium text-gray-900 mb-4 tracking-tight leading-[1.1]"
          >
            What our students say.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.12 }}
            className="text-gray-500 text-lg md:text-[20px] font-light"
          >
            Our learners come from diverse backgrounds, businesses, and corners of the country.
          </motion.p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[520px]">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: EASE }}
            className="relative w-full h-[400px] lg:h-full rounded-[32px] overflow-hidden shadow-sm"
          >
            <Image
              src="/Images/Academy_Student_1.webp"
              alt="Happy student"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>

          {/* Center Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.15 }}
            className="bg-[#1e7380] text-white p-10 md:p-14 rounded-[32px] flex flex-col justify-between h-auto lg:h-full shadow-2xl relative overflow-hidden group"
          >
            {/* Quote Icon Decal */}
            <div className="absolute top-10 right-10 opacity-10 group-hover:rotate-12 transition-transform duration-700">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="white"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01705V13.5C9.01705 10.4624 11.4795 8 14.517 8H15.017V5H14.517C9.82263 5 6.01705 8.80558 6.01705 13.5V16C6.01705 18.7614 8.25563 21 11.017 21H14.017Z" /></svg>
            </div>

            <p className="text-xl md:text-[24px] leading-[1.6] font-medium opacity-90 mb-12 text-white/95 tracking-tight relative z-10">
              &ldquo;I enrolled in a few courses on Vilasta Academy to brush up on my sales skills, and the results have been incredible. The exact frameworks are thorough, the instructors are knowledgeable market leaders, and the offline flexibility allowed me to network at my own pace.&rdquo;
            </p>

            <div className="flex items-center gap-5 mt-auto relative z-10">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/20 shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Author thumbnail"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="text-[18px] font-bold text-white tracking-wide">Arjun Verma</h4>
                <p className="text-[14px] text-white/70 font-light">Luxury Property Consultant</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: EASE, delay: 0.2 }}
            className="relative w-full h-[400px] lg:h-full rounded-[32px] overflow-hidden shadow-sm"
          >
            <Image
              src="/Images/Academy_Student_2.webp"
              alt="Happy student"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
