"use client";

import { useState } from "react";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/academy/CourseAnimations";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL || "";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { setErrorMsg("Name is required."); setStatus("error"); return; }
    if (!form.phone.trim()) { setErrorMsg("Phone number is required."); setStatus("error"); return; }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ ...form, formType: "reality" }),
      });

      if (!res.ok) throw new Error("Submission failed.");
      const data = await res.json();
      if (data.result === "success") {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        throw new Error(data.message || "Something went wrong.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
      setStatus("error");
    }
  };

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
                  <p className="text-[17px] text-[#111827] font-medium">info@vilasta.com</p>
                </div>
                
                <div>
                  <h3 className="text-[15px] text-gray-500 font-light mb-3">Phone</h3>
                  <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">+91 98100 22225<br/>+91 11 4444 5557</p>
                </div>
                
                <div>
                  <h3 className="text-[15px] text-gray-500 font-light mb-3">Location</h3>
                  <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">Level 4, Rectangle One, Saket<br/>New Delhi, Delhi 110017</p>
                </div>
                
                <div>
                  <h3 className="text-[15px] text-gray-500 font-light mb-3">Working Hours</h3>
                  <p className="text-[17px] text-[#111827] font-medium leading-[1.8]">Mon - Fri: 9:00 AM - 6:00 PM<br/>Sat: 10:00 AM - 3:00 PM</p>
                </div>

                <div className="sm:col-span-2 mt-4">
                  <h3 className="text-[15px] text-gray-500 font-light mb-5">Follow us</h3>
                  <div className="flex flex-col gap-4">
                    <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-gray-500 transition-colors">Facebook</a>
                    <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-gray-500 transition-colors">Instagram</a>
                    <a href="#" className="w-max text-[17px] text-[#111827] font-medium hover:text-gray-500 transition-colors">Youtube</a>
                  </div>
                </div>
              </div>

            </StaggerItem>

            {/* Right Form Block */}
            <StaggerItem className="w-full lg:w-[45%] xl:w-[40%] mt-8 lg:mt-0">

              {/* Success State */}
              {status === "success" ? (
                <div className="flex flex-col items-start gap-5 py-16">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h2 className="text-[32px] font-medium text-[#111827] leading-tight">Message Sent!</h2>
                  <p className="text-[17px] text-gray-500 font-light leading-relaxed max-w-sm">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-[15px] text-[#111827] font-medium underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                  
                  <div className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input 
                      id="contact-name"
                      type="text" 
                      placeholder="Your name" 
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">Email</label>
                    <input 
                      id="contact-email"
                      type="email" 
                      placeholder="Your email (optional)" 
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input 
                      id="contact-phone"
                      type="tel" 
                      placeholder="Your phone number" 
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="text-[15px] text-[#111827] font-light tracking-wide">Message</label>
                    <textarea 
                      id="contact-message"
                      rows={6}
                      placeholder="Your message (optional)" 
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all resize-none font-light placeholder:text-gray-400"
                    ></textarea>
                  </div>

                  {/* Error message */}
                  {status === "error" && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-[12px] px-4 py-3">
                      <XCircle size={18} className="text-red-500 shrink-0" />
                      <p className="text-[14px] text-red-600 font-light">{errorMsg}</p>
                    </div>
                  )}

                  <button 
                    id="contact-submit"
                    type="submit" 
                    disabled={status === "loading"}
                    className="mt-2 w-full sm:w-[240px] bg-black text-white px-8 py-4 rounded-full text-[16px] font-medium hover:bg-black/80 transition-colors self-start disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : "Submit"}
                  </button>
                </form>
              )}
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
