"use client";

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Full Width Banner */}
        <div className="w-full rounded-[32px] overflow-hidden relative shadow-md h-[400px] md:h-[480px] flex items-center justify-center">
          <img 
            src="/Images/Contact_Apartment.png" 
            alt="Ready to find your dream home" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark Overlay for readability */}
          <div className="absolute inset-0 bg-black/50" />
          
          <div className="relative z-10 text-center w-full max-w-4xl px-6 flex flex-col items-center">
            <h2 className="text-4xl md:text-[56px] font-semibold text-white mb-6 tracking-tight leading-[1.1]">
              Ready to find your dream home?
            </h2>
            <p className="text-gray-200 text-[16px] md:text-[18px] mb-10 leading-relaxed font-normal max-w-2xl">
              Whether you’re buying, selling, or investing, our team is here to guide you every step of the way. Let’s make your next move simple and successful.
            </p>
            
            <Link 
              href="/contact"
              className="bg-white text-[#111827] px-8 py-3.5 rounded-full text-[16px] font-medium hover:bg-gray-100 transition-colors shadow-lg"
            >
              Schedule a consultation
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
