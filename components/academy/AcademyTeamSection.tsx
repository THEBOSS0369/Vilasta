"use client";

import React from "react";
import { motion } from "framer-motion";

const instructors = [
  {
    id: 1,
    name: "Vikram Malhotra",
    title: "Lead Mentor & Industry Veteran",
    description: "Bringing 15+ years of high-ticket real estate closing experience. Vikram leads our advanced negotiation and brokerage scaling workshops.",
    image: "https://framerusercontent.com/images/ySy6aS5uM73dYJiJehkEpy1uCow.png?scale-down-to=1024&width=1000&height=1429"
  },
  {
    id: 2,
    name: "Ananya Sharma",
    title: "Property Law Specialist",
    description: "A seasoned legal advisor focused on Indian RERA regulations and due diligence. Ananya ensures our students build safe, legally sound businesses.",
    image: "https://framerusercontent.com/images/zOCbjSytGmllYcdF16P4fiPofLo.png?scale-down-to=1024&width=1000&height=1429"
  },
  {
    id: 3,
    name: "Rajesh Iyer",
    title: "Marketing & Lead Gen Expert",
    description: "The mastermind behind some of the most successful digital real estate campaigns. Rajesh teaches students how to build a dominant personal brand.",
    image: "https://framerusercontent.com/images/J7QuU662Ob4KjcgcSCaIFzDg8.jpg?scale-down-to=1024&width=2330&height=3500"
  },
  {
    id: 4,
    name: "Sneha Kapur",
    title: "Investment Portfolio Strategist",
    description: "Specializing in commercial and luxury residential portfolios. Sneha guides students on how to advise investors for maximum wealth creation.",
    image: "https://framerusercontent.com/images/x4NWwLLxPjhKvtvhrqTOLTPnH2s.png?scale-down-to=1024&width=1000&height=1429"
  }
];

export default function AcademyTeamSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
          <div className="flex-1 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-4 h-4 rounded-full border-[2px] border-[#1e7380] flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#1e7380] rounded-full"></div>
              </div>
              <span className="text-[14px] font-bold text-[#1e7380] tracking-widest uppercase">OUR INSTRUCTORS</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-[52px] lg:text-[60px] font-medium text-[#111827] leading-[1.05] tracking-tight"
            >
              Learn from the <br/>market leaders
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 max-w-md pt-2 md:pt-14 text-left"
          >
            <p className="text-gray-500 text-[18px] md:text-[20px] leading-relaxed mb-4 font-light">
              Our mentors aren't just teachers — they are active top-producers currently shaping the Indian real estate landscape.
            </p>
          </motion.div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {instructors.map((member, idx) => (
            <motion.div 
              key={member.id} 
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col group cursor-pointer"
            >
              <div className="w-full aspect-[4/5] rounded-[32px] overflow-hidden mb-8 bg-gray-50 shadow-sm relative border border-gray-100/50">
                <motion.img 
                  src={member.image} 
                  alt={member.name}
                  whileHover={{ scale: 1.1, rotate: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e7380]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Internal Label on Hover */}
                <div className="absolute bottom-8 left-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <span className="bg-white/90 backdrop-blur-md text-[#1e7380] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                    View Mentor Profile
                  </span>
                </div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 + idx * 0.1 }}
              >
                <h3 className="text-[28px] font-medium text-[#111827] mb-2 group-hover:text-[#1e7380] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-gray-500 text-[14px] font-medium mb-6 uppercase tracking-[0.1em]">
                  {member.title}
                </p>
                <p className="text-gray-500 text-[17px] leading-relaxed font-light opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                  {member.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
