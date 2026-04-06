"use client";

export default function AboutIntroSection() {
  return (
    <section className="pt-24 pb-20 bg-white relative">
      <div className="max-w-[1240px] w-full px-6 lg:px-10 mx-auto text-center flex flex-col items-center">
        
        {/* Pill */}
        <div className="bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5 flex items-center gap-2.5 mb-14 shadow-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-gray-500"></div>
          <span className="text-[13px] text-gray-600 font-medium tracking-tight">Who we are?</span>
        </div>

        <h2 className="text-3xl md:text-[44px] lg:text-[50px] xl:text-[56px] leading-[1.3] md:leading-[1.12] tracking-tight mb-12 w-full mx-auto text-center md:flex md:flex-col md:items-center md:justify-center">
          <span className="inline md:block md:whitespace-nowrap">
            <span className="text-[#a1a1aa] font-medium">We are a team of passionate experts </span>
            <span className="text-[#111827] font-medium">creating </span>
          </span>
          <span className="inline md:block md:whitespace-nowrap">
            <span className="text-[#111827] font-medium">thoughtful, sustainable, and inspiring spaces. </span>
          </span>
          <span className="inline md:block md:whitespace-nowrap">
            <span className="text-[#111827] font-medium">from search to settlement, </span>
            <span className="text-[#a1a1aa] font-medium">we work with purpose </span>
          </span>
          <span className="inline md:block md:whitespace-nowrap">
            <span className="text-[#a1a1aa] font-medium">and precision to bring </span>
            <span className="text-[#111827] font-medium">your dream house to life.</span>
          </span>
        </h2>
        
        {/* Thumbnails */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-5 md:gap-6 mt-4 w-full px-4 lg:px-0">
          <div className="w-full md:w-[220px] aspect-[16/9] md:aspect-auto md:h-[120px] rounded-[24px] overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="House interior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-[220px] aspect-[16/9] md:aspect-auto md:h-[120px] rounded-[24px] overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="House exterior" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-[220px] aspect-[16/9] md:aspect-auto md:h-[120px] rounded-[24px] overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="House deck" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Our Achievements Separator */}
      <div className="w-full max-w-[1200px] px-6 lg:px-10 mx-auto flex items-center justify-center mt-32 mb-24 md:mb-32">
        <div className="w-1.5 h-1.5 bg-[#111827]"></div>
        <div className="flex-1 h-[1px] bg-gray-200 mx-5"></div>
        <span className="text-[14px] font-medium text-[#111827] px-4 tracking-tight">Our Achievements</span>
        <div className="flex-1 h-[1px] bg-gray-200 mx-5"></div>
        <div className="w-1.5 h-1.5 bg-[#111827]"></div>
      </div>

      {/* Achievement Cards (Widened to 1600px to exactly match the Search Bar above) */}
      <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 w-full mx-auto">
          {/* Card 1 */}
          <div className="bg-[#f5f5f5] rounded-[32px] py-16 lg:py-24 flex flex-col items-center justify-center">
            <h3 className="text-7xl lg:text-[84px] font-medium text-[#111827] mb-3 tracking-tight">500+</h3>
            <p className="text-[15px] font-medium text-gray-500">Homes Sold</p>
          </div>
          {/* Card 2 */}
          <div className="bg-[#f5f5f5] rounded-[32px] py-16 lg:py-24 flex flex-col items-center justify-center">
            <h3 className="text-7xl lg:text-[84px] font-medium text-[#111827] mb-3 tracking-tight">10+</h3>
            <p className="text-[15px] font-medium text-gray-500">Years Experience</p>
          </div>
          {/* Card 3 */}
          <div className="bg-[#f5f5f5] rounded-[32px] py-16 lg:py-24 flex flex-col items-center justify-center">
            <h3 className="text-7xl lg:text-[84px] font-medium text-[#111827] mb-3 tracking-tight">98%</h3>
            <p className="text-[15px] font-medium text-gray-500">Client Satisfaction</p>
          </div>
          {/* Card 4 */}
          <div className="bg-[#f5f5f5] rounded-[32px] py-16 lg:py-24 flex flex-col items-center justify-center">
            <h3 className="text-7xl lg:text-[84px] font-medium text-[#111827] mb-3 tracking-tight">100+</h3>
            <p className="text-[15px] font-medium text-gray-500">Projects Completed</p>
          </div>
        </div>
      </div>
    </section>
  );
}
