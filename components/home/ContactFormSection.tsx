"use client";

export default function ContactFormSection() {
  return (
    <section className="py-24 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto rounded-[32px] overflow-hidden flex flex-col md:flex-row shadow-2xl bg-[#18181B]">
        
        {/* Left: Image */}
        <div className="md:w-5/12 h-[300px] md:h-auto pb-0">
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Real estate agent on laptop" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Form */}
        <div className="md:w-7/12 bg-[#18181B] p-8 md:p-14 lg:p-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
            Still haven't found what you're<br />looking for?
          </h2>
          <p className="text-gray-400 text-sm mb-10">We would be happy to find it for you.</p>

          <form className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="bg-[#27272A] border border-[#3F3F46] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[var(--home-gold)] transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Phone</label>
                <input 
                  type="tel" 
                  placeholder="+1 234 567 890" 
                  className="bg-[#27272A] border border-[#3F3F46] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[var(--home-gold)] transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                className="bg-[#27272A] border border-[#3F3F46] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[var(--home-gold)] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Message</label>
              <textarea 
                placeholder="What exactly are you looking for?" 
                rows={3}
                className="bg-[#27272A] border border-[#3F3F46] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[var(--home-gold)] transition-colors resize-none"
              ></textarea>
            </div>

            <button type="submit" className="w-full btn-gold py-4 text-sm rounded-xl mt-2 font-semibold tracking-wide">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
