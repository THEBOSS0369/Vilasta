"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

// ── Animated count-up (identical to AboutIntroSection) ──
function CountUp({
  target,
  prefix = "",
  suffix = "",
  duration = 1.8,
  inView,
}: {
  target: number;
  prefix?: string;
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
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

// ── Individual stat card with its own scroll trigger ──
function StatCard({
  prefix = "",
  target,
  suffix = "",
  label,
  description,
  className = "",
}: {
  prefix?: string;
  target: number;
  suffix?: string;
  label: string;
  description: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col gap-4 ${className}`}
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 30, filter: "blur(4px)" }
      }
      transition={{ duration: 0.85, ease: EASE }}
    >
      <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] leading-none">
        <CountUp prefix={prefix} target={target} suffix={suffix} inView={inView} />
      </h2>
      <h4 className="text-[18px] text-[#111827] font-medium">{label}</h4>
      <p className="text-gray-500 text-[15px] leading-relaxed font-light">{description}</p>
    </motion.div>
  );
}

export default function AboutStatsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-400/50 pb-12">

      <StatCard
        prefix="₹"
        target={1200}
        suffix=" Cr+"
        label="Properties sold"
        description="Over ₹1200 Crore in sales, helping clients find homes and investments with ease and confidence."
        className="pt-8 pb-10 md:pt-0 md:pb-0 md:pr-8"
      />

      <StatCard
        target={500}
        suffix="+"
        label="Happy clients"
        description="More than 500 satisfied clients trust us to make their real estate journey smooth and successful."
        className="pt-10 pb-10 md:pt-0 md:pb-0 md:px-12"
      />

      <StatCard
        target={20}
        suffix="+"
        label="Years of expertise"
        description="Over 20 years of experience guiding clients with market insight and professional advice."
        className="pt-10 md:pt-0 md:pl-12"
      />

    </div>
  );
}
