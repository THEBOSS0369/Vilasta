"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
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

export default function AcademyMission() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#edf3f5] overflow-hidden">
      <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Left Side: Image Composition */}
        <div className="relative w-full max-w-[500px] mx-auto lg:mx-0 aspect-[4/5] lg:aspect-[4/4.5] xl:max-w-none xl:w-[90%]">
          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: EASE }}
            className="absolute top-0 left-0 w-[85%] h-[85%] rounded-[24px] overflow-hidden shadow-lg origin-bottom-left"
          >
            <Image
              src="/Images/Learning_Hero_1.webp"
              alt="Real estate training session"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Overlapping Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: EASE, delay: 0.2 }}
            className="absolute bottom-0 right-0 w-[65%] h-[45%] rounded-[24px] overflow-hidden z-10 shadow-2xl origin-top-right"
          >
            <Image
              src="/Images/Learning_Hero_2.webp"
              alt="Team discussion"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center">
          <FadeUp delay={0}>
            <h2 className="text-4xl md:text-5xl lg:text-[3.25rem] font-medium text-gray-900 leading-[1.15] tracking-tight mb-6">
              We ensure the best practical learning.
            </h2>
          </FadeUp>

          <FadeUp delay={0.12}>
            <p className="text-gray-500 text-lg leading-relaxed mb-12">
              At Vilasta Academy, we believe that education is the foundation for a successful career in real estate. Founded on the principles of accessibility, excellence, and real-world application.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12">
            <FadeUp delay={0.22}>
              <h3 className="text-2xl font-medium text-gray-900 mb-3 tracking-tight">Our Mission</h3>
              <p className="text-gray-500 leading-relaxed">
                Our mission is to empower individuals across the globe with actionable property selling strategies and market insights.
              </p>
            </FadeUp>

            <FadeUp delay={0.32}>
              <h3 className="text-2xl font-medium text-gray-900 mb-3 tracking-tight">Our Vision</h3>
              <p className="text-gray-500 leading-relaxed">
                At Vilasta, our vision is to transform the way people learn real estate, creating top-tier agents everywhere.
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.42}>
            <Link
              href="/academy/courses"
              className="inline-flex items-center justify-center bg-[#1e7380] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#155a64] transition-colors shadow-sm hover:shadow-md"
            >
              Join Our Course
            </Link>
          </FadeUp>
        </div>

      </div>
    </section>
  );
}
