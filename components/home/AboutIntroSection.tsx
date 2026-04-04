"use client";

export default function AboutIntroSection() {
  return (
    <section className="pt-24 pb-20 px-6 lg:px-10 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">
          ✦ About Us
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl leading-tight text-gray-500 font-medium mb-16 lg:px-12">
          We are a team of passionate experts <span className="text-gray-900 font-semibold">creating thoughtful, sustainable, and inspiring spaces.</span> From search to settlement, <span className="text-gray-900 font-semibold">we work with purpose</span> and precision to bring <span className="text-gray-900 font-semibold">your dream house to life.</span>
        </h2>
        
        {/* Thumbnails */}
        <div className="flex items-center justify-center gap-4">
          <div className="w-32 h-20 rounded-xl overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
              alt="House interior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-40 h-24 rounded-xl overflow-hidden shadow-md z-10 -mx-2">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
              alt="House exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-32 h-20 rounded-xl overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
              alt="House deck" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
