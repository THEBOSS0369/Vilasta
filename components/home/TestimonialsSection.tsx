"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    title: "Support You Can Rely On",
    text: `"Truly dedicated and reliable. From the first meeting to closing, their support made the entire process stress-free."`,
    name: "Mia F.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    title: "Exceptional Service",
    text: `"Every detail was handled with care. Their team made us feel confident and informed during the whole process."`,
    name: "David S.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    title: "Stress-Free Experience",
    text: `"Buying a home seemed overwhelming, but their guidance made it easy, clear, and enjoyable from start to finish."`,
    name: "Olivia C.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    title: "Above and Beyond",
    text: `"They went out of their way to find the perfect home for us. Everything went smoothly and exceeded our expectations."`,
    name: "Peter M.",
    avatar: "https://randomuser.me/api/portraits/men/46.jpg"
  },
  {
    title: "A Trusted Partner",
    text: `"I wouldn't trust anyone else with my property investments. Vilasta is simply the best in the business."`,
    name: "Sarah L.",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg"
  },
  {
    title: "Fast & Efficient",
    text: `"We sold our house in record time for a great price! The marketing was phenomenal and incredibly effective."`,
    name: "Michael R.",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg"
  },
  {
    title: "Expert Guidance",
    text: `"Their knowledge of the local market helped us secure a great deal on our first home. Highly recommended!"`,
    name: "Emma J.",
    avatar: "https://randomuser.me/api/portraits/women/33.jpg"
  },
  {
    title: "Highly Professional",
    text: `"Communication was top notch. Every question was answered promptly and they always had our best interests in mind."`,
    name: "James T.",
    avatar: "https://randomuser.me/api/portraits/men/55.jpg"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-[#FAF9F6] relative overflow-hidden">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 12px)); } 
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />

      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 border border-gray-200/60 bg-white rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-medium text-[#111827] mb-4 tracking-tight">What our clients say</h2>
          <p className="text-gray-500 text-[16px] max-w-xl">
            Real stories from homeowners and investors who trusted us to guide their real estate journey.
          </p>
        </div>
      </div>

      {/* Marquee Row */}
      <div 
        className="w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee gap-6 py-4 px-6">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i} 
              className="flex flex-col bg-white rounded-[24px] p-8 border border-white shadow-sm min-w-[320px] md:min-w-[400px] transition-transform duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="text-[#FBBF24]" size={16} fill="currentColor" stroke="transparent" />
                ))}
              </div>
              <h4 className="text-[18px] font-medium text-gray-900 mb-3">{t.title}</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed mb-8 flex-1">{t.text}</p>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-r from-blue-400 to-indigo-500">
                  <img src={t.avatar} alt={t.name} className="w-full h-full rounded-full object-cover border-2 border-white" />
                </div>
                <span className="text-[15px] font-medium text-gray-900">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
