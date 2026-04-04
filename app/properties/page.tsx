import type { Metadata } from "next";
import Link from "next/link";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import PropertyCard, { type PropertyData } from "@/components/home/PropertyCard";
import { SlidersHorizontal, Filter } from "lucide-react";

export const metadata: Metadata = {
  title: "Luxury Properties | Vilasta Real Estate",
  description:
    "Browse Vilasta's curated collection of luxury villas, penthouses and apartments across India's most prestigious cities.",
};

const allProperties: PropertyData[] = [
  {
    id: "skyline-penthouse",
    title: "Skyline Penthouse — Bandra West",
    location: "Bandra West, Mumbai",
    price: "₹12.5 Cr",
    beds: 4,
    baths: 5,
    sqft: "4,200 sq.ft",
    type: "Penthouse",
    tag: "Exclusive",
    gradient: "linear-gradient(135deg, #1a2a4a 0%, #2d1b69 50%, #0a192f 100%)",
  },
  {
    id: "green-valley-villa",
    title: "Green Valley Estate — Jubilee Hills",
    location: "Jubilee Hills, Hyderabad",
    price: "₹8.8 Cr",
    beds: 5,
    baths: 6,
    sqft: "6,500 sq.ft",
    type: "Villa",
    tag: "Trending",
    gradient: "linear-gradient(135deg, #1a3a2a 0%, #0d4a30 50%, #0a1f15 100%)",
  },
  {
    id: "heritage-manor",
    title: "Heritage Manor — Koregaon Park",
    location: "Koregaon Park, Pune",
    price: "₹6.2 Cr",
    beds: 4,
    baths: 4,
    sqft: "3,800 sq.ft",
    type: "Villa",
    gradient: "linear-gradient(135deg, #3a2a0a 0%, #5c3d0a 50%, #1f1508 100%)",
  },
  {
    id: "urban-loft-dlf",
    title: "Urban Loft — DLF Cyber City",
    location: "DLF Phase 2, Gurugram",
    price: "₹4.5 Cr",
    beds: 3,
    baths: 3,
    sqft: "2,200 sq.ft",
    type: "Apartment",
    tag: "New",
    gradient: "linear-gradient(135deg, #1a1a3a 0%, #0d0d4a 50%, #080815 100%)",
  },
  {
    id: "coastal-retreat",
    title: "Coastal Retreat — Candolim",
    location: "Candolim, Goa",
    price: "₹3.9 Cr",
    beds: 3,
    baths: 3,
    sqft: "2,800 sq.ft",
    type: "Villa",
    gradient: "linear-gradient(135deg, #0a2a3a 0%, #0d3a4a 40%, #0a1520 100%)",
  },
  {
    id: "golden-residency",
    title: "Golden Residency — Whitefield",
    location: "Whitefield, Bengaluru",
    price: "₹5.1 Cr",
    beds: 4,
    baths: 4,
    sqft: "3,100 sq.ft",
    type: "Apartment",
    gradient: "linear-gradient(135deg, #2a1a0a 0%, #3d2808 50%, #160f04 100%)",
  },
  {
    id: "river-view-tower",
    title: "River View Tower — Koramangala",
    location: "Koramangala, Bengaluru",
    price: "₹7.3 Cr",
    beds: 4,
    baths: 4,
    sqft: "3,600 sq.ft",
    type: "Penthouse",
    gradient: "linear-gradient(135deg, #1a0a2a 0%, #2d1550 40%, #0a0415 100%)",
  },
  {
    id: "south-delhi-estate",
    title: "South Delhi Estate — Defence Colony",
    location: "Defence Colony, New Delhi",
    price: "₹15.0 Cr",
    beds: 6,
    baths: 7,
    sqft: "8,000 sq.ft",
    type: "Villa",
    tag: "Exclusive",
    gradient: "linear-gradient(135deg, #2a1a0a 0%, #4a2d10 50%, #1a0f05 100%)",
  },
  {
    id: "sea-face-apartment",
    title: "Marine Lines Sea Face — Worli",
    location: "Worli, Mumbai",
    price: "₹9.5 Cr",
    beds: 3,
    baths: 4,
    sqft: "2,900 sq.ft",
    type: "Apartment",
    gradient: "linear-gradient(135deg, #0a1a2a 0%, #0d2a40 50%, #04101a 100%)",
  },
];

const types = ["All Types", "Villa", "Apartment", "Penthouse", "Commercial"];
const cities = ["All Cities", "Mumbai", "Bengaluru", "Hyderabad", "Delhi", "Pune", "Goa"];

export default function PropertiesPage() {
  return (
    <main className="home-page">
      <HomeNavbar />

      {/* Page Header */}
      <section
        className="relative pt-32 pb-16 px-6 lg:px-10 overflow-hidden"
        style={{ borderBottom: "1px solid rgba(201,150,44,0.1)" }}
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,150,44,0.1) 0%, transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "var(--home-gold)" }}
          >
            ✦ Curated Collection
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
          >
            Luxury{" "}
            <span className="gold-text italic">Properties</span>
          </h1>
          <p className="text-lg max-w-2xl" style={{ color: "var(--home-text-muted)" }}>
            {allProperties.length} exclusive properties across India's most prestigious addresses
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div
        className="sticky top-20 z-40 px-6 lg:px-10 py-4"
        style={{
          background: "rgba(8,12,24,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(201,150,44,0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">
          <div
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-xl"
            style={{
              background: "rgba(201,150,44,0.08)",
              border: "1px solid rgba(201,150,44,0.2)",
              color: "var(--home-gold)",
            }}
          >
            <Filter size={13} />
            Filter
          </div>
          {types.map((type) => (
            <button
              key={type}
              className="px-4 py-2 rounded-xl text-xs font-medium"
              style={{
                background: type === "All Types" ? "rgba(201,150,44,0.15)" : "rgba(201,150,44,0.05)",
                border: `1px solid ${type === "All Types" ? "rgba(201,150,44,0.35)" : "rgba(201,150,44,0.1)"}`,
                color: type === "All Types" ? "var(--home-gold)" : "var(--home-text-muted)",
              }}
            >
              {type}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 text-sm" style={{ color: "var(--home-text-muted)" }}>
            <SlidersHorizontal size={13} />
            Sort: Price High-Low
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-16 px-6 lg:px-10" style={{ background: "var(--home-bg-2)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
}
