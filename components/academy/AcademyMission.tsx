"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function AcademyMission() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const scaleValue = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const smoothScale = useSpring(scaleValue, { stiffness: 100, damping: 30 });
  const scaleValueSmall = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const smoothScaleSmall = useSpring(scaleValueSmall, { stiffness: 100, damping: 30 });

  return (
    <section ref={containerRef} className="py-24 px-6 lg:px-12 bg-[#e7eff2] overflow-hidden">
      <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Image Composition */}
        <div className="relative w-full max-w-[500px] mx-auto lg:mx-0 aspect-[4/5] lg:aspect-[4/4.5] xl:max-w-none xl:w-[90%]">
          {/* Main Image */}
          <motion.div
            style={{ scale: smoothScale }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute top-0 left-0 w-[85%] h-[85%] rounded-[24px] overflow-hidden shadow-lg origin-bottom-left"
          >
            <Image 
              src="/images/Learning_Hero_1.png"
              alt="Real estate training session"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Overlapping Image */}
          <motion.div
            style={{ scale: smoothScaleSmall }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute bottom-0 right-0 w-[65%] h-[45%] rounded-[24px] border-8 md:border-[12px] border-[#e7eff2] overflow-hidden z-10 shadow-2xl origin-top-right"
          >
            <Image 
              src="/images/Learning_Hero_2.png"
              alt="Team discussion"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-[3.25rem] font-semibold text-gray-900 leading-[1.15] tracking-tight mb-6"
          >
            We ensure the best practical learning.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-500 text-lg leading-relaxed mb-12"
          >
            At Vilasta Academy, we believe that education is the foundation for a successful career in real estate. Founded on the principles of accessibility, excellence, and real-world application.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">Our Mission</h3>
              <p className="text-gray-500 leading-relaxed">
                Our mission is to empower individuals across the globe with actionable property selling strategies and market insights.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">Our Vision</h3>
              <p className="text-gray-500 leading-relaxed">
                At Vilasta, our vision is to transform the way people learn real estate, creating top-tier agents everywhere.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link 
              href="/academy/courses" 
              className="inline-flex items-center justify-center bg-[#1e7380] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#155a64] transition-colors shadow-sm hover:shadow-md"
            >
              Join Our Course
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
