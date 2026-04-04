"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    k: "What is an escrow?",
    v: "An escrow is a financial arrangement where a third party holds and regulates payment of the funds required for two parties involved in a given transaction. It helps make transactions more secure."
  },
  {
    k: "How do I know if the property is a good investment?",
    v: "We provide comprehensive neighborhood analysis, historical appreciation rates, and projected rental yields to ensure you make an informed decision."
  },
  {
    k: "Can I view the properties virtually?",
    v: "Yes, we offer immersive 3D virtual tours and live video walkthroughs with our agents for all our premium listings."
  },
  {
    k: "What are the common fees associated with buying?",
    v: "Common fees include stamp duty, registration charges, society transfer fees, and our standard advisory commission."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* Left: FAQs */}
        <div className="flex-1">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Frequently Asked<br/>Question
          </h2>
          <p className="text-gray-400 text-sm mb-10 max-w-sm">
            Everything you need to know about properties and how we deal with the procedure to give you a nice home.
          </p>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="border-b border-gray-100 pb-4">
                  <button 
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between text-left py-2 group"
                  >
                    <span className={`font-semibold ${isOpen ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-900'}`}>
                      {faq.k}
                    </span>
                    <span className="text-gray-400">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-4 text-sm text-gray-500 leading-relaxed pr-8 animate-fade-in">
                      {faq.v}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Image */}
        <div className="flex-1 w-full h-[400px] md:h-auto rounded-[32px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Modern house details" 
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
