"use client";

import { Home, Compass, Target, Shield, Heart } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Newsletter Banner */}
        <div className="w-full rounded-[32px] overflow-hidden relative shadow-lg h-[350px] flex items-center justify-center mb-16">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Stay Updated" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          
          <div className="relative z-10 text-center w-full max-w-xl px-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Stay Updated on Latest Property
            </h2>
            <p className="text-gray-200 text-sm mb-8">
              Join our mailing list to receive new luxury property alerts directly in your inbox.
            </p>
            
            <form className="bg-white rounded-full p-2 flex items-center shadow-2xl relative w-full max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-gray-800"
                required
              />
              <button type="submit" className="btn-gold px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Logos */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2">
            <Home size={20} /> <span className="font-bold text-lg tracking-wider">DreamHome</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass size={20} /> <span className="font-bold text-lg tracking-wider">Compass</span>
          </div>
          <div className="flex items-center gap-2">
            <Target size={20} /> <span className="font-bold text-lg tracking-wider">TargetBuild</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={20} /> <span className="font-bold text-lg tracking-wider">ShieldReal</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart size={20} /> <span className="font-bold text-lg tracking-wider">HeartEstate</span>
          </div>
        </div>

      </div>
    </section>
  );
}
