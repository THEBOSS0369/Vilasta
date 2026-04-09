"use client";

import { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  Building, 
  Building2, 
  Search,
  Bed,
  Bath,
  Square
} from "lucide-react";
import { allProperties } from "@/lib/data/properties";
import { motion, AnimatePresence, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function FeaturedProperties() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLocation, setActiveLocation] = useState("All Locations");
  const [isLocationOpen, setIsLocationOpen] = useState(false);

  const categories = [
    { label: "All", icon: <Building2 size={16} strokeWidth={1.5} /> },
    { label: "Houses", icon: <Building2 size={16} strokeWidth={1.5} /> },
    { label: "Villas", icon: <Building size={16} strokeWidth={1.5} /> },
    { label: "Apartments", icon: <Building2 size={16} strokeWidth={1.5} /> },
  ];

  const locations = ["All Locations", "South Delhi", "North Delhi", "East Delhi", "West Delhi", "Gurgaon", "Noida"];

  const filteredProperties = useMemo(() => {
    let list = allProperties;
    if (activeCategory !== "All") {
      list = list.filter(p => p.category === activeCategory);
    }
    if (activeLocation !== "All Locations") {
      list = list.filter(p => p.location === activeLocation);
    }
    return list.slice(0, 3);
  }, [activeCategory, activeLocation]);

  return (
    <section className="pt-32 pb-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Header Content */}
        <FadeUp className="text-center mb-10">
          <h2 className="text-5xl md:text-6xl font-medium text-[#111827] mb-4 tracking-tight">
            Explore Our Property
          </h2>
          <p className="text-gray-500 text-[15px]">
            We help you discover elegant, high-quality homes . We help you discover homes
          </p>
        </FadeUp>

        {/* Filter Bar */}
        <FadeUp delay={0.1} className="flex flex-col xl:flex-row items-center justify-center relative gap-6 mb-12 w-full">
          {/* Main Search / Filters (Centered) */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full xl:w-auto">
            {/* Location Dropdown - Hidden on Mobile */}
            <div className="relative hidden xl:block">
              <div 
                onClick={() => setIsLocationOpen(!isLocationOpen)}
                className="flex items-center justify-between gap-4 border border-gray-200 rounded-[14px] pl-2 pr-4 py-2 bg-white min-w-[220px] cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[12px] bg-black flex items-center justify-center">
                    <MapPin size={14} className="text-white" />
                  </div>
                  <span className="text-gray-900 font-medium text-[14px]">{activeLocation}</span>
                </div>
                <div className="flex flex-col -space-y-1 text-gray-400">
                  <ChevronUp size={12} />
                  <ChevronDown size={12} />
                </div>
              </div>
              
              {/* Dropdown Menu */}
              <AnimatePresence>
                {isLocationOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-[110%] left-0 w-full bg-white border border-gray-200 rounded-[14px] shadow-lg z-50 py-2 overflow-hidden"
                  >
                    {locations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setActiveLocation(loc);
                          setIsLocationOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-[14px] transition-colors ${
                          activeLocation === loc 
                            ? 'bg-gray-100 font-medium text-gray-900' 
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Categories - Hidden on Mobile */}
            <div className="grid grid-cols-2 lg:flex lg:flex-row items-center gap-2 w-full lg:w-auto justify-center hidden xl:flex">
              {categories.map((cat) => (
                <button 
                  key={cat.label}
                  onClick={() => setActiveCategory(cat.label)}
                  className={`flex items-center justify-center gap-2 border border-gray-200 rounded-[14px] px-2 sm:px-5 py-2.5 text-[13px] sm:text-sm transition-colors w-full lg:w-auto ${
                    activeCategory === cat.label 
                      ? 'bg-gray-100 text-gray-900 font-medium' 
                      : 'text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Search Button */}
            <Link href="/properties" className="flex items-center justify-center gap-2 bg-black rounded-[14px] px-8 py-3 w-full lg:w-auto text-white text-[15px] font-medium hover:bg-black/80 transition-colors ml-0 lg:ml-2 shadow-md">
              <Search size={16} /> See All Properties
            </Link>
          </div>
        </FadeUp>

        {/* Cards Grid */}
        <FadeUp delay={0.15}>
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            <AnimatePresence mode="popLayout">
              {filteredProperties.length === 0 ? (
                 <motion.div 
                   initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                   className="col-span-1 md:col-span-3 py-20 flex justify-center items-center rounded-[32px] bg-gray-50 border border-gray-100"
                 >
                    <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
                 </motion.div>
              ) : filteredProperties.map((prop) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  key={prop.id}
                >
                  <Link href={`/properties/${prop.id}`} className="block group h-full">
                    <div className="rounded-[32px] overflow-hidden relative h-[500px] lg:h-[600px] shadow-sm border border-transparent hover:border-gray-200 bg-gray-100 w-full">
                    <img 
                      src={prop.image} 
                      alt={prop.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Category badging */}
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                      <span className="bg-black text-white text-[13px] px-4 py-1.5 rounded-full font-medium">{prop.category}</span>
                      <span className="bg-white text-black text-[13px] px-4 py-1.5 rounded-full font-medium shadow-sm">{prop.type}</span>
                    </div>

                    {/* Glassy Overlay - Visible by default on mobile, Hover reveal on desktop */}
                    <div className="absolute inset-x-4 bottom-4 h-auto pt-8 md:pt-0 md:h-[240px] bg-black/40 backdrop-blur-[12px] rounded-[24px] p-6 flex flex-col justify-end border border-white/10 shadow-xl opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-8 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-500 ease-out">
                      <h3 className="text-[22px] md:text-[26px] font-medium text-white mb-2 leading-tight">{prop.title}</h3>
                      <div className="flex justify-between items-center mb-4 md:mb-6">
                        <p className="flex items-center gap-1.5 text-gray-300 text-[14px] md:text-[15px]"><MapPin size={16}/> {prop.location}</p>
                        <p className="text-[20px] md:text-[22px] font-semibold text-white tracking-tight">{prop.priceDisplay}</p>
                      </div>

                      <div className="hidden md:flex items-center gap-3 md:gap-4 text-gray-200 text-[13px] md:text-[14px] mb-4 md:mb-6 font-light">
                        <div className="flex items-center gap-1.5">
                          <Bed size={16} strokeWidth={1.5}/> <span>{prop.beds} <span className="hidden sm:inline">Beds</span></span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Bath size={16} strokeWidth={1.5}/> <span>{prop.baths} <span className="hidden sm:inline">Baths</span></span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Square size={14} strokeWidth={1.5}/> <span>{prop.sqft} <span className="hidden sm:inline">Sqft</span></span>
                        </div>
                      </div>

                      <div className="hidden md:block w-full text-center bg-white text-black py-3.5 rounded-[14px] text-[15px] font-medium shadow-md group-hover:bg-white/90 transition-colors">
                        Details
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </FadeUp>
      </div>
    </section>
  );
}
