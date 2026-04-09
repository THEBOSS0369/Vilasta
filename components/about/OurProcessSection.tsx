"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function FadeUp({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 36, filter: "blur(4px)" }
      }
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const steps = [
  {
    id: "01",
    title: "Discover",
    description: "We start by understanding your goals and lifestyle, then curate properties that match.",
    image: "https://framerusercontent.com/images/k1BVwa7P0UUIAQeaPYJTCqXdg.jpg?scale-down-to=2048&width=3000&height=3000"
  },
  {
    id: "02",
    title: "Experience",
    description: "Guided viewings and expert insights help you explore the best options with confidence.",
    image: "https://framerusercontent.com/images/RAuf1jBXohHeeGGCq1Q6SRRB0iw.jpg?scale-down-to=2048&width=3840&height=3840"
  },
  {
    id: "03",
    title: "Secure",
    description: "From negotiation to closing, we ensure a seamless, stress-free transaction.",
    image: "https://framerusercontent.com/images/py0QAvqxLnHGBd5SX4zTyrvKzcU.jpg?scale-down-to=2048&width=3990&height=3990"
  }
];

export default function OurProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Only start the timer once the section is scrolled into view
  const sectionRef = useRef<HTMLElement>(null);
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!sectionInView) return; // don't start until section is in view
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeStep, isPaused, sectionInView]);

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

          {/* Left Column (Content & Steps) */}
          <div className="w-full lg:w-5/12 flex flex-col pt-4">

            {/* Label pill */}
            <FadeUp delay={0}>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                </div>
                <span className="text-[14px] font-semibold text-[#111827] tracking-widest uppercase mb-0">OUR PROCESS</span>
              </div>
            </FadeUp>

            {/* Heading */}
            <FadeUp delay={0.1}>
              <h2 className="text-4xl md:text-[56px] font-medium text-[#111827] mb-6 leading-[1.1] tracking-tight">
                Simple steps to your <br />dream home
              </h2>
            </FadeUp>

            {/* Subtext */}
            <FadeUp delay={0.2}>
              <p className="text-gray-500 text-[18px] md:text-[20px] max-w-xl leading-relaxed font-light mb-16">
                We make buying, selling, or investing in property effortless. Here's how we guide you every step of the way.
              </p>
            </FadeUp>

            {/* Interactive Steps List — stagger each step */}
            <div
              className="flex flex-col gap-8 mb-16 relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="absolute left-[18px] top-[40px] bottom-[40px] w-[1px] bg-gray-200 z-0 hidden md:block" />

              {steps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <FadeUp key={step.id} delay={0.25 + index * 0.1}>
                    <div
                      onMouseEnter={() => setActiveStep(index)}
                      className={`flex gap-6 md:gap-10 cursor-pointer transition-all duration-300 relative bg-white z-10 pb-4 ${isActive ? "opacity-100" : "opacity-40 hover:opacity-60"}`}
                    >
                      <div className="text-[28px] md:text-[32px] font-medium text-[#111827] bg-white pr-2 py-1 leading-none">
                        {step.id}.
                      </div>
                      <div className="flex flex-col pt-1">
                        <h3 className="text-[28px] md:text-[32px] font-medium text-[#111827] mb-0 leading-none">
                          {step.title}
                        </h3>
                        <div className="mt-4">
                          <p className="text-gray-500 text-[16px] md:text-[18px] leading-relaxed max-w-md font-normal pb-2">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeUp>
                );
              })}
            </div>

            {/* CTA Button */}
            <FadeUp delay={0.55}>
              <div>
                <Link
                  href="/contact"
                  className="bg-[#111827] text-white px-8 py-3.5 rounded-full text-[15px] font-medium hover:bg-gray-800 transition-colors inline-block shadow-lg"
                >
                  Start your journey
                </Link>
              </div>
            </FadeUp>

          </div>

          {/* Right Column (Dynamic Image) — scale + blur reveal */}
          <FadeUp className="w-full lg:w-7/12" delay={0.15}>
            <div className="w-full h-[500px] lg:h-[750px] rounded-[32px] overflow-hidden relative shadow-lg">
              {steps.map((step, index) => (
                <img
                  key={step.id}
                  src={step.image}
                  alt={step.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${activeStep === index ? "opacity-100 z-10" : "opacity-0 z-0"}`}
                />
              ))}
            </div>
          </FadeUp>

        </div>
      </div>
    </section>
  );
}
