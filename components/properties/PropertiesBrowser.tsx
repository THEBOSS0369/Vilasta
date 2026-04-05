"use client";

import React, { useState, useMemo } from "react";
import { Bed, Bath, Square, MapPin } from "lucide-react";

// Mock Data
const allProperties = [
  {
    id: 1,
    title: "South Sunlight Apartment",
    location: "Staten Island",
    price: 1200,
    priceDisplay: "$1,200/mo",
    beds: 4,
    baths: 2,
    sqft: 1600,
    type: "Rent",
    category: "Apartments",
    agent: {
      name: "Rachel Gray",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
    },
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Marble House",
    location: "Queens",
    price: 550000,
    priceDisplay: "$550,000",
    beds: 4,
    baths: 3,
    sqft: 2500,
    type: "Sell",
    category: "Houses",
    agent: {
      name: "Steve Parker",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
    },
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Panoramic Penthouse",
    location: "Manhattan",
    price: 8500,
    priceDisplay: "$8,500/mo",
    beds: 3,
    baths: 3,
    sqft: 2100,
    type: "Rent",
    category: "Apartments",
    agent: {
      name: "Rachel Gray",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
    },
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Eco-Friendly Villa",
    location: "Staten Island",
    price: 1250000,
    priceDisplay: "$1,250,000",
    beds: 5,
    baths: 4,
    sqft: 3200,
    type: "Sell",
    category: "Villas",
    agent: {
      name: "Daniel Wong",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
    },
    image: "https://framerusercontent.com/images/zbnP66tSHsG2ITsRRkXMS0DtIw.jpg?scale-down-to=1024&width=1300&height=817"
  },
  {
    id: 5,
    title: "Williamsburg Condo",
    location: "Brooklyn",
    price: 850000,
    priceDisplay: "$850,000",
    beds: 2,
    baths: 2,
    sqft: 1100,
    type: "Sell",
    category: "Condos",
    agent: {
      name: "Steve Parker",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
    },
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Hudson River Estate",
    location: "The Bronx",
    price: 4500000,
    priceDisplay: "$4,500,000",
    beds: 6,
    baths: 6,
    sqft: 8500,
    type: "Sell",
    category: "Villas",
    agent: {
      name: "Emma Johnson",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80"
    },
    image: "https://framerusercontent.com/images/BCsBn4mJ5TslXew2e8cpiTNDhLo.jpg?width=841&height=533"
  }
];

