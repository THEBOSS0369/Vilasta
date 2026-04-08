"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Users, ArrowRight, MapPin, Clock } from "lucide-react";
import { allCourses } from "@/lib/data/courses";

export default function CoursesGrid() {
  // We take up to 2 courses to mimic the previous layout (or all if there are fewer)
  const displayCourses = allCourses.slice(0, 2);

  return (
    <section id="courses" className="py-24 px-6 lg:px-12 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[40px] md:text-[56px] font-medium text-[#111827] leading-[1.1] mb-4 tracking-tight"
          >
            Our Professional <span className="text-[#1e7380]">Courses</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-500 text-lg md:text-[20px] font-light max-w-2xl mx-auto leading-relaxed"
          >
            Master the most in-demand real estate sales skills and build your brokerage career with expert-led training.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="max-w-[900px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {displayCourses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/80 hover:shadow-[0_32px_64px_rgba(30,115,128,0.12)] transition-all duration-500 flex flex-col h-full"
            >
              {/* Card Header (Image + Badge) */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <span className="bg-white text-[#111827] text-[13px] px-4 py-1.5 rounded-full font-medium">{course.category}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                {/* Location */}
                <div className="flex items-center gap-2 text-gray-400 text-[13px] mb-3 font-medium tracking-wide">
                  <MapPin size={14} className="text-[#1e7380]" />
                  <span className="uppercase">{course.location}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-[22px] md:text-[24px] font-bold text-[#111827] mb-3 leading-tight group-hover:text-[#1e7380] transition-colors duration-300">
                  {course.title}
                </h3>

                {/* Rating Row (Mocked for visual parity) */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="text-[#FBBF24]"
                        fill="currentColor"
                        stroke="transparent"
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-[14px] font-light">
                    5.0/5 Student Rating
                  </span>
                </div>

                {/* Info Row (Duration | Format) */}
                <div className="flex items-center gap-6 mb-8 mt-auto">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#f0f7f8] flex items-center justify-center">
                      <Clock size={14} className="text-[#1e7380]" />
                    </div>
                    <span className="text-[14px] text-gray-600 font-medium">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#f0f7f8] flex items-center justify-center">
                      <Users size={14} className="text-[#1e7380]" />
                    </div>
                    <span className="text-[14px] text-gray-600 font-medium">{course.format}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Link 
                  href={`/academy/courses/${course.id}`}
                  className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-full text-[15px] font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-black/5"
                >
                  View Course Details
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 flex justify-center"
        >
          <Link
            href="/academy/courses"
            className="group flex items-center justify-center gap-2 bg-[#1e7380] hover:bg-[#165a64] text-white px-10 py-4 text-[15px] font-semibold rounded-full transition-all active:scale-95 shadow-lg shadow-teal-500/10"
          >
            View All Programs 
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
