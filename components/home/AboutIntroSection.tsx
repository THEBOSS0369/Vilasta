"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

// ── Shared easing ──
const EASE = [0.16, 1, 0.3, 1] as const;

// ── Animated count-up number ──
function CountUp({
  target,
  suffix = "",
  duration = 1.8,
  inView,
}: {
  target: number;
  suffix?: string;
  duration?: number;
  inView: boolean;
}) {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v).toString()),
    });
    return controls.stop;
  }, [inView, target, duration]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

// ── Reusable scroll-triggered fade+slide ──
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
  const inView = useInView(ref, { once: true, amount: 0.25 });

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

// ── Achievement card ──
function AchievementCard({
  target,
  suffix,
  label,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      className="bg-[#f5f5f5] rounded-[32px] py-16 lg:py-24 flex flex-col items-center justify-center"
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.97 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      <h3 className="text-7xl lg:text-[84px] font-medium text-[#111827] mb-3 tracking-tight">
        <CountUp target={target} suffix={suffix} inView={inView} />
      </h3>
      <p className="text-[15px] font-medium text-gray-500">{label}</p>
    </motion.div>
  );
}

// ── Main Section ──
export default function AboutIntroSection() {
  return (
    <section className="pt-24 pb-20 bg-white relative">
      <div className="max-w-[1240px] w-full px-6 lg:px-10 mx-auto text-center flex flex-col items-center">

        {/* Pill */}
        <FadeUp className="mb-14">
          <div className="bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5 flex items-center gap-2.5 shadow-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500"></div>
            <span className="text-[13px] text-gray-600 font-medium tracking-tight">Who we are?</span>
          </div>
        </FadeUp>

        {/* Headline */}
        <FadeUp delay={0.1}>
          <h2 className="text-3xl md:text-[44px] lg:text-[50px] xl:text-[56px] leading-[1.3] md:leading-[1.12] tracking-tight mb-12 w-full mx-auto text-center md:flex md:flex-col md:items-center md:justify-center">
            <span className="inline md:block md:whitespace-nowrap">
              <span className="text-[#a1a1aa] font-medium">We are a team of passionate experts </span>
              <span className="text-[#111827] font-medium">creating </span>
            </span>
            <span className="inline md:block md:whitespace-nowrap">
              <span className="text-[#111827] font-medium">thoughtful, sustainable, and inspiring spaces. </span>
            </span>
            <span className="inline md:block md:whitespace-nowrap">
              <span className="text-[#111827] font-medium">from search to settlement, </span>
              <span className="text-[#a1a1aa] font-medium">we work with purpose </span>
            </span>
            <span className="inline md:block md:whitespace-nowrap">
              <span className="text-[#a1a1aa] font-medium">and precision to bring </span>
              <span className="text-[#111827] font-medium">your dream house to life.</span>
            </span>
          </h2>
        </FadeUp>

        {/* Thumbnails — staggered */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-5 md:gap-6 mt-4 w-full px-4 lg:px-0">
          {[
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
          ].map((src, i) => (
            <FadeUp key={src} delay={0.15 + i * 0.1} className="w-full md:w-[220px]">
              <div className="w-full aspect-[16/9] md:aspect-auto md:h-[120px] rounded-[24px] overflow-hidden shadow-sm">
                <img src={src} alt="Property" className="w-full h-full object-cover" />
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Our Achievements Separator */}
      <FadeUp className="w-full max-w-[1200px] px-6 lg:px-10 mx-auto flex items-center justify-center mt-32 mb-24 md:mb-32">
        <div className="w-1.5 h-1.5 bg-[#111827]"></div>
        <div className="flex-1 h-[1px] bg-gray-200 mx-5"></div>
        <span className="text-[14px] font-medium text-[#111827] px-4 tracking-tight">Our Achievements</span>
        <div className="flex-1 h-[1px] bg-gray-200 mx-5"></div>
        <div className="w-1.5 h-1.5 bg-[#111827]"></div>
      </FadeUp>

      {/* Achievement Cards with count-up */}
      <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 w-full mx-auto">
          <AchievementCard target={500} suffix="+" label="Homes Sold"          delay={0} />
          <AchievementCard target={10}  suffix="+" label="Years Experience"    delay={0.1} />
          <AchievementCard target={98}  suffix="%" label="Client Satisfaction" delay={0.2} />
          <AchievementCard target={100} suffix="+" label="Projects Completed"  delay={0.3} />
        </div>
      </div>
    </section>
  );
}
