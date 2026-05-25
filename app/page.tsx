"use client";

import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle,
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Share2,
  Star,
  Trophy,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useState } from "react";

const COURSES = [
  {
    title: "HSC Physics",
    category: "HSC",
    lessons: 48,
    students: 1240,
    rating: 4.9,
    price: "৳ 799",
    color: "#E8F0FF",
    accent: "#0047FF",
  },
  {
    title: "Chemistry Master",
    category: "HSC",
    lessons: 56,
    students: 980,
    rating: 4.8,
    price: "৳ 899",
    color: "#E8F9FF",
    accent: "#00AEEF",
  },
  {
    title: "Medical Admission",
    category: "Admission",
    lessons: 120,
    students: 3200,
    rating: 4.9,
    price: "৳ 1,499",
    color: "#E8FFF3",
    accent: "#00B87A",
  },
  {
    title: "Bangladesh Affairs",
    category: "BCS",
    lessons: 64,
    students: 2100,
    rating: 4.7,
    price: "৳ 599",
    color: "#FFF3E8",
    accent: "#FF6B00",
  },
  {
    title: "Higher Math",
    category: "HSC",
    lessons: 72,
    students: 1560,
    rating: 4.8,
    price: "৳ 849",
    color: "#F3E8FF",
    accent: "#7B00FF",
  },
  {
    title: "English Foundation",
    category: "All Exam",
    lessons: 40,
    students: 4100,
    rating: 4.9,
    price: "৳ 499",
    color: "#FFE8E8",
    accent: "#FF003D",
  },
];

const STATS = [
  { label: "শিক্ষার্থী", value: "50,000+", icon: Users },
  { label: "কোর্স", value: "200+", icon: BookOpen },
  { label: "ভিডিও লেকচার", value: "10,000+", icon: Video },
  { label: "সফল শিক্ষার্থী", value: "12,000+", icon: Trophy },
];

const TESTIMONIALS = [
  {
    name: "রাফিউল ইসলাম",
    result: "BUET ভর্তি",
    text: "EAAC-এর Physics কোর্স আমার BUET ভর্তির স্বপ্ন পূরণ করেছে। প্রতিটি কনসেপ্ট এত সুন্দরভাবে বোঝানো হয়েছে!",
    avatar: "রা",
    color: "#EEF4FF",
  },
  {
    name: "নাফিসা তাসনিম",
    result: "DHAKA Medical",
    text: "Medical Admission কোর্সটি অসাধারণ। স্যারদের গাইডেন্স ও প্র্যাকটিস টেস্টের কারণেই আজ ডাক্তার হওয়ার পথে।",
    avatar: "না",
    color: "#E8FFF3",
  },
  {
    name: "তানভীর আহমেদ",
    result: "BCS 43rd",
    text: "BCS প্রস্তুতির জন্য এর চেয়ে ভালো প্ল্যাটফর্ম বাংলাদেশে নেই। প্রতিটি বিষয় পয়েন্ট-বাই-পয়েন্ট কভার করা হয়েছে।",
    avatar: "তা",
    color: "#FFF3E8",
  },
];

