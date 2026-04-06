"use client";

import { Home, Building2, ScrollText, Users } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Property Buying & Selling",
    desc: "Find the perfect home with expert help, smart filters, and personalized listings that suit your lifestyle, location preferences, and financial goals.",
  },
  {
    icon: Building2,
    title: "Rental Solutions",
    desc: "Browse a variety of rental homes and apartments using intelligent filters tailored to your needs, lease terms, location, lifestyle, and monthly rental budget.",
  },
  {
    icon: ScrollText,
    title: "Property Management",
    desc: "Hassle-free management with tenant care, maintenance, and rent collection—so your property stays profitable and secure.",
  },
  {
    icon: Users,
    title: "Real Estate Consulting",
    desc: "Get expert guidance on buying, selling, or investing—backed by market insights and tailored strategies.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 items-start">
          <h2 className="text-5xl md:text-6xl font-medium text-[#111827] tracking-tight leading-[1.1]">
            What Services We <br className="hidden md:block"/> Provide?
          </h2>
          <div className="flex items-start md:mt-2">
            <p className="text-gray-500 text-[16px] leading-[1.6] max-w-[90%]">
              At <span className="font-medium text-gray-900">Vilasta</span>, our services are built to support every stage—buying, selling, renting, <br/> or investing with smart tools, expert support, and solutions tailored to <br/> your lifestyle goals.

            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {services.map((service, i) => (
            <div
              key={i}
              className="border border-gray-300 rounded-[32px] p-8 md:p-10 flex flex-col items-start transition-shadow duration-300 hover:shadow-sm"
            >
              <div className="w-[52px] h-[52px] rounded-full bg-[#eae5d8] border border-gray-200 flex items-center justify-center text-gray-800 mb-12">
                <service.icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="text-[26px] font-medium text-[#111827] tracking-tight mb-3">
                {service.title}
              </h3>
              <p className="text-gray-500 text-[15px] leading-relaxed max-w-[90%]">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
