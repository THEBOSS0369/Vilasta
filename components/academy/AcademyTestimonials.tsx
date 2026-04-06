import React from "react";
import Image from "next/image";
import * as motion from "framer-motion/client";

export default function AcademyTestimonials() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight"
          >
            What our students say.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-500 text-lg"
          >
            Our learners come from diverse backgrounds, industries, and corners of the country.
          </motion.p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[480px]">
          
          {/* Left Image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative w-full h-[400px] lg:h-full rounded-[20px] overflow-hidden"
          >
            <Image 
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Happy student"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Center Testimonial Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#1e7380] text-white p-10 md:p-12 rounded-[20px] flex flex-col justify-between h-auto lg:h-full shadow-lg"
          >
            <p className="text-lg md:text-[22px] leading-[1.6] font-medium opacity-90 mb-10 text-white/95 tracking-wide">
              "I enrolled in a few courses on Vilasta Academy to brush up on my sales skills, and the results have been incredible. The exact frameworks are thorough, the instructors are knowledgeable market leaders, and the offline flexibility allowed me to network at my own pace."
            </p>
            
            <div className="flex items-center gap-4 mt-auto">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
                <Image 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Author thumbnail"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-semibold text-white tracking-wide">Arjun Verma</h4>
                <p className="text-sm text-white/70">Luxury Property Consultant</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative w-full h-[400px] lg:h-full rounded-[20px] overflow-hidden"
          >
            <Image 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Happy student"
              fill
              className="object-cover"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
