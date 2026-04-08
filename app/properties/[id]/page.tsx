import { getPropertyById, allProperties } from "@/lib/data/properties";
import { notFound } from "next/navigation";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CTASection from "@/components/home/CTASection";
import { FadeIn, StaggerContainer, StaggerItem, ImageReveal } from "@/components/academy/CourseAnimations";

// Generate static params for all properties so they compile statically
export function generateStaticParams() {
  return allProperties.map((prop) => ({
    id: prop.id,
  }));
}

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    notFound();
  }

  // Derive 3 Reccomended properties
  const exactMatches = allProperties.filter(p => p.id !== property.id && p.type === property.type && p.category === property.category);
  const otherMatches = allProperties.filter(p => p.id !== property.id && !exactMatches.includes(p));
  const recommendedProperties = [...exactMatches, ...otherMatches].slice(0, 3);

  // Generating dummy text based on property name naturally
  const descriptionText = `${property.title} is a radiant urban residence designed to maximize natural light and create a vibrant living space. Positioned perfectly, this property enjoys an abundance of sunshine throughout the day, enhancing its warm and inviting atmosphere. The sleek, contemporary design is complemented by high-quality finishes and an open layout, making it a perfect retreat for those seeking both style and comfort.`;
  
  const featureText = `Welcome to ${property.title}, where an abundance of natural light transforms the space into a warm and welcoming haven. The open-concept living area is bathed in sunlight through expansive windows, creating a bright and cheerful atmosphere. The modern kitchen, equipped with top-of-the-line appliances and a stylish island, seamlessly integrates with the living and dining areas, ideal for both daily living and entertaining. The property features spacious bedrooms, each designed with large windows to capture the sunny disposition and ample space.`;

  return (
    <main className="bg-white min-h-screen">
      <HomeNavbar />
      
      <section className="pt-30 md:pt-40 pb-24">
        <StaggerContainer className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
          
          {/* Header Block */}
          <StaggerItem className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
            <div>
              <div className="flex gap-2 mb-4">
                <span className="bg-black text-white text-[13px] px-4 py-1.5 rounded-full font-medium">For {property.type}</span>
                <span className="bg-gray-100/80 text-gray-800 text-[13px] px-4 py-1.5 rounded-full font-medium">{property.category}</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-[56px] font-medium text-[#111827] tracking-tight">{property.title}</h1>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl md:text-5xl lg:text-[56px] font-medium text-[#111827] tracking-tight">{property.priceDisplay}</span>
              <span className="text-gray-500 font-light text-lg">{property.pricePostfix}</span>
            </div>
          </StaggerItem>

          {/* Stats Bar */}
          <StaggerItem className="border-t border-gray-200/60 pt-6 flex flex-col md:flex-row items-start md:items-center gap-12 mb-12">
            <div>
              <p className="text-gray-500 text-sm mb-2">Features</p>
              <div className="flex items-center gap-6 text-gray-500 text-[15px] font-light">
                <div className="flex items-center gap-2">
                  <Bed size={18} strokeWidth={1.5} className="text-gray-400"/> Beds: <span className="font-medium text-[#111827]">{property.beds}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath size={18} strokeWidth={1.5} className="text-gray-400"/> Baths: <span className="font-medium text-[#111827]">{property.baths}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Square size={16} strokeWidth={1.5} className="text-gray-400"/> Sqft: <span className="font-medium text-[#111827]">{property.sqft}</span>
                </div>
              </div>
            </div>
            
            <div>
              <p className="text-gray-500 text-sm mb-2">Location</p>
              <div className="flex items-center gap-2 text-gray-500 text-[15px] font-light">
                <MapPin size={18} strokeWidth={1.5} className="text-gray-400"/>
                <span className="font-medium text-[#111827]">{property.location}</span>
              </div>
            </div>
          </StaggerItem>

          {/* Massive Hero Image */}
          <StaggerItem className="w-full aspect-[7/5] md:aspect-[21/9] rounded-[32px] overflow-hidden bg-gray-100 mb-16 relative">
            <ImageReveal className="w-full h-full">
              <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
            </ImageReveal>
          </StaggerItem>

          {/* Content Split */}
          <StaggerItem className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-0">
            
            {/* Left Content Column */}
            <div className="w-full lg:w-[65%] text-left">
              
              <div className="mb-12">
                <h2 className="text-[32px] font-medium text-[#111827] mb-6">Description</h2>
                <p className="text-gray-700 text-[18px] leading-[1.8] font-light">
                  <strong className="font-medium text-[#111827]">{property.title}</strong> {descriptionText.replace(property.title + " is", "is")}
                </p>
              </div>

              <div className="mb-12">
                <h2 className="text-[32px] font-medium text-[#111827] mb-6">Property features</h2>
                <p className="text-gray-700 text-[18px] leading-[1.8] font-light">
                  {featureText}
                </p>
              </div>

              <div>
                <h2 className="text-[32px] font-medium text-[#111827] mb-6">Location</h2>
                <p className="text-gray-700 text-[18px] leading-[1.8] font-light">
                  {property.address}
                </p>
              </div>

            </div>

            {/* Right Contact Card Column */}
            <div className="w-full lg:w-[28%] bg-[#F8F9FA] rounded-[32px] p-8 pb-10 border border-gray-100">
              <h3 className="text-[28px] font-medium text-[#111827] mb-8">Contact sellers</h3>
              
              <div className="flex items-center gap-4 mb-8">
                <img src={property.agent.image} alt={property.agent.name} className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <p className="text-[20px] font-medium text-[#111827] leading-tight mb-1">{property.agent.name}</p>
                  <p className="text-gray-500 text-[13px] font-light">{property.address}</p>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                  <span className="text-gray-600 text-[15px] font-light">Office phone:</span>
                  <span className="text-[#111827] text-[15px]">{property.agent.officePhone}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                  <span className="text-gray-600 text-[15px] font-light">Mobile phone:</span>
                  <span className="text-[#111827] text-[15px]">{property.agent.mobilePhone}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                  <span className="text-gray-600 text-[15px] font-light">Whatsapp:</span>
                  <span className="text-[#111827] text-[15px]">{property.agent.whatsapp}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                  <span className="text-gray-600 text-[15px] font-light">Email:</span>
                  <span className="text-[#111827] text-[15px]">{property.agent.email}</span>
                </div>
              </div>

              <Link 
                href="/contact"
                className="block text-center w-full bg-black text-white hover:bg-black/80 transition-colors py-4 rounded-full text-[16px] font-medium"
              >
                Contact Us
              </Link>

            </div>

          </StaggerItem>

          {/* Related Properties Section */}
          <FadeIn delay={0.2} className="mt-32 pt-16 border-t border-gray-100">
            <h2 className="text-[40px] font-medium text-[#111827] tracking-tight mb-12">Related properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendedProperties.map((prop) => (
                <Link 
                  href={`/properties/${prop.id}`}
                  key={prop.id} 
                  className="bg-[#FAFAFA] rounded-[32px] p-4 flex flex-col group transition-all duration-300 hover:shadow-md cursor-pointer border border-transparent hover:border-gray-200"
                >
                  <div className="w-full aspect-[4/3] rounded-[24px] overflow-hidden relative mb-5 bg-gray-200">
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                      <span className="bg-black text-white text-[13px] px-4 py-1.5 rounded-full font-medium">{prop.category}</span>
                      <span className="bg-white text-black text-[13px] px-4 py-1.5 rounded-full font-medium shadow-sm">{prop.type}</span>
                    </div>
                    <img src={prop.image} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>

                  <div className="px-2 pb-2 mt-auto">
                    <div className="flex items-center gap-1.5 text-gray-400 mb-2">
                      <MapPin size={16} strokeWidth={2}/>
                      <span className="text-[15px]">{prop.location}</span>
                    </div>
                    
                    <h3 className="text-[26px] font-medium text-[#111827] mb-4 leading-tight">
                      {prop.title}
                    </h3>

                    <div className="flex items-center gap-6 text-gray-500 text-[15px] mb-8 font-light">
                      <div className="flex items-center gap-2">
                        <Bed size={18} strokeWidth={1.5} className="text-gray-400"/> Beds: <span className="font-medium text-[#111827]">{prop.beds}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bath size={18} strokeWidth={1.5} className="text-gray-400"/> Baths: <span className="font-medium text-[#111827]">{prop.baths}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Square size={16} strokeWidth={1.5} className="text-gray-400"/> Sqft: <span className="font-medium text-[#111827]">{prop.sqft}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-200/60 pt-5">
                      <div className="flex items-center gap-3">
                        <img src={prop.agent.image} alt={prop.agent.name} className="w-10 h-10 rounded-full object-cover"/>
                        <span className="text-[15px] text-gray-600 font-medium">{prop.agent.name}</span>
                      </div>
                      <div className="text-[26px] font-semibold text-[#111827]">
                        {prop.priceDisplay}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            {/* CTA Button */}
            <div className="mt-16 flex justify-center">
              <Link 
                href="/properties"
                className="bg-black text-white px-8 py-4 rounded-full text-[16px] font-medium hover:bg-black/80 transition-colors shadow-sm"
              >
                See All Properties
              </Link>
            </div>
          </FadeIn>

        </StaggerContainer>
      </section>
      
      <FadeIn delay={0.1}>
        <CTASection />
      </FadeIn>
      <HomeFooter />
    </main>
  );
}
