import type { Metadata } from "next";
import AcademyAboutClient from "@/components/academy/AcademyAboutClient";

export const metadata: Metadata = {
  title: "About Our Academy | Vilasta Real Estate",
  description:
    "Discover Vilasta Academy's mission to empower the next generation of real estate leaders in India with expert-led offline mentorship and practical frameworks.",
};

export default function AcademyAboutPage() {
  return <AcademyAboutClient />;
}
