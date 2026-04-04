import type { Metadata } from "next";
import AcademyNavbar from "@/components/academy/AcademyNavbar";
import AcademyFooter from "@/components/academy/AcademyFooter";

export const metadata: Metadata = {
  title: "Vilasta Academy | Real Estate Courses & Certifications",
  description:
    "Master real estate investment, property law, and wealth building with India's top real estate instructors. Join 10,000+ students at Vilasta Academy.",
};

export default function AcademyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="academy-page flex flex-col min-h-screen">
      <AcademyNavbar />
      <main className="flex-1">{children}</main>
      <AcademyFooter />
    </div>
  );
}
