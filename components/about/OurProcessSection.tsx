"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const steps = [
  {
    id: "01",
    title: "Discover",
    description: "We start by understanding your goals and lifestyle, then curate properties that match.",
    image: "https://images.unsplash.com/photo-1628012198083-207dca261c6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "02",
    title: "Experience",
    description: "Guided viewings and expert insights help you explore the best options with confidence.",
    image: "https://images.unsplash.com/photo-1600607687931-cebc5a7dd22a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "03",
    title: "Secure",
    description: "From negotiation to closing, we ensure a seamless, stress-free transaction.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
  }
];

export default function OurProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
    
    return () => clearInterval(timer);
  }, [activeStep, isPaused]);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Column (Content & Steps) */}
          <div className="w-full lg:w-5/12 flex flex-col pt-4">
            
            <div className="flex items-center gap-2 mb-6">
              <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
              </div>
              <span className="text-[14px] font-semibold text-[#111827] tracking-widest uppercase mb-0">OUR PROCESS</span>
            </div>

            <h2 className="text-4xl md:text-[56px] font-medium text-[#111827] mb-6 leading-[1.1] tracking-tight">
              Simple steps to your <br/>dream home
            </h2>
            <p className="text-gray-500 text-[18px] md:text-[20px] max-w-xl leading-relaxed font-light mb-16">
              We make buying, selling, or investing in property effortless. Here's how we guide you every step of the way.
            </p>

            {/* Interactive Steps List */}
            <div 
              className="flex flex-col gap-8 mb-16 relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Background Line Connector */}
              <div className="absolute left-[18px] top-[40px] bottom-[40px] w-[1px] bg-gray-200 z-0 hidden md:block"></div>

              {steps.map((step, index) => {
                const isActive = activeStep === index;
                
                return (
                  <div 
                    key={step.id}
                    onMouseEnter={() => setActiveStep(index)}
                    className={`flex gap-6 md:gap-10 cursor-pointer transition-all duration-300 relative bg-white z-10 pb-4 ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-60'}`}
                  >
                    <div className="text-[28px] md:text-[32px] font-medium text-[#111827] bg-white pr-2 py-1 leading-none">
                       {step.id}.
                    </div>
                    
                    <div className="flex flex-col pt-1">
                      <h3 className="text-[28px] md:text-[32px] font-medium text-[#111827] mb-0 leading-none">
                        {step.title}
                      </h3>
                      <div 
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? 'max-h-[150px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}
                      >
                        <p className="text-gray-500 text-[16px] md:text-[18px] leading-relaxed max-w-md font-normal pb-2">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <Link href="/contact" className="bg-[#111827] text-white px-8 py-3.5 rounded-full text-[15px] font-medium hover:bg-gray-800 transition-colors inline-block shadow-lg">
                Start your journey
              </Link>
            </div>
            
          </div>

          {/* Right Column (Dynamic Image) */}
          <div className="w-full lg:w-7/12 h-[500px] lg:h-[750px] rounded-[32px] overflow-hidden relative shadow-lg">
            {steps.map((step, index) => (
              <img 
                key={step.id}
                src={step.image} 
                alt={step.title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${activeStep === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