const FAQS = [
  {
    q: "কোর্স কেনার পর কতদিন অ্যাক্সেস পাবো?",
    a: "কোর্স কেনার পর আপনি ১ বছরের জন্য সম্পূর্ণ অ্যাক্সেস পাবেন। ভিডিও যেকোনো সময় দেখতে পারবেন।",
  },
  {
    q: "মোবাইলে কি ক্লাস করা যাবে?",
    a: "হ্যাঁ, EAAC LMS সম্পূর্ণ মোবাইল-ফ্রেন্ডলি। Android ও iOS উভয়েই সুন্দরভাবে কাজ করে।",
  },
  {
    q: "পেমেন্ট কীভাবে করবো?",
    a: "bKash, Nagad, Rocket, ক্রেডিট/ডেবিট কার্ড — সব ধরনের পেমেন্ট সাপোর্ট করা হয়।",
  },
  {
    q: "রিফান্ড পলিসি কী?",
    a: "কোর্স কেনার ৭ দিনের মধ্যে সমস্যা হলে ১০০% রিফান্ড পাবেন। কোনো প্রশ্ন ছাড়াই।",
  },
  {
    q: "লাইভ ক্লাস কি আছে?",
    a: "হ্যাঁ, প্রিমিয়াম কোর্সে সাপ্তাহিক লাইভ সেশন আছে। রেকর্ডিংও পরে দেখা যাবে।",
  },
];

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-2xl border bg-white transition-all duration-300"
      style={{ borderColor: open ? "#0047FF" : "#B7D4FF" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <span className="pr-4 text-base font-bold text-[#021B44]">{q}</span>
        <ChevronDown
          size={20}
          className="shrink-0 text-[#0047FF] transition-transform duration-300"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        <div className="border-t border-[#EEF5FF] px-6 pb-6 pt-4 leading-7 text-[#475569]">
          {a}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState("সব");
  const tabs = ["সব", "HSC", "Admission", "BCS", "All Exam"];
  const filtered =
    activeTab === "সব"
      ? COURSES
      : COURSES.filter((c) => c.category === activeTab);

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(to bottom right, #F4F8FF, #FFFFFF, #EAF3FF)",
      }}
    >
      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 border-b border-[#B7D4FF] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
          <div className="flex items-center gap-3">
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
          </div>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-bold text-[#021B44] transition-colors duration-200 hover:text-[#0066FF]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* ✅ Session অনুযায়ী Navbar বদলায় */}
          <div className="flex items-center gap-2 sm:gap-3">
            {session ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white transition-all duration-200 hover:scale-105 sm:px-5 sm:py-2.5"
                style={{
                  background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                  boxShadow: "0 6px 20px rgba(0,102,255,0.35)",
                }}
              >
                <LayoutDashboard size={16} /> Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#B7D4FF] bg-white px-4 py-2 text-sm font-bold text-[#0047FF] transition-all duration-200 hover:bg-[#EEF5FF] sm:px-5 sm:py-2.5"
                >
                  <LogIn size={15} /> Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl px-4 py-2 text-sm font-bold text-white transition-all duration-200 hover:scale-105 sm:px-5 sm:py-2.5"
                  style={{
                    background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                    boxShadow: "0 6px 20px rgba(0,102,255,0.35)",
                  }}
                >
                  Register →
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* বাকি সব section আগের মতোই */}
      {/* ── HERO ── */}
      <section className="relative py-20 md:py-28">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-200 opacity-40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-200 opacity-40 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 text-center sm:px-6 lg:px-10">
          <div
            className="mb-6 rounded-full border px-5 py-2 text-sm font-bold"
            style={{
              borderColor: "#B7D4FF",
              backgroundColor: "#FFFFFF",
              color: "#0047FF",
              boxShadow: "0 4px 20px rgba(0,102,255,0.08)",
            }}
          >
            বাংলাদেশের আধুনিক Learning Platform
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
            <span style={{ color: "#021B44" }}>Learn Smart With</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              EAAC LMS
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#475569] sm:text-lg">
            HSC, Admission ও Competitive Exam-এর জন্য সম্পূর্ণ প্রস্তুতি
            প্ল্যাটফর্ম। স্মার্ট লার্নিং, প্রিমিয়াম কোর্স এবং প্রোগ্রেস
            ট্র্যাকিং সিস্টেম।
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-black text-white transition-all duration-300 hover:scale-105 sm:px-8 sm:py-4"
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                boxShadow: "0 12px 35px rgba(0,102,255,0.35)",
              }}
            >
              <PlayCircle size={20} /> Start Learning
            </Link>
            <Link
              href="/courses"
              className="inline-flex rounded-xl border border-[#B7D4FF] bg-white px-7 py-3.5 text-base font-black text-[#0047FF] transition-all duration-300 hover:bg-[#EEF5FF] sm:px-8 sm:py-4"
            >
              Explore Courses
            </Link>
          </div>

          <div className="mt-14 grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { title: "Premium Courses", desc: "Structured smart learning system", icon: BookOpen },
              { title: "Progress Tracking", desc: "Track every completed lesson", icon: BarChart3 },
              { title: "Video Learning", desc: "HD YouTube embedded lectures", icon: Video },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1"
                  style={{
                    borderColor: "#B7D4FF",
                    boxShadow: "0 8px 30px rgba(0,102,255,0.08)",
                  }}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF]">
                    <Icon size={24} color="#0047FF" />
                  </div>
                  <h3 className="text-lg font-black" style={{ color: "#0047FF" }}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 md:py-20" style={{ background: "#021B44" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                    <Icon size={24} color="#00AEEF" />
                  </div>
                  <p className="text-2xl font-black text-white md:text-4xl">{s.value}</p>
                  <p className="mt-1 text-xs font-semibold text-blue-300 sm:text-sm">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#0047FF]">Our Courses</p>
            <h2 className="text-3xl font-black text-[#021B44] md:text-5xl">সেরা কোর্সগুলো</h2>
            <p className="mt-4 text-[#64748B]">বিশেষজ্ঞ শিক্ষকদের তৈরি কোর্স, যা আপনার সাফল্য নিশ্চিত করবে</p>
          </div>

          <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="rounded-xl px-5 py-2 text-sm font-bold transition-all duration-300"
                style={
                  activeTab === tab
                    ? { background: "linear-gradient(135deg, #0047FF, #00AEEF)", color: "white", boxShadow: "0 6px 18px rgba(0,102,255,0.3)" }
                    : { background: "white", color: "#0047FF", border: "1px solid #B7D4FF" }
                }
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <div
                key={course.title}
                className="rounded-2xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: "#B7D4FF", boxShadow: "0 6px 24px rgba(0,102,255,0.07)" }}
              >
                <div className="mb-4 flex h-32 items-center justify-center rounded-xl" style={{ background: course.color }}>
                  <BookOpen size={44} color={course.accent} />
                </div>
                <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: course.color, color: course.accent }}>
                  {course.category}
                </span>
                <h3 className="mt-3 text-lg font-black text-[#021B44]">{course.title}</h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                  <span className="flex items-center gap-1"><Video size={13} /> {course.lessons} Lessons</span>
                  <span className="flex items-center gap-1"><Users size={13} /> {course.students.toLocaleString()}</span>
                  <span className="flex items-center gap-1 text-yellow-500"><Star size={13} fill="currentColor" /> {course.rating}</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#EEF5FF] pt-4">
                  <span className="text-xl font-black" style={{ color: course.accent }}>{course.price}</span>
                  <Link
                    href="/courses"
                    className="flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-bold text-white transition-all duration-300 hover:opacity-90"
                    style={{ background: course.accent }}
                  >
                    Enroll <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/courses" className="inline-flex items-center gap-2 rounded-xl border border-[#B7D4FF] bg-white px-7 py-3.5 font-bold text-[#0047FF] transition-all duration-300 hover:bg-[#EEF5FF]">
              সব কোর্স দেখুন <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY EAAC ── */}
      <section className="py-20 md:py-28" style={{ background: "#F4F8FF" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#0047FF]">কেন EAAC?</p>
              <h2 className="text-3xl font-black text-[#021B44] md:text-5xl">সাফল্যের পথে আপনার বিশ্বস্ত সঙ্গী</h2>
              <p className="mt-5 text-base leading-8 text-[#475569] sm:text-lg">
                অভিজ্ঞ শিক্ষকমণ্ডলী, আধুনিক শিক্ষা পদ্ধতি এবং ব্যক্তিগতকৃত লার্নিং পাথ দিয়ে আমরা আপনার স্বপ্নকে বাস্তবে রূপ দেই।
              </p>
              <div className="mt-7 space-y-3">
                {[
                  "বাংলাদেশের সেরা শিক্ষকদের লাইভ ও রেকর্ডেড লেকচার",
                  "AI-powered অ্যাডাপটিভ প্র্যাকটিস টেস্ট",
                  "বিষয়ভিত্তিক ও অধ্যায়ভিত্তিক প্রোগ্রেস ট্র্যাকিং",
                  "২৪/৭ ডাউট সলভ সাপোর্ট",
                  "মডেল টেস্ট ও ফুল সিলেবাস মক এক্সাম",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle size={20} className="mt-0.5 shrink-0 text-[#0047FF]" />
                    <p className="text-[#334155]">{point}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-black text-white transition-all duration-300 hover:scale-105"
                style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)", boxShadow: "0 10px 30px rgba(0,102,255,0.3)" }}
              >
                এখনই শুরু করুন <ArrowRight size={18} />
              </Link>
            </div>

            <div className="relative pb-6 pr-6">
              <div
                className="rounded-2xl p-6 sm:p-8"
                style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)", boxShadow: "0 24px 60px rgba(0,102,255,0.3)" }}
              >
                <p className="mb-5 text-lg font-black text-white">আজকের লার্নিং সামারি</p>
                {[
                  { subject: "Physics – Wave Motion", progress: 75 },
                  { subject: "Chemistry – Organic", progress: 60 },
                  { subject: "Math – Calculus", progress: 88 },
                ].map((item) => (
                  <div key={item.subject} className="mb-5 last:mb-0">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-semibold text-blue-100">{item.subject}</span>
                      <span className="font-bold text-white">{item.progress}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/20">
                      <div className="h-2 rounded-full bg-white" style={{ width: `${item.progress}%` }} />
                    </div>
                  </div>
                ))}
                <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/15 p-4">
                  <Trophy size={28} color="#FFD700" />
                  <div>
                    <p className="font-black text-white">{"Today's Goal: 90%"}</p>
                    <p className="text-sm text-blue-200">আর ৩টি লেসন বাকি!</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 rounded-2xl bg-white px-5 py-3 text-center" style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
                <p className="text-3xl font-black" style={{ color: "#0047FF" }}>98%</p>
                <p className="text-xs font-bold text-[#64748B]">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#0047FF]">সাফল্যের গল্প</p>
            <h2 className="text-3xl font-black text-[#021B44] md:text-5xl">শিক্ষার্থীরা কী বলছে</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: "#B7D4FF", boxShadow: "0 8px 30px rgba(0,102,255,0.07)" }}
              >
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#FBBF24" color="#FBBF24" />
                  ))}
                </div>
                <p className="leading-7 text-[#334155]">{`"${t.text}"`}</p>
                <div className="mt-5 flex items-center gap-3 border-t border-[#F1F5FF] pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-black text-[#0047FF]" style={{ background: t.color }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-black text-[#021B44]">{t.name}</p>
                    <p className="text-sm font-semibold text-[#0047FF]">{t.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 md:py-28" style={{ background: "#F4F8FF" }}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#0047FF]">FAQ</p>
            <h2 className="text-3xl font-black text-[#021B44] md:text-5xl">সাধারণ প্রশ্নোত্তর</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <div
            className="relative overflow-hidden rounded-2xl px-6 py-14 text-center sm:rounded-3xl sm:px-12 sm:py-16"
            style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)", boxShadow: "0 24px 60px rgba(0,102,255,0.35)" }}
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white opacity-10" />
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white opacity-10" />
            <div className="relative">
              <p className="mb-3 text-base font-semibold text-blue-200">আজই শুরু করুন</p>
              <h2 className="text-3xl font-black text-white sm:text-4xl md:text-5xl">
                আপনার স্বপ্নের লক্ষ্য<br />অর্জন করুন EAAC-এর সাথে
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-blue-100 sm:text-lg">
                ৫০,০০০+ শিক্ষার্থী ইতিমধ্যেই তাদের যাত্রা শুরু করেছে। আপনিও পিছিয়ে থাকবেন না।
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-black text-[#0047FF] transition-all duration-300 hover:scale-105"
                  style={{ boxShadow: "0 6px 20px rgba(0,0,0,0.15)" }}
                >
                  ফ্রি রেজিস্ট্রেশন করুন <ArrowRight size={17} />
                </Link>
                <Link href="/courses" className="inline-flex items-center gap-2 rounded-xl border-2 border-white/50 px-7 py-3.5 font-black text-white transition-all duration-300 hover:bg-white/10">
                  কোর্স দেখুন
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#021B44" }}>
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-12">
            <div className="sm:col-span-2 md:col-span-1">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)" }}>
                  <GraduationCap size={22} color="white" />
                </div>
                <span className="text-xl font-black tracking-widest text-white">EAAC</span>
              </div>
              <p className="text-sm leading-7 text-blue-300">বাংলাদেশের শিক্ষার্থীদের জন্য সেরা অনলাইন লার্নিং প্ল্যাটফর্ম।</p>
              <div className="mt-5 flex gap-3">
                {[Share2, Mail, Phone].map((Icon, i) => (
                  <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-all duration-300 hover:bg-[#0047FF]">
                    <Icon size={16} color="white" />
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: "কোর্সসমূহ", links: ["HSC Physics", "Chemistry Master", "Medical Admission", "BCS Preparation"] },
              { title: "কোম্পানি", links: ["আমাদের সম্পর্কে", "ক্যারিয়ার", "ব্লগ", "প্রাইভেসি পলিসি"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-xs font-black uppercase tracking-wider text-white">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-blue-300 transition-colors duration-200 hover:text-white">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="mb-4 text-xs font-black uppercase tracking-wider text-white">যোগাযোগ</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#00AEEF]" />
                  <span className="text-sm text-blue-300">ঢাকা, বাংলাদেশ</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone size={16} className="shrink-0 text-[#00AEEF]" />
                  <span className="text-sm text-blue-300">+880 1800-000000</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail size={16} className="shrink-0 text-[#00AEEF]" />
                  <span className="text-sm text-blue-300">info@eaac.com.bd</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-7 text-center">
            <p className="text-sm text-blue-400">
              © {new Date().getFullYear()} EAAC LMS. All rights reserved. Made with ❤️ in Bangladesh.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}