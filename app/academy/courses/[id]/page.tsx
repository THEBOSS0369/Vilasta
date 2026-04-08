import { getCourseById, allCourses } from "@/lib/data/courses";
import { notFound } from "next/navigation";
import { Clock, BookOpen, Users, MapPin, CheckCircle2, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AcademyCTA from "@/components/academy/AcademyCTA";
import { FadeIn, ImageReveal, StaggerContainer, StaggerItem } from "@/components/academy/CourseAnimations";

export async function generateStaticParams() {
  return allCourses.map((course) => ({
    id: course.id,
  }));
}

export default async function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = getCourseById(id);

  if (!course) {
    notFound();
  }

  // Derive other courses
  const recommendedCourses = allCourses.filter(c => c.id !== course.id);

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 md:pt-40 pb-24">
        <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12">
          
          {/* Header Block */}
          <FadeIn delay={0.1}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
              <div>
                <div className="flex gap-2 mb-4">
                  <span className="bg-[#111827] text-white text-[13px] px-4 py-1.5 rounded-full font-medium">{course.category}</span>
                  <span className="bg-[#fbf7ef] text-[#A0701F] text-[13px] px-4 py-1.5 rounded-full font-medium border border-[#A0701F]/20">{course.level}</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-[56px] font-medium text-[#111827] tracking-tight">{course.title}</h1>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl lg:text-[56px] font-medium text-[#111827] tracking-tight">{course.priceDisplay}</span>
                <span className="text-gray-500 font-light text-lg">{course.pricePostfix}</span>
              </div>
            </div>
          </FadeIn>

          {/* Stats Bar */}
          <FadeIn delay={0.2}>
            <div className="border-t border-gray-200/60 pt-6 flex flex-col md:flex-row items-start md:items-center gap-12 mb-12">
              <div>
                <p className="text-gray-500 text-sm mb-2">Course Overview</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-gray-500 text-[15px] font-light">
                  <div className="flex items-center gap-2">
                    <Clock size={18} strokeWidth={1.5} className="text-[#1e7380]"/> Duration: <span className="font-medium text-[#111827]">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={18} strokeWidth={1.5} className="text-[#1e7380]"/> Format: <span className="font-medium text-[#111827]">{course.format}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award size={18} strokeWidth={1.5} className="text-[#1e7380]"/> Level: <span className="font-medium text-[#111827]">{course.level}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <p className="text-gray-500 text-sm mb-2">Location</p>
                <div className="flex items-center gap-2 text-gray-500 text-[15px] font-light">
                  <MapPin size={18} strokeWidth={1.5} className="text-[#A0701F]"/>
                  <span className="font-medium text-[#111827]">{course.location}</span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Massive Hero Image */}
          <ImageReveal>
            <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-[32px] overflow-hidden bg-[#FAF9F6] mb-16 relative">
              <Image src={course.image} alt={course.title} fill className="object-cover" />
            </div>
          </ImageReveal>

          {/* Content Split */}
          <FadeIn delay={0.3}>
            <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-0">
              
              {/* Left Content Column */}
              <div className="w-full lg:w-[65%] text-left">
                
                <div className="mb-12">
                  <h2 className="text-[32px] font-medium text-[#111827] mb-6">About This Program</h2>
                  <p className="text-gray-700 text-[18px] leading-[1.8] font-light mb-6">
                    {course.description}
                  </p>
                  <div className="p-8 bg-[#FAF9F6] rounded-2xl border border-[#A0701F]/10">
                    <h3 className="text-xl font-medium text-[#111827] mb-4">What You'll Learn</h3>
                    <p className="text-gray-700 text-[16px] leading-[1.8] font-light">
                      {course.learningOutcomes}
                    </p>
                  </div>
                </div>

                <div className="mb-12">
                  <h2 className="text-[32px] font-medium text-[#111827] mb-6">Program Syllabus</h2>
                  <p className="text-gray-700 text-[18px] leading-[1.8] font-light">
                    {course.syllabus}
                  </p>
                </div>

                <div>
                  <h2 className="text-[32px] font-medium text-[#111827] mb-6">Key Features</h2>
                  <ul className="flex flex-col gap-4">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <CheckCircle2 className="text-[#1e7380] shrink-0 mt-0.5" size={24} />
                        <span className="text-gray-700 text-[18px] leading-[1.8] font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Right Contact Card Column */}
              <div className="w-full lg:w-[28%] bg-[#FAF9F6] rounded-[32px] p-8 pb-10 border border-gray-100 sticky top-32">
                <h3 className="text-[28px] font-medium text-[#111827] mb-8">Course Instructor</h3>
                
                <div className="flex items-center gap-4 mb-8">
                  <Image src={course.instructor.image} alt={course.instructor.name} width={64} height={64} className="rounded-full object-cover shadow-sm" />
                  <div>
                    <p className="text-[20px] font-medium text-[#111827] leading-tight mb-1">{course.instructor.name}</p>
                    <p className="text-gray-500 text-[13px] font-light">{course.instructor.role}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                    <span className="text-gray-600 text-[15px] font-light">Admissions:</span>
                    <span className="text-[#111827] text-[15px]">{course.instructor.phone}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                    <span className="text-gray-600 text-[15px] font-light">Whatsapp:</span>
                    <span className="text-[#111827] text-[15px]">{course.instructor.whatsapp}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                    <span className="text-gray-600 text-[15px] font-light">Email:</span>
                    <span className="text-[#111827] text-[15px] max-w-[150px] truncate" title={course.instructor.email}>{course.instructor.email}</span>
                  </div>
                </div>

                <Link 
                  href="/academy/contact"
                  className="block text-center w-full bg-[#1e7380] text-white hover:bg-[#165a64] transition-colors py-4 rounded-full text-[16px] font-medium"
                >
                  Enroll Now
                </Link>
              </div>

            </div>
          </FadeIn>

          {/* Related Courses Section */}
          <FadeIn delay={0.4} className="mt-32 pt-16 border-t border-gray-100">
            <h2 className="text-[40px] font-medium text-[#111827] tracking-tight mb-12">Other Programs</h2>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recommendedCourses.map((prop) => (
                <StaggerItem key={prop.id}>
                  <Link 
                    href={`/academy/courses/${prop.id}`}
                    className="bg-white rounded-[32px] p-4 flex flex-col group transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer border border-gray-100 h-full"
                  >
                    <div className="w-full aspect-[16/9] rounded-[24px] overflow-hidden relative mb-5 bg-[#FAF9F6]">
                      <div className="absolute top-4 left-4 z-10 flex gap-2">
                        <span className="bg-[#111827] text-white text-[13px] px-4 py-1.5 rounded-full font-medium">{prop.category}</span>
                        <span className="bg-[#fbf7ef] text-[#A0701F] text-[13px] px-4 py-1.5 rounded-full font-medium shadow-sm">{prop.level}</span>
                      </div>
                      <Image src={prop.image} alt={prop.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>

                    <div className="px-4 pb-4 mt-auto">
                      <div className="flex items-center gap-1.5 text-[#1e7380] mb-3">
                        <Clock size={16} strokeWidth={2}/>
                        <span className="text-[14px] font-medium">{prop.duration}</span>
                        <span className="mx-2 text-gray-300">|</span>
                        <MapPin size={16} strokeWidth={2}/>
                        <span className="text-[14px] font-medium">{prop.format}</span>
                      </div>
                      
                      <h3 className="text-[26px] font-medium text-[#111827] mb-4 leading-tight">
                        {prop.title}
                      </h3>

                      <div className="flex items-center justify-between border-t border-gray-100 pt-5 mt-auto">
                        <div className="flex items-center gap-3">
                          <Image src={prop.instructor.image} alt={prop.instructor.name} width={40} height={40} className="rounded-full object-cover"/>
                          <span className="text-[15px] text-gray-600 font-medium">{prop.instructor.name}</span>
                        </div>
                        <div className="text-[22px] font-semibold text-[#A0701F]">
                          {prop.priceDisplay}
                        </div>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
            
            {/* CTA Button */}
            <div className="mt-16 flex justify-center">
              <Link 
                href="/academy/courses"
                className="bg-[#111827] text-white px-8 py-4 rounded-full text-[16px] font-medium hover:bg-gray-800 transition-colors shadow-sm"
              >
                See All Programs
              </Link>
            </div>
          </FadeIn>

        </div>
      </section>
      
      <AcademyCTA />
    </div>
  );
}
