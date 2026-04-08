"use client";

import Link from "next/link";
import { Hexagon } from "lucide-react";

export default function AcademyFooter() {
  return (
    <footer className="bg-[#edf3f5] pt-24 pb-12">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Top Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-6 md:pr-8">
            <Link href="/academy" className="flex items-center gap-2">
              {/* <div className="flex items-center justify-center text-[#1e7380]">
                 <Hexagon size={24} fill="currentColor" fillOpacity={0.2} strokeWidth={2} />
              </div> */}
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#111827] tracking-tight">Vilasta Academy</span>
                {/* <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#1e7380] mb-0.5">ACADEMY</span> */}
              </div>
            </Link>
            <div className="text-gray-500 text-[15px] leading-relaxed mt-2">
              Vilasta Real Estate Academy<br />
              Cyber City, Phase 3<br />
              Gurugram, India
            </div>
          </div>

          {/* Academy */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[#111827] font-semibold tracking-wide text-[15px] uppercase">Academy</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/academy/courses" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">All Courses</Link></li>
              <li><Link href="/academy/instructors" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Instructors</Link></li>
              <li><Link href="/academy/community" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Community</Link></li>
              <li><Link href="/academy/certifications" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Certifications</Link></li>
            </ul>
          </div>

          {/* Learn */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[#111827] font-semibold tracking-wide text-[15px] uppercase">Learn</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/academy/courses?category=investment" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Investment Basics</Link></li>
              <li><Link href="/academy/courses?category=law" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Property Law</Link></li>
              <li><Link href="/academy/courses?category=nri" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">NRI Guide</Link></li>
              <li><Link href="/academy/courses?category=interior" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Interior Design</Link></li>
            </ul>
          </div>
          
          {/* Support */}
          <div className="flex flex-col gap-6">
            <h4 className="text-[#111827] font-semibold tracking-wide text-[15px] uppercase">Support</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/academy/help" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Help Center</Link></li>
              <li><Link href="/academy/pricing" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Pricing</Link></li>
              <li><Link href="/academy/refunds" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Refund Policy</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-[#1e7380] text-[15px] transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Large Image */}
        <div className="w-full h-[250px] md:h-[400px] mb-8">
          <img 
            src="https://framerusercontent.com/images/Wj8H39ZP4sqIyT4FJemrZ2dYQ.jpg?scale-down-to=4096&width=6240&height=4160" 
            alt="Vilasta Footer Architecture" 
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 text-[13px]">
          
          <div className="text-gray-500 uppercase tracking-wide">
            ©VILASTA ACADEMY 2026 ALL RIGHT RESERVED
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12 font-medium text-gray-500 tracking-wide">
            <Link href="/" className="hover:text-[#1e7380] uppercase">HOME</Link>
            <Link href="/properties" className="hover:text-[#1e7380] uppercase">PROPERTY</Link>
            <Link href="/academy/courses" className="hover:text-[#1e7380] uppercase">COURSES</Link>
            <Link href="/academy/about" className="hover:text-[#1e7380] uppercase">ABOUT</Link>
            <Link href="/academy/contact" className="hover:text-[#1e7380] uppercase">ADMISSIONS</Link>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="w-8 h-8 rounded-full bg-[#1e7380] flex items-center justify-center text-white hover:-translate-y-1 transition-transform">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
            </a>
            <a href="#" className="text-gray-800 hover:text-[#1e7380] hover:-translate-y-1 transition-transform">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="text-gray-800 hover:text-[#1e7380] hover:-translate-y-1 transition-transform">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
            <a href="#" className="text-gray-800 hover:text-[#1e7380] hover:-translate-y-1 transition-transform">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
