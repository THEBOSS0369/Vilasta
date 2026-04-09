"use client";

import { useRef } from "react";
import { Star } from "lucide-react";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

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

const testimonials2 = [
  {
    title: "Seamless Journey",
    text: `"I was dreading the paperwork, but Vilasta made it a breeze. We literally moved in two weeks after our first viewing!"`,
    name: "William H.",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg"
  },
  {
    title: "Best Local Knowledge",
    text: `"Finding a pet-friendly apartment within my budget seemed impossible until I met this team. Their local insight is unmatched."`,
    name: "Emily W.",
    avatar: "https://randomuser.me/api/portraits/women/14.jpg"
  },
  {
    title: "Amazing ROI",
    text: `"Their investment consulting is incredible. They pointed me toward an up-and-coming neighborhood that has already appreciated 15%."`,
    name: "Marcus L.",
    avatar: "https://randomuser.me/api/portraits/men/29.jpg"
  },
  {
    title: "Highly Recommend",
    text: `"Very transparent about all costs involved. No hidden fees, no surprises. Straightforward, honest, and completely professional."`,
    name: "Sophia B.",
    avatar: "https://randomuser.me/api/portraits/women/24.jpg"
  },
  {
    title: "A Class Apart",
    text: `"The 3D tours saved me so much time. I was able to effortlessly narrow down my choices from the absolute comfort of my couch."`,
    name: "Aarav P.",
    avatar: "https://randomuser.me/api/portraits/men/51.jpg"
  },
  {
    title: "Unmatched Support",
    text: `"Even after the sale was finalized, they reached out to ensure we were settling in well and gave us excellent contractor recommendations."`,
    name: "Isabella K.",
    avatar: "https://randomuser.me/api/portraits/women/59.jpg"
  },
  {
    title: "Smooth Negotiation",
    text: `"They fiercely negotiated on our behalf and secured the property for significantly under asking price. Couldn't be happier!"`,
    name: "Thomas G.",
    avatar: "https://randomuser.me/api/portraits/men/63.jpg"
  },
  {
    title: "The Gold Standard",
    text: `"Professional, punctual, and highly attentive. The entire buying process felt like an absolute white-glove VIP experience."`,
    name: "Priya M.",
    avatar: "https://randomuser.me/api/portraits/women/71.jpg"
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
          animation: marquee 50s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(calc(-50% - 12px)); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 50s linear infinite;
        }
        .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
      `}} />

      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        {/* Header Block */}
        <FadeUp className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 border border-gray-200/60 bg-white rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-medium text-[#111827] mb-4 tracking-tight">What our clients say</h2>
          <p className="text-gray-500 text-[16px] max-w-xl">
            Real stories from homeowners and investors who trusted us to guide their real estate journey.
          </p>
        </FadeUp>
      </div>

      {/* Marquee Rows Container */}
      <FadeUp delay={0.2}>
        <div className="w-full overflow-hidden flex flex-col gap-6" style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}>
        {/* Top Row (Right to Left) */}
        <div className="flex w-max animate-marquee gap-6 py-2 px-6">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i} 
              className="flex flex-col bg-white rounded-[24px] p-8 border border-white shadow-sm w-[300px] md:w-[360px] flex-shrink-0 transition-transform duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="text-[#FBBF24]" size={16} fill="currentColor" stroke="transparent" />
                ))}
              </div>
              <h4 className="text-[18px] font-medium text-gray-900 mb-3">{t.title}</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed mb-20 flex-1">{t.text}</p>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[15px] font-medium text-gray-900">{t.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row (Left to Right) */}
        <div className="flex w-max animate-marquee-reverse gap-6 py-2 px-6">
          {[...testimonials2, ...testimonials2].map((t, i) => (
            <div 
              key={i} 
              className="flex flex-col bg-white rounded-[24px] p-8 border border-white shadow-sm w-[300px] md:w-[360px] flex-shrink-0 transition-transform duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="text-[#FBBF24]" size={16} fill="currentColor" stroke="transparent" />
                ))}
              </div>
              <h4 className="text-[18px] font-medium text-gray-900 mb-3">{t.title}</h4>
              <p className="text-gray-500 text-[15px] leading-relaxed mb-20 flex-1">{t.text}</p>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[15px] font-medium text-gray-900">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      </FadeUp>
    </section>
  );
}
