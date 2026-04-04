"use client";

import { Play } from "lucide-react";

export default function VideoTourSection() {
  return (
    <section className="py-12 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="relative w-full h-[50vh] md:h-[70vh] rounded-[32px] overflow-hidden group cursor-pointer shadow-xl">
          
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Video Tour" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Play className="text-gray-900 ml-1" size={24} fill="currentColor" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Check Our Video Tour?</h3>
            <p className="text-sm text-gray-200">Experience our properties as if you were there.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
