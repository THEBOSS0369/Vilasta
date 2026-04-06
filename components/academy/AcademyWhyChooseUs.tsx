import React from "react";
import { 
  GraduationCap, 
  MessageSquare, 
  FileText, 
  TrendingUp, 
  Briefcase, 
  Users 
} from "lucide-react";
import * as motion from "framer-motion/client";

const features = [
  {
    icon: GraduationCap,
    title: "In-Person Mentorship",
    description: "Learn face-to-face from seasoned real estate and legal professionals who bring years of practical, on-the-ground experience in the local market.",
  },
  {
    icon: MessageSquare,
    title: "Advanced Negotiation",
    description: "Master the art of closing deals. Role-play real-life scenarios to build confidence and develop tactics for handling difficult buyers and sellers.",
  },
  {
    icon: FileText,
    title: "Legal & Documentation",
    description: "Navigate property laws safely in India. Learn to draft watertight agreements, perform thorough due diligence, and avoid critical legal pitfalls.",
  },
  {
    icon: TrendingUp,
    title: "Market Analysis & Pricing",
    description: "Develop the ability to evaluate property values accurately. Learn to conduct comparative market analysis (CMA) and price properties for maximum return.",
  },
  {
    icon: Briefcase,
    title: "Lead Generation",
    description: "Discover proven strategies to build a robust pipeline of qualified leads, market exclusive listings effectively, and grow your personal brand.",
  },
  {
    icon: Users,
    title: "Networking & Deal Building",
    description: "Connect with a cohort of driven peers during our offline sessions. Build a powerful local network that can lead to lucrative partnerships and off-market deals.",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  },
};

export default function AcademyWhyChooseUs() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-[1600px] mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-2xl mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight"
          >
            Why choose Vilasta Academy.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-500 text-lg"
          >
            We provide the resources needed to achieve your goals.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="group flex flex-col p-8 rounded-[14px] border border-gray-100 hover:border-[#1e7380]/20 bg-white shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-[#f0f7f8] flex items-center justify-center mb-6 group-hover:bg-[#1e7380] transition-colors duration-300 shrink-0">
                  <Icon className="w-6 h-6 text-[#1e7380] group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">
                  {feature.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed text-[15px]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
