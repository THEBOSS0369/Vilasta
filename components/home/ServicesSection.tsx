"use client";

import { ArrowUpRight } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Property Management",
    desc: "From finding great tenants to handling maintenance, we take care of it all.",
  },
  {
    num: "02",
    title: "Escrow Services",
    desc: "A safe, secure way to transfer funds. We ensure complete transparency and peace of mind.",
  },
  {
    num: "03",
    title: "Legal Assistance",
    desc: "Expert legal guidance throughout your real estate journey to protect your investments.",
  },
  {
    num: "04",
    title: "Architecture & Design",
    desc: "Transforming empty spaces into beautiful homes with our award-winning design partners.",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            What Services We Provide?
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            A real estate company's core services often extend far beyond simply helping you buy or sell a home. We offer an end-to-end suite of solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="group border border-gray-100 rounded-3xl p-8 hover:border-[var(--home-gold)] transition-colors duration-300 flex flex-col justify-between items-start cursor-pointer hover:shadow-sm"
              style={{ minHeight: "220px" }}
            >
              <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-xs font-semibold text-gray-500 mb-6 group-hover:bg-[var(--home-gold)] group-hover:border-[var(--home-gold)] group-hover:text-white transition-all">
                {service.num}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-sm text-gray-400 mb-8 max-w-sm leading-relaxed">{service.desc}</p>
              
              <div className="mt-auto w-full flex justify-end">
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-[var(--home-gold)] group-hover:text-[var(--home-gold)] transition-all">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
