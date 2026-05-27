"use client";

import {
  BookOpen,
  ChevronRight,
  Clock,
  Filter,
  GraduationCap,
  Search,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const CATEGORIES = ["All", "HSC", "SSC", "Admission", "University", "English"];

const COURSES = [
  {
    id: 1,
    title: "HSC Physics Complete Course",
    description:
      "HSC Physics-এর সম্পূর্ণ syllabus cover করা হয়েছে। Mechanics, Optics, Thermodynamics সহ সব chapter।",
    modules: 12,
    videos: 84,
    students: 1240,
    rating: 4.9,
    category: "HSC",
    level: "উচ্চমাধ্যমিক",
    color: "#0047FF",
  },
  {
    id: 2,
    title: "HSC Chemistry Master Class",
    description:
      "Organic ও Inorganic Chemistry-র গভীর ধারণা। Board প্রশ্ন বিশ্লেষণসহ পূর্ণ প্রস্তুতি।",
    modules: 10,
    videos: 72,
    students: 980,
    rating: 4.8,
    category: "HSC",
    level: "উচ্চমাধ্যমিক",
    color: "#00AEEF",
  },
  {
    id: 3,
    title: "Medical Admission Preparation",
    description:
      "MBBS ভর্তি পরীক্ষার জন্য Biology, Chemistry ও Physics-এর সম্পূর্ণ প্রস্তুতি।",
    modules: 15,
    videos: 110,
    students: 2150,
    rating: 4.9,
    category: "Admission",
    level: "ভর্তি পরীক্ষা",
    color: "#0066FF",
  },
  {
    id: 4,
    title: "SSC Math Crash Course",
    description:
      "SSC Math-এর সব chapter ধাপে ধাপে শেখানো হয়। Short technique ও trick সহ।",
    modules: 8,
    videos: 56,
    students: 1560,
    rating: 4.7,
    category: "SSC",
    level: "মাধ্যমিক",
    color: "#021B44",
  },
  {
    id: 5,
    title: "Engineering Admission (Buet Focus)",
    description:
      "BUET ও অন্যান্য Engineering University-র ভর্তি পরীক্ষার জন্য Math ও Physics master class।",
    modules: 14,
    videos: 98,
    students: 1870,
    rating: 4.9,
    category: "Admission",
    level: "ভর্তি পরীক্ষা",
    color: "#0047FF",
  },
  {
    id: 6,
    title: "Spoken English for Students",
    description:
      "দৈনন্দিন ইংরেজি কথোপকথন থেকে শুরু করে Academic English পর্যন্ত সম্পূর্ণ কোর্স।",
    modules: 9,
    videos: 63,
    students: 3200,
    rating: 4.8,
    category: "English",
    level: "সকল শ্রেণি",
    color: "#00AEEF",
  },
];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = COURSES.filter((c) => {
    const matchCat = activeCategory === "All" || c.category === activeCategory;
    const matchSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen" style={{ background: "#F4F8FF" }}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#B7D4FF] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                boxShadow: "0 0 25px rgba(0,102,255,0.35)",
              }}
            >
              <GraduationCap size={22} color="white" />
            </div>
            <div className="leading-none">
              <h1
                className="text-xl font-black tracking-[0.2em] sm:text-2xl"
                style={{ color: "#0047FF" }}
              >
                EAAC
              </h1>
              <p className="text-[10px] font-semibold text-[#64748B]">
                Learning Platform
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-bold transition-colors duration-200 hover:text-[#0066FF]"
                style={{
                  color: item.href === "/courses" ? "#0047FF" : "#021B44",
                }}
              >
                {item.label}
                {item.href === "/courses" && (
                  <span className="ml-1 inline-block h-1 w-1 rounded-full bg-[#0047FF]" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-[#B7D4FF] bg-white px-4 py-2 text-sm font-bold text-[#0047FF] transition-all hover:bg-[#EEF5FF] sm:px-5 sm:py-2.5"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl px-4 py-2 text-sm font-bold text-white transition-all hover:scale-105 sm:px-5 sm:py-2.5"
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                boxShadow: "0 6px 20px rgba(0,102,255,0.35)",
              }}
            >
              Register →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div
        className="relative overflow-hidden py-16 md:py-24"
        style={{
          background:
            "linear-gradient(135deg, #021B44 0%, #0047FF 60%, #00AEEF 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-[#B7D4FF]">
            আমাদের কোর্সসমূহ
          </p>
          <h2 className="mb-6 text-4xl font-black text-white md:text-5xl lg:text-6xl">
            সেরা শিক্ষকদের সাথে <br />
            <span style={{ color: "#00AEEF" }}>এগিয়ে যাও</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-blue-100">
            HSC, SSC থেকে শুরু করে Medical ও Engineering ভর্তি পরীক্ষা — সব
            কিছুর জন্য সেরা প্রস্তুতি এখানেই।
          </p>

          {/* Search */}
          <div className="mx-auto mt-10 flex max-w-xl items-center gap-3 rounded-2xl bg-white/10 p-2 backdrop-blur-sm border border-white/20">
            <Search size={20} className="ml-2 shrink-0 text-white/60" />
            <input
              type="text"
              placeholder="কোর্স খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-white placeholder-white/50 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-sm font-bold text-[#64748B]">
            <Filter size={15} /> ফিল্টার:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="rounded-xl px-4 py-2 text-sm font-bold transition-all duration-200"
              style={
                activeCategory === cat
                  ? {
                      background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                      color: "white",
                      boxShadow: "0 4px 15px rgba(0,71,255,0.3)",
                    }
                  : {
                      background: "white",
                      color: "#021B44",
                      border: "1.5px solid #B7D4FF",
                    }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold text-[#64748B]">
              কোনো কোর্স পাওয়া যায়নি।
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <div
                key={course.id}
                className="group relative flex flex-col rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{
                  border: "1.5px solid #B7D4FF",
                  boxShadow: "0 4px 20px rgba(0,71,255,0.06)",
                }}
              >
                {/* Top color bar */}
                <div
                  className="h-2 w-full rounded-t-2xl"
                  style={{
                    background: `linear-gradient(90deg, ${course.color}, #00AEEF)`,
                  }}
                />

                <div className="flex flex-1 flex-col p-6">
                  {/* Category badge */}
                  <span
                    className="mb-4 inline-flex w-fit items-center rounded-lg px-3 py-1 text-xs font-bold"
                    style={{
                      background: `${course.color}15`,
                      color: course.color,
                    }}
                  >
                    {course.category} · {course.level}
                  </span>

                  <h3 className="mb-3 text-lg font-black leading-snug text-[#021B44] group-hover:text-[#0047FF] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {course.description}
                  </p>

                  {/* Stats */}
                  <div className="mb-5 flex items-center gap-4 border-t border-[#EEF5FF] pt-4">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                      <BookOpen size={13} style={{ color: course.color }} />{" "}
                      {course.modules} মডিউল
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                      <Clock size={13} style={{ color: course.color }} />{" "}
                      {course.videos} ভিডিও
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                      <Users size={13} style={{ color: course.color }} />{" "}
                      {course.students.toLocaleString()}
                    </span>
                  </div>

                  {/* Rating + CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star size={14} fill="#F59E0B" color="#F59E0B" />
                      <span className="text-sm font-black text-[#021B44]">
                        {course.rating}
                      </span>
                    </div>
                    <Link
                      href={`/enrollment?course=${course.id}`}
                      className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold text-white transition-all hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${course.color}, #00AEEF)`,
                        boxShadow: `0 4px 15px ${course.color}40`,
                      }}
                    >
                      ভর্তি হন <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div
        className="mt-8 py-16"
        style={{ background: "linear-gradient(135deg, #EEF5FF, #F4F8FF)" }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h3 className="mb-4 text-3xl font-black text-[#021B44]">
            আজই শুরু করুন
          </h3>
          <p className="mb-8 text-[#64748B]">
            Register করুন এবং সেরা শিক্ষকদের সাথে আপনার স্বপ্নের লক্ষ্যে পৌঁছান।
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-base font-black text-white transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #0047FF, #00AEEF)",
              boxShadow: "0 8px 30px rgba(0,71,255,0.35)",
            }}
          >
            বিনামূল্যে Register করুন <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
