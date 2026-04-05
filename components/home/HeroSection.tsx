"use client";

import { MapPin, Home, DollarSign, Bed, Search } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full h-[100vh] min-h-[700px] flex flex-col items-center justify-start pt-36 md:pt-48 pb-20 mb-16 md:mb-20 overflow-hidden">
      {/* Background Image (Full Cover, perfectly centered) */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <img
          src="/images/Hero.png"
          alt="Modern luxury homes"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle overlay to ensure text legibility */}
        <div className="absolute inset-0 bg-white/20"></div>
      </div>

      {/* Text Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center z-10 relative animate-fade-in-up">
        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-5 tracking-tight leading-tight"
          style={{ color: "var(--home-text)" }}
        >
          Discover Homes Built on<br />Trust & Elegance
        </h1>
        <p className="text-gray-600 font-medium max-w-2xl mx-auto text-sm md:text-base leading-relaxed animate-delay-100 mb-10">
          Find your dream home with ease. We offer an extensive selection of premium
          properties across India to suit every lifestyle and budget.
        </p>
      </div>

      {/* Floating Search Bar */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 z-20">
        <div className="bg-white rounded-xl p-3 md:rounded-full md:p-2.5 shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 border border-gray-100">
            
            {/* Location */}
            <div className="flex-1 flex flex-col px-6 border-r border-gray-100 w-full md:w-auto py-2 md:py-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 px-1">Location</span>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gray-400" />
                <select className="bg-transparent text-sm font-semibold text-gray-800 outline-none cursor-pointer appearance-none w-full">
                  <option>Mumbai, India</option>
                  <option>New Delhi, India</option>
                  <option>Bengaluru, India</option>
                </select>
              </div>
            </div>

            {/* Property */}
            <div className="flex-1 flex flex-col px-6 border-r border-gray-100 w-full md:w-auto py-2 md:py-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 px-1">Property</span>
              <div className="flex items-center gap-2">
                <Home size={16} className="text-gray-400" />
                <select className="bg-transparent text-sm font-semibold text-gray-800 outline-none cursor-pointer appearance-none w-full">
                  <option>Villa</option>
                  <option>Apartment</option>
                  <option>Penthouse</option>
                </select>
              </div>
            </div>

            {/* Price */}
            <div className="flex-1 flex flex-col px-6 border-r border-gray-100 w-full md:w-auto py-2 md:py-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 px-1">Max Price</span>
              <div className="flex items-center gap-2">
                <DollarSign size={16} className="text-gray-400" />
                <select className="bg-transparent text-sm font-semibold text-gray-800 outline-none cursor-pointer appearance-none w-full">
                  <option>₹10 Cr</option>
                  <option>₹20 Cr</option>
                  <option>₹50 Cr</option>
                </select>
              </div>
            </div>

            {/* Beds */}
            <div className="flex-1 flex flex-col px-6 w-full md:w-auto py-2 md:py-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 px-1">Beds</span>
              <div className="flex items-center gap-2">
                <Bed size={16} className="text-gray-400" />
                <select className="bg-transparent text-sm font-semibold text-gray-800 outline-none cursor-pointer appearance-none w-full">
                  <option>3 Beds</option>
                  <option>4 Beds</option>
                  <option>5+ Beds</option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button className="w-full md:w-auto btn-gold px-8 py-4 rounded-full flex items-center justify-center gap-2 text-sm ml-2">
              <Search size={16} />
              Search
            </button>
          </div>
        </div>
    </section>
  );
}
