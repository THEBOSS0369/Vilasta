"use client";

import { useState, useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(4px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const faqs = [
  {
    k: "What is Vilasta?",
    v: "Vilasta is a modern platform to find, explore, and secure your dream property—whether buying, renting, or investing."
  },
  {
    k: "How do I search for properties on Vilasta?",
    v: "You can easily search by using our advanced filters on the Explore Properties page, allowing you to sort by location, property type, price range, and more."
  },
  {
    k: "Is there a fee to use Vilasta?",
    v: "Browsing properties and using our basic services is completely free. We only charge standard commission fees upon successful property transactions."
  },
  {
    k: "Can I list my property on Vilasta?",
    v: "Yes! You can list your property by creating an account and navigating to our Seller Portal, where our team will guide you through the vetting and listing process."
  },
  {
    k: "Do you offer property management services?",
    v: "Yes, we offer comprehensive property management services, including tenant screening, automated rent collection, and 24/7 maintenance handling to ensure your investment stays secure."
  },
  {
    k: "How do I schedule a physical or virtual tour?",
    v: "Once you find a property you love, simply click the 'Schedule Tour' button on the listing. You can pick a convenient time and choose between an in-person viewing or a guided 3D virtual walkthrough."
  },
  {
    k: "What financing options are available?",
    v: "We partner with top-tier financial institutions to help you secure the best mortgage rates. Our expert advisors will guide you step-by-step from pre-approval all the way to the final closing."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 items-start">
          <FadeUp>
            <h2 className="text-5xl md:text-[64px] font-medium text-[#111827] tracking-tight leading-[1.1]">
              Frequently Asked <br className="hidden md:block"/> Question
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="flex items-start md:mt-4">
            <p className="text-gray-500 text-[16px] leading-[1.6] max-w-[90%]">
              Absolutely. We work with trusted lenders to help you find the best financing options tailored to your needs. From property search, financing, negotiation, to final closing
            </p>
          </FadeUp>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 w-full items-start">
          
          {/* Left: FAQs — staggered */}
          <FadeUp className="flex flex-col w-full mt-4">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="border-b border-gray-200 pb-6 mb-6">
                  <button 
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between text-left group"
                  >
                    <span className="text-[22px] font-medium text-[#111827]">
                      {i + 1}. {faq.k}
                    </span>
                    <span className="text-gray-400">
                      {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="mt-6 text-[15px] text-gray-500 leading-relaxed pr-8">
                          {faq.v}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </FadeUp>

          {/* Right: Image */}
          <FadeUp delay={0.15} className="w-full h-[500px] md:h-[600px] rounded-[32px] overflow-hidden">
            <img 
              src="/Images/FAQ_Apartment.webp" 
              alt="FAQ Apartment" 
              className="w-full h-full object-cover"
            />
          </FadeUp>

        </div>

      </div>
    </section>
  );
}
