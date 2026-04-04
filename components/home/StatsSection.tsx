"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, Users, Home, Award } from "lucide-react";

const stats = [
  { icon: Home, value: 2400, suffix: "+", label: "Properties Sold", color: "#C9962C" },
  { icon: Users, value: 12000, suffix: "+", label: "Happy Clients", color: "#E5B94B" },
  { icon: TrendingUp, value: 15, suffix: " Yrs", label: "Of Excellence", color: "#C9962C" },
  { icon: Award, value: 48, suffix: "", label: "Cities Covered", color: "#E5B94B" },
];

function useCountUp(target: number, duration = 1800, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);
  return count;
}

function StatItem({ stat, started }: { stat: typeof stats[0]; started: boolean }) {
  const count = useCountUp(stat.value, 1800, started);
  const Icon = stat.icon;
  return (
    <div
      className="flex flex-col items-center gap-4 p-10 rounded-2xl transition-all duration-300 relative overflow-hidden group"
      style={{
        background: "var(--home-surface)",
        border: "1px solid var(--home-border)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.35)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.4), 0 0 20px rgba(201,150,44,0.07)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.15)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {/* Glow orb */}
      <div
        aria-hidden
        className="absolute -top-8 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,150,44,0.08) 0%, transparent 70%)" }}
      />
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center"
        style={{ background: "rgba(201,150,44,0.1)", border: "1px solid rgba(201,150,44,0.2)" }}
      >
        <Icon size={24} style={{ color: stat.color }} strokeWidth={1.5} />
      </div>
      <div
        className="text-4xl font-bold tabular-nums"
        style={{ fontFamily: "'Playfair Display', serif", color: stat.color }}
      >
        {count.toLocaleString()}
        {stat.suffix}
      </div>
      <p className="text-sm font-medium text-center" style={{ color: "var(--home-text-muted)" }}>
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="stats"
      className="py-24 px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "var(--home-bg)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,150,44,0.05) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "var(--home-gold)" }}
          >
            ✦ Our Numbers
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
          >
            Trusted by{" "}
            <span className="gold-text italic">Thousands</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
}
