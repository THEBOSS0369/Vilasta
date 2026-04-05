import React from "react";

const teamMembers = [
  {
    id: 1,
    name: "Michael Carter",
    title: "Founder & Lead Consultant",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Sophia Martinez",
    title: "Senior Property Advisor",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Daniel Wong",
    title: "Investment Specialist",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Emma Johnson",
    title: "Client Relations Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function OurTeamSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
        
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-4 h-4 rounded-full border-[2px] border-gray-400 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div>
              </div>
              <span className="text-[14px] font-semibold text-[#111827] tracking-widest uppercase">OUR TEAM</span>
            </div>
            <h2 className="text-4xl md:text-[52px] lg:text-[60px] font-medium text-[#111827] leading-[1.1] tracking-tight">
              Dedicated experts,<br/>working for you
            </h2>
          </div>
          
          <div className="flex-1 max-w-md pt-2 md:pt-14 text-left">
            <p className="text-gray-600 text-[18px] md:text-[20px] leading-relaxed mb-4 font-light">
              Behind every successful property journey is a team of professionals committed to guiding you with trust, expertise, and care.
            </p>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="flex flex-col">
              <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden mb-6 bg-gray-100 shadow-sm">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <h3 className="text-[22px] font-medium text-[#111827] mb-1">
                {member.name}
              </h3>
              <p className="text-gray-500 text-[16px] font-light">
                {member.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
