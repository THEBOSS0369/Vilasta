"use client";

import { useState } from "react";
import type { Metadata } from "next";
import AcademyFAQ from "@/components/academy/AcademyFAQ";
import AcademyCTA from "@/components/academy/AcademyCTA";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/academy/CourseAnimations";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL || "";

export default function AcademyContactPage() {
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
        body: JSON.stringify({ ...form, formType: "academy" }),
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

              {/* Success State */}
              {status === "success" ? (
                <div className="flex flex-col items-start gap-5 py-16">
                  <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center">
                    <CheckCircle size={32} className="text-[#1e7380]" />
                  </div>
                  <h2 className="text-[32px] font-medium text-[#111827] leading-tight">Inquiry Sent!</h2>
                  <p className="text-[17px] text-gray-500 font-light leading-relaxed max-w-sm">
                    Thank you for reaching out. Our admissions team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-[15px] text-[#1e7380] font-medium underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <StaggerContainer className="flex flex-col gap-8">
                    
                    <StaggerItem className="flex flex-col gap-3">
                      <label className="text-[15px] text-[#111827] font-light tracking-wide">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input 
                        id="academy-contact-name"
                        type="text" 
                        placeholder="Your name" 
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                      />
                    </StaggerItem>

                    <StaggerItem className="flex flex-col gap-3">
                      <label className="text-[15px] text-[#111827] font-light tracking-wide">Email</label>
                      <input 
                        id="academy-contact-email"
                        type="email" 
                        placeholder="Your email (optional)" 
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                      />
                    </StaggerItem>

                    <StaggerItem className="flex flex-col gap-3">
                      <label className="text-[15px] text-[#111827] font-light tracking-wide">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input 
                        id="academy-contact-phone"
                        type="tel" 
                        placeholder="Your phone number" 
                        value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all font-light placeholder:text-gray-400"
                      />
                    </StaggerItem>

                    <StaggerItem className="flex flex-col gap-3">
                      <label className="text-[15px] text-[#111827] font-light tracking-wide">Message</label>
                      <textarea 
                        id="academy-contact-message"
                        rows={6}
                        placeholder="How can our admissions team help you? (optional)" 
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        className="w-full bg-[#f4f4f4] border border-transparent rounded-[12px] px-5 py-4 text-[16px] text-[#111827] outline-none focus:bg-white focus:border-gray-300 transition-all resize-none font-light placeholder:text-gray-400"
                      ></textarea>
                    </StaggerItem>

                    {/* Error message */}
                    {status === "error" && (
                      <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-[12px] px-4 py-3">
                        <XCircle size={18} className="text-red-500 shrink-0" />
                        <p className="text-[14px] text-red-600 font-light">{errorMsg}</p>
                      </div>
                    )}

                    <StaggerItem>
                      <button 
                        id="academy-contact-submit"
                        type="submit"
                        disabled={status === "loading"}
                        className="mt-2 w-full sm:w-[240px] bg-[#1e7380] text-white px-8 py-4 rounded-full text-[16px] font-medium hover:bg-[#165a64] transition-colors self-start disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Sending...
                          </>
                        ) : "Submit Inquiry"}
                      </button>
                    </StaggerItem>
                  </StaggerContainer>
                </form>
              )}
            </FadeIn>

          </div>

        </div>
      </section>

      <AcademyFAQ />
      <AcademyCTA />
    </div>
  );
}
