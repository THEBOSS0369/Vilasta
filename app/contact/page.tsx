import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/academy/CourseAnimations";

export default function ContactPage() {
  return (
    <main className="bg-white min-h-screen flex flex-col">
      <HomeNavbar />
      
      <section className="flex-1 pt-30 md:pt-40 pb-32">
        <StaggerContainer className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-12 xl:gap-24">
            
            {/* Left Content Block */}
            <StaggerItem className="w-full lg:w-[45%]">
              
              <div className="flex items-center gap-3 mb-8">
                <div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                </div>
                <span className="text-[14px] font-medium text-[#111827] uppercase tracking-wider">CONTACT US</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-[72px] font-medium text-[#111827] leading-tight tracking-tight mb-8">
                Let's Connect
              </h1>

              <p className="text-[18px] md:text-[20px] text-gray-500 font-light leading-[1.6] mb-16 max-w-xl">
                Whether you're buying, selling, or just exploring options, our team is here to help. Reach out today and let's start the conversation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-8">
                <div>
                  <h3 className="text-[15px] text-gray-500 font-light mb-3">Email Address</h3>
                  <p className="text-[17px] text-[#111827] font-medium">info@findit.com</p>
                </div>
                
                <div>
                  <h3 className="text-[15px] text-gray-500 font-light mb-3">Phone</h3>
                  <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">(123) 456-7890<br/>(987) 654-3210</p>
                </div>
                
                <div>
                  <h3 className="text-[15px] text-gray-500 font-light mb-3">Location</h3>
                  <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">123 Main Street, Suite 456,<br/>Cityville, ST 78901</p>
                </div>
                
                <div>
                  <h3 className="text-[15px] text-gray-500 font-light mb-3">Working Hours</h3>
                  <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat: 10:00 AM - 3:00 PM</p>
                </div>

                <div className="sm:col-span-2 mt-4">
                  <h3 className="text-[15px] text-gray-500 font-light mb-5">Follow us</h3>
                  <div className="flex flex-col gap-4">
                    <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-gray-500 transition-colors">facebook</a>
                    <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-gray-500 transition-colors">Instagram</a>
                    <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-gray-500 transition-colors">Youtube</a>
                  </div>
                </div>
              </div>

            </StaggerItem>

            {/* Right Form Block */}
            <StaggerItem className="w-full lg:w-[45%] xl:w-[40%] mt-8 lg:mt-0">
              <form className="flex flex-col gap-8">
                
                <div className="flex flex-col gap-3">
                  <label className="text-[15px] text-[#111827] font-light tracking-wide">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your name*" 
                    className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[15px] text-[#111827] font-light tracking-wide">Email</label>
                  <input 
                    type="email" 
                    placeholder="Your email*" 
                    className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[15px] text-[#111827] font-light tracking-wide">Phone</label>
                  <input 
                    type="tel" 
                    placeholder="Your phone*" 
                    className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[15px] text-[#111827] font-light tracking-wide">Message</label>
                  <textarea 
                    rows={6}
                    placeholder="Message" 
                    className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all resize-none font-light placeholder:text-gray-400"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="mt-2 w-full sm:w-[240px] bg-black text-white px-8 py-4.5 rounded-full text-[16px] font-medium hover:bg-black/80 transition-colors self-start"
                >
                  Submit
                </button>
              </form>
            </StaggerItem>

          </div>

        </StaggerContainer>
      </section>

      <FadeIn delay={0.1}>
        <FAQSection />
      </FadeIn>
      <FadeIn delay={0.1}>
        <CTASection />
      </FadeIn>
      
      <HomeFooter />
    </main>
  );
}