const FilterPill = ({ label, isActive, onClick }: { label: string, isActive: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-2 text-[14px] font-medium rounded-full transition-all duration-200 
      ${isActive 
        ? 'bg-[#111827] text-white' 
        : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200'}`}
  >
    {label}
  </button>
);

export default function PropertiesBrowser() {
  const [activeType, setActiveType] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLocation, setActiveLocation] = useState("All");
  const [activePrice, setActivePrice] = useState("All");

  const filteredProperties = useMemo(() => {
    return allProperties.filter(p => {
      const typeMatch = activeType === "All" || p.type === activeType;
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      const locMatch = activeLocation === "All" || p.location === activeLocation;
      
      let priceMatch = true;
      if (activePrice === "Under $5k") priceMatch = p.price < 5000;
      if (activePrice === "$5k - $500k") priceMatch = p.price >= 5000 && p.price <= 500000;
      if (activePrice === "Over $500k") priceMatch = p.price > 500000;
      
      return typeMatch && catMatch && locMatch && priceMatch;
    });
  }, [activeType, activeCategory, activeLocation, activePrice]);

  return (
    <section className="pt-40 pb-24 bg-white">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
              </div>
              <span className="text-[14px] font-semibold text-[#111827] tracking-widest uppercase mb-0">LATEST PROPERTIES</span>
            </div>

            <h1 className="text-5xl md:text-[64px] lg:text-[72px] font-medium text-[#111827] leading-[1.1] tracking-tight">
              Fresh on the market
            </h1>
          </div>

          <div className="flex-1 max-w-md pt-2 text-left md:text-right">
            <p className="text-gray-600 text-[18px] md:text-[20px] leading-relaxed font-light md:text-left">
              Stay ahead of the curve with our newest listings <br/> — handpicked homes and investments recently added to the market.
            </p>
          </div>
        </div>

        {/* Dashboard Frame */}
        <div className="flex flex-col lg:flex-row lg:justify-between items-start gap-12 lg:gap-0">
          
          {/* Left Filter Sidebar */}
          <div className="w-full lg:w-[28%] shrink-0 border border-gray-200/80 rounded-[32px] p-8 shadow-sm bg-white">
            <h2 className="text-[24px] font-medium text-[#111827] mb-2">Explore : All</h2>
            <p className="text-gray-500 text-[15px] leading-relaxed font-light mb-8">
              Browse our latest properties — from cozy family homes to luxury estates. Each listing is carefully selected to match different lifestyles and budgets.
            </p>

            {/* Filters */}
            <div className="space-y-8">
              
              {/* Type Filter */}
              <div>
                <h3 className="text-[18px] font-medium text-[#111827] mb-4">Type</h3>
                <div className="flex flex-wrap gap-3">
                  {["All", "Sell", "Rent"].map(t => (
                    <FilterPill key={t} label={t} isActive={activeType === t} onClick={() => setActiveType(t)} />
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <h3 className="text-[18px] font-medium text-[#111827] mb-4">Category</h3>
                <div className="flex flex-wrap gap-3">
                  {["All", "Apartments", "Condos", "Houses", "Villas"].map(c => (
                    <FilterPill key={c} label={c} isActive={activeCategory === c} onClick={() => setActiveCategory(c)} />
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <h3 className="text-[18px] font-medium text-[#111827] mb-4">Location</h3>
                <div className="flex flex-wrap gap-3">
                  {["All", "Brooklyn", "Manhattan", "Queens", "Staten Island", "The Bronx"].map(l => (
                    <FilterPill key={l} label={l} isActive={activeLocation === l} onClick={() => setActiveLocation(l)} />
                  ))}
                </div>
              </div>

              {/* Price Filter (Extra) */}
              <div>
                <h3 className="text-[18px] font-medium text-[#111827] mb-4">Price</h3>
                <div className="flex flex-wrap gap-3">
                  {["All", "Under $5k", "$5k - $500k", "Over $500k"].map(p => (
                    <FilterPill key={p} label={p} isActive={activePrice === p} onClick={() => setActivePrice(p)} />
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right Properties Grid */}
          <div className="w-full lg:w-[66%] grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredProperties.length === 0 ? (
               <div className="col-span-1 md:col-span-2 py-20 flex justify-center items-center rounded-[32px] bg-gray-50 border border-gray-100">
                  <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
               </div>
            ) : filteredProperties.map((prop) => (
              <div 
                key={prop.id} 
                className="bg-[#FAFAFA] rounded-[32px] p-4 flex flex-col group transition-all duration-300 hover:shadow-md cursor-pointer border border-transparent hover:border-gray-200"
              >
                {/* Image & Pill Badges */}
                <div className="w-full aspect-[4/3] rounded-[24px] overflow-hidden relative mb-5 bg-gray-200">
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    <span className="bg-black text-white text-[13px] px-4 py-1.5 rounded-full font-medium">{prop.category}</span>
                    <span className="bg-white text-black text-[13px] px-4 py-1.5 rounded-full font-medium shadow-sm">{prop.type}</span>
                  </div>
                  <img src={prop.image} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>

                {/* Content */}
                <div className="px-2 pb-2">
                  <div className="flex items-center gap-1.5 text-gray-400 mb-2">
                    <MapPin size={16} strokeWidth={2}/>
                    <span className="text-[15px]">{prop.location}</span>
                  </div>
                  
                  <h3 className="text-[26px] font-medium text-[#111827] mb-4 leading-tight">
                    {prop.title}
                  </h3>

                  {/* Bed/Bath/Sqft */}
                  <div className="flex items-center gap-6 text-gray-500 text-[15px] mb-8 font-light">
                    <div className="flex items-center gap-2">
                      <Bed size={18} strokeWidth={1.5} className="text-gray-400"/> Beds: <span className="font-medium text-[#111827]">{prop.beds}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath size={18} strokeWidth={1.5} className="text-gray-400"/> Baths: <span className="font-medium text-[#111827]">{prop.baths}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Square size={16} strokeWidth={1.5} className="text-gray-400"/> Sqft: <span className="font-medium text-[#111827]">{prop.sqft}</span>
                    </div>
                  </div>

                  {/* Agent & Price Footer */}
                  <div className="flex items-center justify-between border-t border-gray-200/60 pt-5">
                    <div className="flex items-center gap-3">
                      <img src={prop.agent.image} alt={prop.agent.name} className="w-10 h-10 rounded-full object-cover"/>
                      <span className="text-[15px] text-gray-600 font-medium">{prop.agent.name}</span>
                    </div>
                    <div className="text-[26px] font-semibold text-[#111827]">
                      {prop.priceDisplay}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
