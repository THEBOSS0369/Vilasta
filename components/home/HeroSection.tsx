"use client";

import { useState, useRef, useEffect } from "react";
import { Search, ChevronsUpDown } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRouter } from "next/navigation";

// ── Shared easing curve (Apple's "spring-like" ease) ──
const EASE = [0.16, 1, 0.3, 1] as const;

// ── Stagger container for hero text lines ──
const textContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const textLine = {
  hidden: { opacity: 0, y: 36, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
  },
};

// ── Dropdown Component ──
const CustomDropdown = ({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div className="flex-1 w-full flex flex-col gap-2.5 relative" ref={dropdownRef}>
      <label className="text-[14px] font-medium text-gray-900 px-2 tracking-wide">{label}</label>
      <div
        className="w-full bg-[#f3f4f6] text-[15px] font-medium text-gray-600 rounded-[12px] px-6 py-4 cursor-pointer flex items-center justify-between transition-colors hover:bg-gray-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="truncate pr-2">{value}</span>
        <ChevronsUpDown size={15} className="text-gray-400 flex-shrink-0" />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-[88px] left-0 w-full bg-white border border-gray-100 rounded-[12px] shadow-[0_15px_40px_rgba(0,0,0,0.12)] z-50 overflow-hidden flex flex-col py-2"
          >
            {options.map((opt) => (
              <div
                key={opt}
                className={`px-6 py-3 cursor-pointer text-[14px] font-medium transition-colors ${
                  value === opt
                    ? "bg-gray-50 text-gray-900"
                    : "text-gray-600 hover:bg-[#f3f4f6] hover:text-gray-900"
                }`}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
              >
                {opt}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Main Section ──
export default function HeroSection() {
  const router = useRouter();
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [price, setPrice] = useState("All");
  const [location, setLocation] = useState("All");

  // Scroll-triggered ref for the search card
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef, { once: true, amount: 0.3 });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (type !== "All") params.set("type", type);
    if (price !== "All") params.set("price", price);
    if (location !== "All") params.set("location", location);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section id="hero" className="relative w-full overflow-visible mb-20 md:mb-24">

      {/* Background Image */}
      <motion.img
        src="/images/Hero_2.webp"
        alt="Modern luxury homes"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="w-full h-auto min-h-[85vh] md:min-h-[700px] object-cover block z-0"
      />

      {/* Text Content — staggered lines */}
      <motion.div
        variants={textContainer}
        initial="hidden"
        animate="show"
        className="absolute inset-x-0 top-0 z-10 pt-32 md:pt-48 px-6 lg:px-10 flex flex-col items-center text-center"
      >
        <motion.h1
          variants={textLine}
          className="text-[40px] leading-[1.2] md:text-[52px] lg:text-[72px] font-bold mb-5 md:mb-6 tracking-tight leading-tight"
          style={{ color: "var(--home-text)" }}
        >
          Discover Homes Built on<br className="hidden md:block" /> Trust &amp; Elegance
        </motion.h1>

        <motion.p
          variants={textLine}
          className="text-gray-700 font-medium max-w-[90%] md:max-w-xl lg:max-w-2xl mx-auto text-[15px] md:text-[17px] lg:text-[18px] leading-[1.6] md:leading-relaxed mb-10"
        >
          Find your dream home with ease. We offer an extensive selection of premium
          properties across India to suit every lifestyle and budget.
        </motion.p>
      </motion.div>

      {/* Floating Search Card — scroll-triggered */}
      <div
        ref={cardRef}
        className="relative -mt-8 z-20 w-full max-w-[1600px] mx-auto px-6 lg:px-12 md:mt-0 md:absolute md:-bottom-[66px] md:left-1/2 md:-translate-x-1/2"
      >
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.98 }}
          animate={
            cardInView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 48, scale: 0.98 }
          }
          transition={{ duration: 0.85, ease: EASE }}
          className="bg-white rounded-[24px] p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] flex flex-col md:flex-row items-end justify-between gap-5 border border-gray-50"
        >
          <CustomDropdown
            label="Category"
            value={category}
            onChange={setCategory}
            options={["All", "Apartments", "Houses", "Villas", "Condos"]}
          />
          <CustomDropdown
            label="Type"
            value={type}
            onChange={setType}
            options={["All", "Buy", "Rent"]}
          />
          <CustomDropdown
            label="Price"
            value={price}
            onChange={setPrice}
            options={["All", "Under 2 Cr", "2 Cr - 5 Cr", "5 Cr - 10 Cr", "Above 10 Cr"]}
          />
          <CustomDropdown
            label="Location"
            value={location}
            onChange={setLocation}
            options={["All", "South Delhi", "North Delhi", "East Delhi", "West Delhi", "Gurgaon", "Noida"]}
          />

          {/* Search Button */}
          <div className="flex-1 w-full flex flex-col justify-end">
            <button
              onClick={handleSearch}
              className="bg-black hover:bg-black/80 text-white px-10 py-4 h-[56px] rounded-[12px] flex items-center justify-center gap-2.5 text-[16px] font-medium transition-colors w-full shadow-md"
            >
              <Search size={19} strokeWidth={2.5} />
              Search
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
