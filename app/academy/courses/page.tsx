import type { Metadata } from "next";
import AcademyCoursesClient from "@/components/academy/AcademyCoursesClient";
import { allCourses as courses } from "@/lib/data/courses";

export const metadata: Metadata = {
  title: "Academy Courses | Vilasta Academy",
  description: "Explore our premium offline real estate courses designed to build top-producing brokers.",
};

export default function CoursesPage() {
  return <AcademyCoursesClient courses={courses} />;
}
