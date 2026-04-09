"use client";

import Link from "next/link";
import { motion } from "framer-motion";

// Shared Apple-style easing — matches the rest of the homepage
const EASE = [0.16, 1, 0.3, 1] as const;

// Reusable scroll-triggered fade + slide + blur (same as AboutIntroSection)
function FadeUp({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function CTASection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">

        {/* Full Width Banner — scales + blurs in as the container */}
        <motion.div
          className="w-full rounded-[32px] overflow-hidden relative shadow-md h-[400px] md:h-[480px] flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: EASE, delay: 0 }}
        >
          <img
            src="/Images/Contact_Apartment.webp"
            alt="Ready to find your dream home"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark Overlay for readability */}
          <div className="absolute inset-0 bg-black/20" />

          <div className="relative z-10 text-center w-full max-w-4xl px-6 flex flex-col items-center">

            {/* Heading — cascades in first */}
            <FadeUp delay={0.15}>
              <h2 className="text-4xl md:text-[56px] font-semibold text-white mb-6 tracking-tight leading-[1.1]">
                Ready to find your dream home?
              </h2>
            </FadeUp>

            {/* Subtext — follows heading */}
            <FadeUp delay={0.28}>
              <p className="text-white text-[16px] md:text-[18px] mb-10 leading-relaxed font-normal max-w-2xl">
                Whether you&apos;re buying, selling, or investing, our team is here to guide you every step of the way. Let&apos;s make your next move simple and successful.
              </p>
            </FadeUp>

            {/* CTA Button — arrives last */}
            <FadeUp delay={0.42}>
              <Link
                href="/contact"
                className="bg-white text-[#111827] px-8 py-3.5 rounded-full text-[16px] font-medium hover:bg-gray-100 transition-colors shadow-lg"
              >
                Schedule a consultation
              </Link>
            </FadeUp>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
