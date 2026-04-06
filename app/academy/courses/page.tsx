import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Users, BookOpen, CheckCircle2 } from "lucide-react";
import AcademyCTA from "@/components/academy/AcademyCTA";

export const metadata: Metadata = {
  title: "Academy Courses | Vilasta Academy",
  description: "Explore our premium offline real estate courses designed to build top-producing brokers.",
};

const courses = [
  {
    id: "luxury-real-estate-mastery",
    title: "Luxury Real Estate Mastery",
    description: "Learn the exact negotiation frameworks, marketing strategies, and client-handling techniques used by top-producing brokers to close high-ticket properties in prime markets.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    duration: "8 Weeks",
    format: "In-person Classroom",
    location: "Gurugram Campus",
    level: "Advanced",
    price: "₹1,49,999",
    features: [
      "Access to ultra-HNI networking events",
      "Live negotiation role-playing",
      "Exclusive prime property site visits",
    ],
  },
  {
    id: "real-estate-fundamentals",
    title: "Real Estate Brokerage Fundamentals",
    description: "A comprehensive deep dive into the real estate business. Master property law, RERA guidelines, contracts, and lead generation to build unshakeable trust with clients.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    duration: "4 Weeks",
    format: "In-person Classroom",
    location: "Gurugram Campus",
    level: "Beginner to Intermediate",
    price: "₹49,999",
    features: [
      "Step-by-step lead generation blueprint",
      "RERA compliance & contract drafting",
      "Guaranteed internship placement assistance",
    ],
  }
];

export default function CoursesPage() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-32 lg:pt-40 pb-0">
      {/* Header */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 mb-16 text-center">
         <h1 className="text-4xl md:text-5xl lg:text-[64px] font-bold text-[#111827] tracking-tight mb-6">
           Our Premium <span className="text-[#1e7380]">Programs</span>
         </h1>
         <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-light">
           Transform your real estate career with our immersive, offline training programs taught by industry leaders.
         </p>
      </div>

      {/* Courses Grid */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {courses.map((course) => (
            <div 
              key={course.id} 
              className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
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
                    {course.price}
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
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#A0701F] shrink-0 mt-0.5" />
                      <span className="text-gray-600 text-[15px]">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link 
                  href={`/academy/courses/${course.id}`}
                  className="w-full flex items-center justify-center gap-2 bg-[#1e7380] hover:bg-[#165a64] text-white py-4 rounded-full font-semibold transition-colors mt-auto active:scale-[0.98]"
                >
                  View Course Details
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AcademyCTA />
    </div>
  );
}
