"use client";

import Link from "next/link";
import { Star, Clock, Users, Play, BookOpen, ArrowRight, Zap } from "lucide-react";

export interface CourseData {
  id: string;
  title: string;
  instructor: string;
  instructorRole: string;
  rating: number;
  reviews: number;
  students: number;
  hours: string;
  lessons: number;
  price: string;
  originalPrice?: string;
  category: string;
  tag?: string;
  tagColor?: string;
  gradient: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export default function CourseCard({ course }: { course: CourseData }) {
  return (
    <article
      className="group relative rounded-2xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer"
      style={{
        background: "var(--academy-surface)",
        border: "1px solid var(--academy-border)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 20px 60px rgba(0,0,0,0.5), 0 0 35px rgba(124,58,237,0.12)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.45)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.3)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.2)";
      }}
    >
      {/* Thumbnail */}
      <div
        className="relative h-44 overflow-hidden flex items-end"
        style={{ background: course.gradient }}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: "linear-gradient(to bottom, transparent 30%, rgba(9,3,26,0.95) 100%)",
          }}
        />

        {/* Play button on hover */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(124,58,237,0.85)",
              boxShadow: "0 0 30px rgba(124,58,237,0.6)",
            }}
          >
            <Play size={20} fill="white" stroke="white" />
          </div>
        </div>

        {/* Tag */}
        {course.tag && (
          <span
            className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full"
            style={{
              background: course.tagColor || "rgba(124,58,237,0.85)",
              color: "#fff",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            {course.tag}
          </span>
        )}

        {/* Level */}
        <span
          className="absolute top-3 right-3 text-xs font-medium px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(9,3,26,0.75)",
            color: "rgba(248,245,255,0.8)",
            border: "1px solid rgba(124,58,237,0.2)",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {course.level}
        </span>

        {/* Category at bottom */}
        <div className="relative p-4">
          <span
            className="text-xs font-semibold tracking-wider uppercase"
            style={{ color: "#A78BFA", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {course.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="text-base font-bold leading-snug mb-2 group-hover:text-purple-400 transition-colors"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: "var(--academy-text)",
          }}
        >
          {course.title}
        </h3>

        {/* Instructor */}
        <p
          className="text-xs mb-3"
          style={{ color: "rgba(248,245,255,0.5)", fontFamily: "'Inter', sans-serif" }}
        >
          By <span style={{ color: "#A78BFA" }}>{course.instructor}</span> · {course.instructorRole}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < Math.round(course.rating) ? "#7C3AED" : "transparent"}
                stroke={i < Math.round(course.rating) ? "#7C3AED" : "rgba(124,58,237,0.3)"}
              />
            ))}
          </div>
          <span
            className="text-xs font-semibold"
            style={{ color: "#A78BFA", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {course.rating.toFixed(1)}
          </span>
          <span className="text-xs" style={{ color: "rgba(248,245,255,0.35)" }}>
            ({course.reviews.toLocaleString()})
          </span>
        </div>

        {/* Divider */}
        <div className="w-full h-px mb-4" style={{ background: "var(--academy-border)" }} />

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4">
          <span
            className="flex items-center gap-1 text-xs"
            style={{ color: "rgba(248,245,255,0.45)" }}
          >
            <Clock size={11} style={{ color: "#A78BFA" }} />
            {course.hours}
          </span>
          <span
            className="flex items-center gap-1 text-xs"
            style={{ color: "rgba(248,245,255,0.45)" }}
          >
            <BookOpen size={11} style={{ color: "#A78BFA" }} />
            {course.lessons} lessons
          </span>
          <span
            className="flex items-center gap-1 text-xs"
            style={{ color: "rgba(248,245,255,0.45)" }}
          >
            <Users size={11} style={{ color: "#A78BFA" }} />
            {course.students.toLocaleString()}
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-baseline gap-2">
            <span
              className="text-xl font-bold"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: "var(--academy-text)",
              }}
            >
              {course.price}
            </span>
            {course.originalPrice && (
              <span
                className="text-xs line-through"
                style={{ color: "rgba(248,245,255,0.3)" }}
              >
                {course.originalPrice}
              </span>
            )}
          </div>
          <Link
            href={`/academy/course/${course.id}`}
            className="flex items-center gap-1 text-xs font-semibold transition-colors btn-purple px-3 py-2 rounded-lg"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Enroll <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
}
