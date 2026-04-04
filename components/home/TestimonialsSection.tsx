"use client";

import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Arjun Mehta",
    role: "Tech Entrepreneur, Bengaluru",
    rating: 5,
    text: "Vilasta made buying our family villa in Jubilee Hills absolutely seamless. Their attention to detail and aftercare is second to none. Truly the gold standard in Indian real estate.",
    avatar: "AM",
    avatarColor: "#C9962C",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "CFO, Mumbai",
    rating: 5,
    text: "I've worked with multiple agencies and no one comes close to Vilasta's professionalism. Found our dream Bandra penthouse in under two weeks. Phenomenal service.",
    avatar: "PS",
    avatarColor: "#E5B94B",
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "NRI Investor, Dubai",
    rating: 5,
    text: "Managing cross-border property investments can be stressful, but Vilasta's team handled everything from virtual tours to documentation. Truly world-class.",
    avatar: "RV",
    avatarColor: "#C9962C",
  },
  {
    id: 4,
    name: "Deepika Rao",
    role: "Creative Director, Pune",
    rating: 5,
    text: "They didn't just find me a property — they found me a home. The Heritage Manor in Koregaon Park is everything I dreamed of. Vilasta understood my vision perfectly.",
    avatar: "DR",
    avatarColor: "#E5B94B",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="testimonials"
      className="py-24 px-6 lg:px-10 relative overflow-hidden"
      style={{ background: "var(--home-bg-2)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(201,150,44,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "var(--home-gold)" }}
          >
            ✦ Client Stories
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
          >
            What Our
            <br />
            <span className="gold-text italic">Clients Say</span>
          </h2>
        </div>

        {/* Active Testimonial */}
        <div
          className="relative p-8 md:p-12 rounded-3xl mb-8 transition-all duration-400"
          style={{
            background: "var(--home-surface)",
            border: "1px solid rgba(201,150,44,0.18)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
          }}
          key={active}
        >
          <Quote
            size={48}
            className="absolute top-6 right-8 opacity-10"
            style={{ color: "var(--home-gold)" }}
          />
          <div className="flex gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="#C9962C" stroke="transparent" />
            ))}
          </div>
          <p
            className="text-xl md:text-2xl font-medium leading-relaxed mb-8"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "var(--home-text)",
              fontStyle: "italic",
            }}
          >
            "{testimonials[active].text}"
          </p>
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
              style={{
                background: `${testimonials[active].avatarColor}22`,
                border: `2px solid ${testimonials[active].avatarColor}`,
                color: testimonials[active].avatarColor,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {testimonials[active].avatar}
            </div>
            <div>
              <p
                className="font-semibold"
                style={{ color: "var(--home-text)", fontFamily: "'Playfair Display', serif" }}
              >
                {testimonials[active].name}
              </p>
              <p className="text-sm" style={{ color: "var(--home-text-muted)" }}>
                {testimonials[active].role}
              </p>
            </div>
          </div>
        </div>

        {/* Nav dots */}
        <div className="flex items-center justify-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === active ? 28 : 8,
                height: 8,
                background:
                  i === active ? "var(--home-gold)" : "rgba(201,150,44,0.25)",
              }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
