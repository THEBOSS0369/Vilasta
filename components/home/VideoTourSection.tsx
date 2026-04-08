"use client";

export default function VideoTourSection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        <div className="relative w-full h-[500px] md:h-[600px] rounded-[32px] overflow-hidden shadow-sm">
          
          <img 
            src="/Images/Apartments.png" 
            alt="Vilasta Apartments" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Subtle dark gradient overlay at the bottom for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
          
          <div className="absolute bottom-10 left-6 right-6 md:left-16 md:bottom-16 md:right-auto z-10 max-w-2xl text-left px-0">
            <h3 className="text-3xl md:text-[42px] font-medium text-white mb-4 tracking-tight leading-tight">
              Get to Know Vilasta?
            </h3>
            <p className="text-[15px] md:text-[16px] text-gray-200 leading-relaxed font-light max-w-xl">
              Vilasta is a premium real estate brand that blends modern design <br className="hidden md:block"/> with seamless experiences. We help you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
