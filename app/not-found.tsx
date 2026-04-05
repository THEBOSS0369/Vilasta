import Link from 'next/link';
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import CTASection from "@/components/home/CTASection";

export default function NotFound() {
  return (
    <main className="bg-white min-h-screen flex flex-col">
      <HomeNavbar />
      
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 mt-20 mb-20">
        <h2 className="text-2xl md:text-3xl font-medium text-[#111827] mb-2 lg:mb-4">
          Oops! Page Not Found
        </h2>
        
        <h1 className="text-[150px] md:text-[250px] lg:text-[300px] font-medium text-[#111827] leading-none tracking-tight mb-8">
          404
        </h1>
        
        <p className="text-gray-600 max-w-md md:max-w-xl mx-auto text-[16px] md:text-[18px] leading-[1.8] font-light mb-12">
          Looks like the page you're searching for doesn't exist or has moved. <br className="hidden md:block"/>
          Don't worry, let's get you back on track.
        </p>
        
        <Link 
          href="/" 
          className="bg-black text-white px-8 py-4 rounded-full text-[16px] font-medium hover:bg-black/80 transition-colors shadow-sm"
        >
          Back to Homepage
        </Link>
      </section>
      
      <CTASection />
      <HomeFooter />
    </main>
  );
}
