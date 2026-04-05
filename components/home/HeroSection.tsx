"use client";

import { Search, ChevronsUpDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full overflow-visible mb-20 md:mb-24">
      {/* Background Image (Normal flow to dictate section height perfectly without cropping) */}
      <img
        src="/images/Hero.png"
        alt="Modern luxury homes"
        className="w-full h-auto min-h-[85vh] md:min-h-[700px] object-cover block z-0"
      />

      {/* Text Content (Absolutely positioned over the sky) */}
      <div className="absolute inset-x-0 top-0 z-10 pt-40 md:pt-48 px-6 lg:px-10 flex flex-col items-center text-center animate-fade-in-up">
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
      <div className="absolute -bottom-[66px] left-1/2 -translate-x-1/2 w-full max-w-[1600px] px-6 lg:px-12 z-20">
        <div className="bg-white rounded-[12px] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] flex flex-col md:flex-row items-end justify-between gap-5 border border-gray-50">
          
          {/* Building Type */}
          <div className="flex-1 w-full flex flex-col gap-2.5">
            <label className="text-[14px] font-medium text-gray-900 px-2 tracking-wide">Building Type</label>
            <div className="relative">
              <select className="w-full bg-[#f3f4f6] text-[15px] font-medium text-gray-600 rounded-[12px] px-6 py-4 appearance-none outline-none cursor-pointer pr-10">
                <option>Apartment</option>
                <option>Villa</option>
                <option>Penthouse</option>
              </select>
              <ChevronsUpDown size={15} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Category */}
          <div className="flex-1 w-full flex flex-col gap-2.5">
            <label className="text-[14px] font-medium text-gray-900 px-2 tracking-wide">Category</label>
            <div className="relative">
              <select className="w-full bg-[#f3f4f6] text-[15px] font-medium text-gray-600 rounded-[14px] px-6 py-4 appearance-none outline-none cursor-pointer pr-10">
                <option>Buy</option>
                <option>Rent</option>
                <option>Lease</option>
              </select>
              <ChevronsUpDown size={15} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Price */}
          <div className="flex-1 w-full flex flex-col gap-2.5">
            <label className="text-[14px] font-medium text-gray-900 px-2 tracking-wide">Price</label>
            <div className="relative">
              <select className="w-full bg-[#f3f4f6] text-[15px] font-medium text-gray-600 rounded-[12px] px-6 py-4 appearance-none outline-none cursor-pointer pr-10">
                <option>$100k - $1M</option>
                <option>$1M - $5M</option>
                <option>$5M+</option>
              </select>
              <ChevronsUpDown size={15} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Location */}
          <div className="flex-1 w-full flex flex-col gap-2.5">
            <label className="text-[14px] font-medium text-gray-900 px-2 tracking-wide">Location</label>
            <div className="relative">
              <select className="w-full bg-[#f3f4f6] text-[15px] font-medium text-gray-600 rounded-[12px] px-6 py-4 appearance-none outline-none cursor-pointer pr-10">
                <option>Canada</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
              <ChevronsUpDown size={15} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Search Button */}
          <div className="w-full md:w-auto flex">
            <button className="bg-[#A0701F] hover:bg-[#8A5F19] text-white px-10 py-4 h-full rounded-[14px] flex items-center justify-center gap-2.5 text-[15px] font-medium transition-colors w-full md:w-auto shadow-md min-w-[160px]">
              <Search size={18} strokeWidth={2} />
              Search
            </button>
          </div>

        </div>
        </div>
    </section>
  );
}
