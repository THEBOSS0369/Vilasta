"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Users, CheckCircle2 } from "lucide-react";
import AcademyCTA from "@/components/academy/AcademyCTA";

interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  priceDisplay: string;
  duration: string;
  format: string;
  location: string;
  level: string;
  features: string[];
}

export default function AcademyCoursesClient({ courses }: { courses: Course[] }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  return (
    <div className="bg-white min-h-screen pt-32 lg:pt-40 pb-0">
      {/* Header */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 mb-16 text-center">
         <motion.h1 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
           className="text-4xl md:text-5xl lg:text-[64px] font-semibold text-[#111827] tracking-tight mb-6"
         >
           Our Premium <span className="text-[#1e7380]">Programs</span>
         </motion.h1>
         <motion.p 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
           className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-light"
         >
           Transform your real estate career with our immersive, offline training programs taught by industry leaders.
         </motion.p>
      </div>

      {/* Courses Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {courses.map((course) => (
            <motion.div 
              key={course.id} 
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group h-full"
            >
              {/* Image Section */}
              <div className="relative w-full h-[320px] overflow-hidden">
                <Image 
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold text-[#1e7380]">
                  {course.level}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-2xl md:text-[28px] font-bold text-[#111827] leading-tight">
                    {course.title}
                  </h3>
                  <span className="text-xl md:text-2xl font-bold tracking-tight text-[#A0701F] shrink-0 mt-1">
                    {course.priceDisplay}
                  </span>
                </div>
                
                <p className="text-gray-500 mb-8 leading-relaxed font-light text-[15px] md:text-base">
                  {course.description}
                </p>

                {/* Meta details */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-[#1e7380] shrink-0">
                      <Clock size={16} />
                    </div>
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-[#1e7380] shrink-0">
                      <Users size={16} />
                    </div>
                    <span>{course.format}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 col-span-2">
                    <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-[#1e7380] shrink-0">
                      <MapPin size={16} />
                    </div>
                    <span>{course.location}</span>
                  </div>
                </div>

                {/* Features Divider */}
                <div className="h-px w-full bg-gray-100 mb-6"></div>

                {/* Features List */}
                <ul className="flex flex-col gap-3 mb-10 flex-grow">
                  {course.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + (idx * 0.05) }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 size={18} className="text-[#A0701F] shrink-0 mt-0.5" />
                      <span className="text-gray-600 text-[15px]">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link 
                  href={`/academy/courses/${course.id}`}
                  className="w-full flex items-center justify-center gap-2 bg-[#1e7380] hover:bg-[#165a64] text-white py-4 rounded-full font-semibold transition-all mt-auto active:scale-[0.98] shadow-lg shadow-teal-500/10"
                >
                  View Course Details
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AcademyCTA />
    </div>
  );
}
