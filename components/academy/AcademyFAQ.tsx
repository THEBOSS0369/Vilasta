"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight"
          >
            Frequently asked questions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-500 text-lg"
          >
            Find the information you need about our real estate programs.
          </motion.p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative w-full aspect-square lg:aspect-[4/5] rounded-[24px] overflow-hidden sticky top-32"
          >
            <Image 
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Instructor recording a session"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Right Column: FAQ Accordion */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div 
                  key={index}
                  className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                    isOpen ? "bg-[#f2f7f8] border-transparent" : "bg-white border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <button 
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="font-semibold text-gray-900 text-[17px] pr-8">
                      {faq.question}
                    </span>
                    <span className="text-gray-900 shrink-0">
                      {isOpen ? <Minus size={20} strokeWidth={2.5} /> : <Plus size={20} strokeWidth={2.5} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6">
                          <div className="h-px w-full bg-gray-200/60 mb-5"></div>
                          <p className="text-gray-500 leading-relaxed text-[15px]">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
