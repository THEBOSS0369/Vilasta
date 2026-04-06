"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Users, BookOpen, ArrowRight, MapPin } from "lucide-react";

const courses = [
  {
    id: "sales-launchpad",
    title: "Real Estate Sales Launchpad: From Rookie to Pro",
    category: "Sales Mastery",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000",
    rating: 4.7,
    reviews: "4.7/5 Student Rating",
    lessons: 20,
    students: 30,
    badge: "New",
    location: "Live Online",
  },
  {
    id: "elite-brokerage",
    title: "Elite Brokerage: High-Ticket & Luxury Sales",
    category: "Business Growth",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
    rating: 4.9,
    reviews: "4.9/5 Student Rating",
    lessons: 32,
    students: 30,
    badge: "Premium",
    location: "Mumbai, Training Center",
  }
];

export default function CoursesGrid() {
  return (
    <section id="courses" className="py-24 px-6 lg:px-12 bg-[#fbf7ef]">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-[40px] md:text-[56px] font-bold text-[#111827] leading-[1.1] mb-6 tracking-tight">
            Our Professional <span className="text-[#1e7380]">Courses</span>
          </h2>
          <p className="text-gray-500 text-lg md:text-[20px] font-light max-w-2xl mx-auto leading-relaxed">
            Master the most in-demand real estate sales skills and build your brokerage career with expert-led training.
          </p>
        </div>

        {/* Grid - Reduced width for more compact cards */}
        <div className="max-w-[850px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {courses.map((course) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[14px] overflow-hidden shadow-[0_20px_50px_rgba(30,115,128,0.06)] border border-gray-100 group transition-all duration-500"
            >
              {/* Card Header (Image + Badge) */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* <div className="absolute top-4 left-4">
                  <span className="bg-[#1e7380] text-white text-[12px] font-bold px-4 py-1.5 rounded-full shadow-lg">
                    {course.category}
                  </span>
                </div> */}
              </div>

              {/* Card Body */}
              <div className="p-5 pb-7">
                {/* Location */}
                <div className="flex items-center gap-1 text-gray-400 text-[12px] mb-2 font-light">
                  <MapPin size={12} className="text-[#1e7380]" />
                  <span>{course.location}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-[20px] font-semibold text-[#111827] mb-2 leading-snug min-h-[48px]">
                  {course.title}
                </h3>

                {/* Rating Row */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(course.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-[13px] font-medium">
                    ({course.reviews})
                  </span>
                </div>

                {/* Divider Line */}
                <div className="h-px bg-gray-100 w-full mb-4"></div>

                {/* Info Row (Lessons | Students) */}
                <div className="flex items-center gap-6 mb-6 text-gray-500">
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-[#1e7380] opacity-70" />
                    <span className="text-[14px] font-light">{course.lessons} Lessons</span>
                  </div>
                  <div className="w-px h-3 bg-gray-200"></div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-[#1e7380] opacity-70" />
                    <span className="text-[14px] font-light">{course.students} Students</span>
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-black hover:bg-gray-900 text-white py-3.5 rounded-full text-[15px] font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-black/5">
                  Preview This Course
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link
            href="/academy/courses"
            className="group flex items-center gap-3 bg-white border border-gray-200 hover:border-[#1e7380] px-10 py-4 rounded-full text-[15px] font-semibold text-[#111827] transition-all hover:shadow-md active:scale-95"
          >
            View All Courses 
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
