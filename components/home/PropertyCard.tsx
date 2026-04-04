"use client";

import { Bed, Bath, Square, MapPin, Heart, ArrowRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export interface PropertyData {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  type: string;
  tag?: string;
  gradient: string;
}

export default function PropertyCard({ property }: { property: PropertyData }) {
  const [liked, setLiked] = useState(false);

  return (
    <article
      className="group relative rounded-2xl overflow-hidden transition-all duration-400 cursor-pointer"
      style={{
        background: "var(--home-surface)",
        border: "1px solid var(--home-border)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(201,150,44,0.1)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.4)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.3)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.15)";
      }}
    >
      {/* Image Area */}
      <div
        className="relative h-52 overflow-hidden"
        style={{ background: property.gradient }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.8) 100%)",
          }}
        />

        {/* Tag */}
        {property.tag && (
          <span
            className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full"
            style={{
              background: "linear-gradient(135deg, #C9962C, #E5B94B)",
              color: "#080C18",
            }}
          >
            {property.tag}
          </span>
        )}

        {/* Type badge */}
        <span
          className="absolute top-3 right-12 text-xs font-medium px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(8,12,24,0.7)",
            color: "rgba(245,240,232,0.85)",
            border: "1px solid rgba(201,150,44,0.2)",
          }}
        >
          {property.type}
        </span>

        {/* Like */}
        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: liked ? "rgba(201,150,44,0.25)" : "rgba(8,12,24,0.6)",
            border: "1px solid rgba(201,150,44,0.2)",
          }}
          onClick={() => setLiked(!liked)}
          aria-label="Toggle favourite"
        >
          <Heart
            size={14}
            fill={liked ? "#C9962C" : "transparent"}
            stroke={liked ? "#C9962C" : "rgba(245,240,232,0.7)"}
          />
        </button>

        {/* Price overlay */}
        <div className="absolute bottom-3 left-4">
          <p
            className="text-xl font-bold"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#E5B94B",
              textShadow: "0 2px 8px rgba(0,0,0,0.6)",
            }}
          >
            {property.price}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3
            className="text-base font-semibold leading-snug group-hover:text-amber-400 transition-colors"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
          >
            {property.title}
          </h3>
        </div>
        <p
          className="text-xs flex items-center gap-1 mb-4"
          style={{ color: "var(--home-text-muted)" }}
        >
          <MapPin size={11} style={{ color: "var(--home-gold)" }} />
          {property.location}
        </p>

        {/* Divider */}
        <div
          className="w-full h-px mb-4"
          style={{ background: "var(--home-border)" }}
        />

        {/* Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span
              className="flex items-center gap-1 text-xs"
              style={{ color: "var(--home-text-muted)" }}
            >
              <Bed size={13} style={{ color: "var(--home-gold)" }} />
              {property.beds} Beds
            </span>
            <span
              className="flex items-center gap-1 text-xs"
              style={{ color: "var(--home-text-muted)" }}
            >
              <Bath size={13} style={{ color: "var(--home-gold)" }} />
              {property.baths} Baths
            </span>
            <span
              className="flex items-center gap-1 text-xs"
              style={{ color: "var(--home-text-muted)" }}
            >
              <Square size={13} style={{ color: "var(--home-gold)" }} />
              {property.sqft}
            </span>
          </div>
          <Link
            href={`/properties/${property.id}`}
            className="flex items-center gap-1 text-xs font-semibold transition-colors"
            style={{ color: "var(--home-gold)" }}
          >
            View <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
}
