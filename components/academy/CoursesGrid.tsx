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
              className="group bg-white rounded-[40px] p-4 md:p-5 border border-gray-200 hover:shadow-[0_32px_64px_-12px_rgba(30,115,128,0.12)] transition-all duration-500 flex flex-col h-full relative"
            >
              <Link href={`/academy/courses/${course.id}`} className="absolute inset-0 z-20" aria-label={`View ${course.title}`}></Link>

              {/* Inset Image */}
              <div className="relative w-full aspect-[16/10] rounded-[28px] overflow-hidden mb-8">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute top-5 left-5 z-10 flex gap-2">
                  <span className="bg-white/95 backdrop-blur-md text-[#111827] text-[13px] px-5 py-2 rounded-full font-medium shadow-sm">
                    {course.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="px-3 md:px-5 pb-3 flex flex-col flex-1">
                {/* Location */}
                <div className="flex items-center gap-2 text-[#1e7380] text-[13px] mb-4 font-semibold tracking-wider uppercase">
                  <MapPin size={14} />
                  <span>{course.location}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-[26px] md:text-[28px] font-medium text-[#111827] mb-6 leading-tight group-hover:text-[#1e7380] transition-colors duration-300">
                  {course.title}
                </h3>

                {/* Info Row (Duration | Format) */}
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-10">
                  <div className="flex items-center gap-2.5">
                    <Clock size={18} strokeWidth={1.5} className="text-gray-400" />
                    <span className="text-[15px] text-gray-600 font-light">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Users size={18} strokeWidth={1.5} className="text-gray-400" />
                    <span className="text-[15px] text-gray-600 font-light">{course.format}</span>
                  </div>
                </div>

                {/* Footer Row (Rating + Circular Link) */}
                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          className="text-[#FBBF24]"
                          fill="currentColor"
                          stroke="transparent"
                        />
                      ))}
                    </div>
                    <span className="text-[13px] text-gray-400 font-light">
                      5.0/5 Student Rating
                    </span>
                  </div>

                  <div 
                    className="w-[52px] h-[52px] rounded-full bg-[#f2f7f8] flex items-center justify-center text-[#1e7380] group-hover:bg-[#1e7380] group-hover:text-white transition-colors duration-300 shadow-sm"
                  >
                    <ArrowRight size={22} strokeWidth={1.5} className="group-hover:-rotate-45 transition-transform duration-300" />
                  </div>
                </div>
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
