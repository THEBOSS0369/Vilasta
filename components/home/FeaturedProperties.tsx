"use client";

import Link from "next/link";
import { 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  Building, 
  Building2, 
  SlidersHorizontal, 
  Search,
  MousePointer2
} from "lucide-react";

export default function FeaturedProperties() {
  return (
    <section className="pt-32 pb-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Header Content */}
        <div className="text-center mb-10">
          <h2 className="text-5xl md:text-6xl font-medium text-[#111827] mb-4 tracking-tight">
            Explore Our Property
          </h2>
          <p className="text-gray-500 text-[15px]">
            We help you discover elegant, high-quality homes . We help you discover homes
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col xl:flex-row items-center justify-center relative gap-6 mb-12 w-full">
          {/* Main Search / Filters (Centered) */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full xl:w-auto">
            {/* Location Dropdown Mock */}
            <div className="flex items-center justify-between gap-4 border border-gray-200 rounded-[14px] pl-2 pr-4 py-2 bg-white min-w-[220px]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[12px] bg-black flex items-center justify-center">
                  <MapPin size={14} className="text-white" />
                </div>
                <span className="text-gray-400 text-[14px]">Stockholm, Sweden</span>
              </div>
              <div className="flex flex-col -space-y-1 text-gray-400">
                <ChevronUp size={12} />
                <ChevronDown size={12} />
              </div>
            </div>

            {/* Categories */}
            <div className="grid grid-cols-2 md:flex md:flex-row items-center gap-2 w-full md:w-auto justify-center">
              <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-[14px] px-2 sm:px-5 py-2.5 text-gray-400 text-[13px] sm:text-sm hover:bg-gray-50 transition-colors w-full md:w-auto">
                <Building2 size={16} strokeWidth={1.5} /> House
              </button>
              <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-[14px] px-2 sm:px-5 py-2.5 text-gray-400 text-[13px] sm:text-sm hover:bg-gray-50 transition-colors w-full md:w-auto">
                <Building size={16} strokeWidth={1.5} /> Hotel
              </button>
              <button className="flex items-center justify-center gap-2 border border-gray-200 bg-gray-100 rounded-[14px] px-2 sm:px-5 py-2.5 text-gray-900 font-medium text-[13px] sm:text-sm w-full md:w-auto">
                <Building size={16} strokeWidth={1.5} /> Villa
              </button>
              <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-[14px] px-2 sm:px-5 py-2.5 text-gray-400 text-[13px] sm:text-sm hover:bg-gray-50 transition-colors w-full md:w-auto">
                <Building2 size={16} strokeWidth={1.5} /> Apartment
              </button>
            </div>

            {/* Filter */}
            {/* <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-6 py-2.5 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors xl:ml-2">
              <SlidersHorizontal size={14} /> Filter
            </button> */}
            {/* Search Button */}
            <Link href="/properties" className="flex items-center justify-center gap-2 bg-[#A0701F] rounded-[14px] px-8 py-3 w-full md:w-auto text-white text-[15px] font-medium hover:bg-[#8A5F19] transition-colors ml-0 xl:ml-2 shadow-md">
              <Search size={16} /> See All Properties
            </Link>
          </div>

          {/* Right Sort (Absolute on large screens to keep center balanced) */}
          {/* <div className="flex items-center gap-2 text-[14px] text-gray-400 xl:absolute xl:right-0">
            Short by: <span className="text-gray-900 font-medium cursor-pointer flex items-center gap-1.5 ml-1">Popular <div className="flex flex-col -space-y-1 text-gray-900"><ChevronUp size={12} /><ChevronDown size={12} /></div></span>
          </div> */}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          
          {/* Card 1 */}
          <div className="rounded-[32px] overflow-hidden relative group h-[500px] lg:h-[600px] shadow-sm cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Serenity Heights Villas" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Glassy Overlay (Hover Reveal) */}
            <div className="absolute inset-x-4 bottom-4 h-[210px] bg-black/40 backdrop-blur-[12px] rounded-[24px] p-6 flex flex-col justify-end border border-white/10 shadow-xl opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
              <h3 className="text-[26px] font-medium text-white mb-2 leading-tight">Serenity Heights Villas</h3>
              <div className="flex justify-between items-center mb-6">
                <p className="flex items-center gap-1.5 text-gray-300 text-[15px]"><MapPin size={16}/> Bogor Tengah</p>
                <p className="text-[22px] font-semibold text-white tracking-tight">$250,000</p>
              </div>
              <Link href="/properties" className="w-full block text-center bg-[#A0701F] text-white py-3.5 rounded-[14px] text-[15px] font-medium shadow-md hover:bg-[#8A5F19] transition-colors">
                Details
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-[32px] overflow-hidden relative group h-[500px] lg:h-[600px] shadow-sm cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Coastal Breeze Estate" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Glassy Overlay (Hover Reveal) */}
            <div className="absolute inset-x-4 bottom-4 h-[210px] bg-black/40 backdrop-blur-[12px] rounded-[24px] p-6 flex flex-col justify-end border border-white/10 shadow-xl opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
              <h3 className="text-[26px] font-medium text-white mb-2 leading-tight">Coastal Breeze Estate</h3>
              <div className="flex justify-between items-center mb-6">
                <p className="flex items-center gap-1.5 text-gray-300 text-[15px]"><MapPin size={16}/> Goa, India</p>
                <p className="text-[22px] font-semibold text-white tracking-tight">$450,000</p>
              </div>
              <Link href="/properties" className="w-full block text-center bg-[#A0701F] text-white py-3.5 rounded-[14px] text-[15px] font-medium shadow-md hover:bg-[#8A5F19] transition-colors">
                Details
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-[32px] overflow-hidden relative group h-[500px] lg:h-[600px] shadow-sm cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Timber Wolf Cabin" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Glassy Overlay (Hover Reveal) */}
            <div className="absolute inset-x-4 bottom-4 h-[210px] bg-black/40 backdrop-blur-[12px] rounded-[24px] p-6 flex flex-col justify-end border border-white/10 shadow-xl opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
              <h3 className="text-[26px] font-medium text-white mb-2 leading-tight">Timber Wolf Cabin</h3>
              <div className="flex justify-between items-center mb-6">
                <p className="flex items-center gap-1.5 text-gray-300 text-[15px]"><MapPin size={16}/> Pune, India</p>
                <p className="text-[22px] font-semibold text-white tracking-tight">$120,000</p>
              </div>
              <Link href="/properties" className="w-full block text-center bg-[#A0701F] text-white py-3.5 rounded-[14px] text-[15px] font-medium shadow-md hover:bg-[#8A5F19] transition-colors">
                Details
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
