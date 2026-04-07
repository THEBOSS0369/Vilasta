import type { Metadata } from "next";
import AcademyFAQ from "@/components/academy/AcademyFAQ";
import AcademyCTA from "@/components/academy/AcademyCTA";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/academy/CourseAnimations";

export const metadata: Metadata = {
  title: "Contact Admissions | Vilasta Academy",
  description: "Get in touch with the Vilasta Academy admissions team to learn more about our real estate courses.",
};

export default function AcademyContactPage() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <section className="flex-1 pt-32 lg:pt-40 pb-32">
        <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-12 xl:gap-24">
            
            {/* Left Content Block */}
            <div className="w-full lg:w-[45%]">
              <StaggerContainer>
                <StaggerItem className="flex items-center gap-3 mb-8">
                  <div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center">
                    <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  </div>
                  <span className="text-[14px] font-medium text-[#111827] uppercase tracking-wider">CONTACT ADMISSIONS</span>
                </StaggerItem>

                <StaggerItem>
                  <h1 className="text-5xl md:text-6xl lg:text-[72px] font-medium text-[#111827] leading-tight tracking-tight mb-8">
                    Let's Connect
                  </h1>
                </StaggerItem>

                <StaggerItem>
                  <p className="text-[18px] md:text-[20px] text-gray-500 font-light leading-[1.6] mb-16 max-w-xl">
                    Whether you have questions about our offline programs, syllabus details, or the enrollment procedure, our admissions team is here to help. Reach out today and let's accelerate your real estate career.
                  </p>
                </StaggerItem>

                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-8">
                  <StaggerItem>
                    <h3 className="text-[15px] text-gray-500 font-light mb-3">Email Address</h3>
                    <p className="text-[17px] text-[#111827] font-medium">admissions@vilasta.com</p>
                  </StaggerItem>
                  
                  <StaggerItem>
                    <h3 className="text-[15px] text-gray-500 font-light mb-3">Phone</h3>
                    <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">+91 98765 43210<br/>+91 98765 00000</p>
                  </StaggerItem>
                  
                  <StaggerItem>
                    <h3 className="text-[15px] text-gray-500 font-light mb-3">Campus Location</h3>
                    <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">Golf Course Road, Hub 456,<br/>Gurugram, HR 122002</p>
                  </StaggerItem>
                  
                  <StaggerItem>
                    <h3 className="text-[15px] text-gray-500 font-light mb-3">Working Hours</h3>
                    <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat: 10:00 AM - 3:00 PM</p>
                  </StaggerItem>

                  <StaggerItem className="sm:col-span-2 mt-4">
                    <h3 className="text-[15px] text-gray-500 font-light mb-5">Follow us</h3>
                    <div className="flex flex-col gap-4">
                      <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-[#1e7380] transition-colors">LinkedIn</a>
                      <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-[#1e7380] transition-colors">Instagram</a>
                      <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-[#1e7380] transition-colors">Youtube</a>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
              </StaggerContainer>
            </div>

            {/* Right Form Block */}
            <FadeIn delay={0.2} className="w-full lg:w-[45%] xl:w-[40%] mt-8 lg:mt-0">
              <form>
                <StaggerContainer className="flex flex-col gap-8">
                  
                  <StaggerItem className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">Name</label>
                    <input 
                      type="text" 
                      placeholder="Your name*" 
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                    />
                  </StaggerItem>

                  <StaggerItem className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">Email</label>
                    <input 
                      type="email" 
                      placeholder="Your email*" 
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                    />
                  </StaggerItem>

                  <StaggerItem className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">Phone</label>
                    <input 
                      type="tel" 
                      placeholder="Your phone*" 
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                    />
                  </StaggerItem>

                  <StaggerItem className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">Message</label>
                    <textarea 
                      rows={6}
                      placeholder="How can our admissions team help you?" 
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all resize-none font-light placeholder:text-gray-400"
                    ></textarea>
                  </StaggerItem>

                  <StaggerItem>
                    <button 
                      type="submit" 
                      className="mt-2 w-full sm:w-[240px] bg-[#1e7380] text-white px-8 py-4.5 rounded-full text-[16px] font-medium hover:bg-[#165a64] transition-colors self-start"
                    >
                      Submit Inquiry
                    </button>
                  </StaggerItem>
                </StaggerContainer>
              </form>
            </FadeIn>

          </div>

        </div>
      </section>

      <AcademyFAQ />
      <AcademyCTA />
      
    </div>
  );
}
