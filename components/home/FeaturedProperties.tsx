"use client";

import { ArrowRight, ArrowLeft } from "lucide-react";

export default function FeaturedProperties() {
  const tabs = ["Best Selling", "Villas", "Houses", "Apartments", "Resorts"];

  return (
    <section className="py-24 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Content */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Explore Our Property
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Here you can explore our properties, villas, apartments and resorts perfectly matched to your lifestyle.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <span className="flex gap-1.5 mr-4 opacity-50">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 block" />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 block" />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 block" />
            </span>
            {tabs.map((tab, i) => (
              <button
                key={tab}
                className={`text-xs font-semibold px-5 py-2.5 rounded-full border transition-colors ${
                  i === 0
                    ? "border-gray-200 bg-white text-gray-900 shadow-sm"
                    : "border-transparent text-gray-400 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button className="btn-gold px-6 py-2.5 text-xs rounded-full">
              See All
            </button>
            <div className="flex items-center gap-1.5">
              <button className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-colors">
                <ArrowLeft size={14} />
              </button>
              <button className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-colors">
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Special Dark Card */}
          <div className="bg-[#111827] rounded-[32px] p-4 flex flex-col group cursor-pointer">
            <div className="w-full h-64 rounded-[24px] overflow-hidden mb-5">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Serenity Creek Property" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-3 pb-3">
              <h3 className="text-xl font-bold text-white mb-2">Serenity Creek Property</h3>
              <p className="text-xs text-gray-400 mb-6">Mumbai, India</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Buy For</p>
                  <p className="text-lg font-bold text-white">₹8.5 Cr</p>
                </div>
                <button className="btn-gold px-6 py-2.5 text-xs rounded-full">
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Image Overlays */}
          <div className="rounded-[32px] overflow-hidden relative group cursor-pointer h-[420px]">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Coastal Breeze Estate" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Coastal Breeze Estate</h3>
              <p className="text-sm text-gray-300">Goa, India</p>
            </div>
          </div>

          {/* Card 3: Image Overlays */}
          <div className="rounded-[32px] overflow-hidden relative group cursor-pointer h-[420px]">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Timber Wolf Cabin" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Timber Wolf Cabin</h3>
              <p className="text-sm text-gray-300">Pune, India</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
