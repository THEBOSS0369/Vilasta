"use client";

import Link from "next/link";
import { Share2, MessageCircle, Globe, Rss } from "lucide-react";

export default function HomeFooter() {
  return (
    <footer className="bg-white pt-20 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 border-t border-gray-100 pt-16">
        
        {/* Top Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div
                className="w-5 h-5 rounded-sm flex items-center justify-center transform rotate-45"
                style={{ background: "var(--home-gold)" }}
              >
                <div className="w-2 h-2 bg-white transform -rotate-45" />
              </div>
              <span
                className="text-xl font-bold tracking-tight"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "var(--home-text)",
                }}
              >
                Vilasta
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              We have built a reputation of delivering premium luxury homes that cater to the most discerning clients across India.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h4 className="text-gray-900 font-bold mb-4 tracking-wide text-sm">Quick Links</h4>
              <ul className="flex flex-col gap-3">
                <li><Link href="/" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Home</Link></li>
                <li><Link href="/properties" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Villas</Link></li>
                <li><Link href="/properties" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Apartments</Link></li>
                <li><Link href="/about" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 font-bold mb-4 tracking-wide text-sm">Services We Provide</h4>
              <ul className="flex flex-col gap-3">
                <li><Link href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Escrow</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Legal Help</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Architecture</Link></li>
                <li><Link href="/contact" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 font-bold mb-4 tracking-wide text-sm">Company Info</h4>
              <ul className="flex flex-col gap-3">
                <li><Link href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Careers</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">T&C</Link></li>
                <li><Link href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 font-bold mb-4 tracking-wide text-sm">Follow Us</h4>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Facebook</a>
                <a href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">LinkedIn</a>
                <a href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Twitter</a>
                <a href="#" className="text-gray-500 hover:text-[var(--home-gold)] text-sm transition-colors">Instagram</a>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Large Bottom Image */}
      <div className="w-full h-40 md:h-64 lg:h-80 w-full relative">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Roof architecture" 
          className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
        />
        {/* Gradient fade to merge image with bottom border if wanted */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-100 bg-white relative z-10">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">© 2024 Vilasta Estate. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Share2 size={16} className="text-gray-400 hover:text-[var(--home-gold)] cursor-pointer transition-colors" />
            <MessageCircle size={16} className="text-gray-400 hover:text-[var(--home-gold)] cursor-pointer transition-colors" />
            <Globe size={16} className="text-gray-400 hover:text-[var(--home-gold)] cursor-pointer transition-colors" />
            <Rss size={16} className="text-gray-400 hover:text-[var(--home-gold)] cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}
