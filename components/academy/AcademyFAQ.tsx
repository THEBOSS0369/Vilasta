"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";

const faqs = [
  {
    question: "What types of courses are available at Vilasta Academy?",
    answer: "Vilasta Academy offers a diverse range of offline courses tailored for real estate professionals. Our curriculum includes business strategy, property law, high-ticket luxury sales, negotiation tactics, and lead generation."
  },
  {
    question: "Are the courses conducted online or in-person?",
    answer: "Our primary focus is on immersive, in-person classroom training. We believe face-to-face interaction facilitates better role-playing, live negotiation practice, and valuable local networking."
  },
  {
    question: "Do I receive a certificate upon course completion?",
    answer: "Yes, upon successfully completing any of our core programs, you will receive an official Vilasta Academy certification tailored to validate your expertise to clients and top brokerages."
  },
  {
    question: "Who will be teaching the courses?",
    answer: "Our instructors are actively practicing, top-producing real estate brokers, legal experts, and seasoned market analysts with years of verified, on-the-ground experience in India."
  },
  {
    question: "Who is the ideal candidate for these courses?",
    answer: "Our courses are designed for both aspiring individuals looking to break into the real estate market, and existing agents who want to scale their business, transition to luxury properties, or build an independent brokerage."
  },
  {
    question: "Are there any networking opportunities provided?",
    answer: "Absolutely. Since our sessions are conducted in-person, you will have ample opportunity to network with fellow driven professionals, instructors, and potential future business partners during and after classes."
  },
  {
    question: "Do you provide placement or brokerage affiliation support?",
    answer: "Yes, top-performing graduates are often given the opportunity to affiliate with partner brokerages or gain direct referrals to leading real estate firms we work closely with across India."
  }
];

export default function AcademyFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const scaleValue = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const smoothScale = useSpring(scaleValue, { stiffness: 100, damping: 30 });

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={containerRef} className="py-24 px-6 lg:px-12 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-[48px] font-medium text-gray-900 mb-4 tracking-tight leading-[1.1]"
          >
            Frequently asked questions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-500 text-lg md:text-[20px] font-light"
          >
            Find the information you need about our real estate programs.
          </motion.p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Image */}
          <motion.div 
            style={{ scale: smoothScale }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-square lg:aspect-[4/5] rounded-[32px] overflow-hidden sticky top-32 shadow-2xl"
          >
            <Image 
              src="/Images/Academy_Faq_1.png"
              alt="Instructor recording a session"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
          </motion.div>

          {/* Right Column: FAQ Accordion */}
          <div className="flex flex-col gap-5">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`border rounded-[24px] overflow-hidden transition-all duration-500 ${
                    isOpen ? "bg-[#f2f7f8] border-transparent shadow-[0_12px_24px_-8px_rgba(0,0,0,0.05)]" : "bg-white border-gray-100/80 hover:border-gray-200 hover:shadow-sm"
                  }`}
                >
                  <button 
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-7 text-left focus:outline-none group"
                  >
                    <span className={`font-medium text-[20px] pr-8 transition-colors duration-300 ${isOpen ? "text-[#1e7380]" : "text-gray-900 group-hover:text-[#1e7380]"}`}>
                      {faq.question}
                    </span>
                    <div className={`p-2 rounded-full transition-all duration-500 ${isOpen ? "bg-[#1e7380] text-white rotate-180" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"}`}>
                      {isOpen ? <Minus size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-7 pb-7">
                          <div className="h-px w-full bg-gray-200/60 mb-6"></div>
                          <p className="text-gray-500 leading-relaxed text-[16px] font-light">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
