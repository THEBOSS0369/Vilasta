"use client";

import Link from "next/link";
import PropertyCard, { type PropertyData } from "./PropertyCard";
import { ArrowRight } from "lucide-react";

const properties: PropertyData[] = [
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
    gradient:
      "linear-gradient(135deg, #1a2a4a 0%, #2d1b69 50%, #0a192f 100%)",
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
    gradient:
      "linear-gradient(135deg, #1a3a2a 0%, #0d4a30 50%, #0a1f15 100%)",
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
    gradient:
      "linear-gradient(135deg, #3a2a0a 0%, #5c3d0a 50%, #1f1508 100%)",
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
    gradient:
      "linear-gradient(135deg, #1a1a3a 0%, #0d0d4a 50%, #080815 100%)",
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
    gradient:
      "linear-gradient(135deg, #0a2a3a 0%, #0d3a4a 40%, #0a1520 100%)",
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
    gradient:
      "linear-gradient(135deg, #2a1a0a 0%, #3d2808 50%, #160f04 100%)",
  },
];

export default function FeaturedProperties() {
  return (
    <section
      id="properties"
      className="py-24 px-6 lg:px-10"
      style={{ background: "var(--home-bg-2)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: "var(--home-gold)" }}
            >
              ✦ Curated Selection
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
            >
              Featured
              <br />
              <span className="gold-text italic">Properties</span>
            </h2>
          </div>
          <Link
            href="/properties"
            className="btn-gold-outline px-6 py-3 rounded-xl text-sm flex items-center gap-2 self-start md:self-auto"
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
