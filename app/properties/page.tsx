import type { Metadata } from "next";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import PropertiesBrowser from "@/components/properties/PropertiesBrowser";

export const metadata: Metadata = {
  title: "Latest Properties | Vilasta Real Estate",
  description:
    "Browse Vilasta's curated collection of luxury estates, including our newest handpicked property listings.",
};

export default function PropertiesPage() {
  return (
    <main className="home-page">
      <HomeNavbar />
      
      {/* Dynamic Properties Browser Dashboard */}
      <PropertiesBrowser />

      <HomeFooter />
    </main>
  );
}
