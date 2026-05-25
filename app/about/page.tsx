import Link from "next/link";
import { GraduationCap, Target, Users, Trophy, BookOpen, Star, CheckCircle, ChevronRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const STATS = [
  { value: "10,000+", label: "শিক্ষার্থী", icon: Users },
  { value: "50+", label: "কোর্স", icon: BookOpen },
  { value: "98%", label: "সফলতার হার", icon: Trophy },
  { value: "4.9★", label: "গড় রেটিং", icon: Star },
];

const TEAM = [
  {
    name: "আব্দুল করিম স্যার",
    subject: "পদার্থবিজ্ঞান",
    experience: "১৫ বছরের অভিজ্ঞতা",
    students: "৩,২০০+",
    color: "#0047FF",
  },
  {
    name: "রাহেলা বেগম ম্যাডাম",
    subject: "রসায়নবিজ্ঞান",
    experience: "১২ বছরের অভিজ্ঞতা",
    students: "২,৮০০+",
    color: "#00AEEF",
  },
  {
    name: "মাহমুদুল হাসান স্যার",
    subject: "গণিত",
    experience: "১৮ বছরের অভিজ্ঞতা",
    students: "৪,১০০+",
    color: "#0066FF",
  },
];

const VALUES = [
  "সর্বোচ্চ মানের শিক্ষা উপকরণ",
  "অভিজ্ঞ ও দক্ষ শিক্ষকমণ্ডলী",
  "শিক্ষার্থীবান্ধব পরিবেশ",
  "নিয়মিত মূল্যায়ন ও ফিডব্যাক",
  "বাস্তব জীবনমুখী শিক্ষাপদ্ধতি",
  "২৪/৭ অনলাইন সাপোর্ট",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ background: "#F4F8FF" }}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#B7D4FF] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl"
              style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)", boxShadow: "0 0 25px rgba(0,102,255,0.35)" }}
            >
              <GraduationCap size={22} color="white" />
            </div>
            <div className="leading-none">
              <h1 className="text-xl font-black tracking-[0.2em] sm:text-2xl" style={{ color: "#0047FF" }}>EAAC</h1>
              <p className="text-[10px] font-semibold text-[#64748B]">Learning Platform</p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-bold transition-colors duration-200 hover:text-[#0066FF]"
                style={{ color: item.href === "/about" ? "#0047FF" : "#021B44" }}
              >
                {item.label}
                {item.href === "/about" && (
                  <span className="ml-1 inline-block h-1 w-1 rounded-full bg-[#0047FF]" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/login" className="rounded-xl border border-[#B7D4FF] bg-white px-4 py-2 text-sm font-bold text-[#0047FF] transition-all hover:bg-[#EEF5FF] sm:px-5 sm:py-2.5">
              Login
            </Link>
            <Link href="/register" className="rounded-xl px-4 py-2 text-sm font-bold text-white transition-all hover:scale-105 sm:px-5 sm:py-2.5"
              style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)", boxShadow: "0 6px 20px rgba(0,102,255,0.35)" }}>
              Register →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden py-20 md:py-28" style={{ background: "linear-gradient(135deg, #021B44 0%, #0047FF 60%, #00AEEF 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-[#B7D4FF]">আমাদের সম্পর্কে</p>
          <h2 className="mb-6 text-4xl font-black text-white md:text-5xl lg:text-6xl">
            EAAC — শিক্ষার নতুন <br />
            <span style={{ color: "#00AEEF" }}>সম্ভাবনার দরজা</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-blue-100 leading-relaxed">
            Excellence Academic & Admission Coaching — বাংলাদেশের শিক্ষার্থীদের স্বপ্নকে বাস্তবে রূপ দেওয়ার প্রতিশ্রুতি নিয়ে আমরা এগিয়ে চলেছি।
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto -mt-8 max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-lg"
                style={{ border: "1.5px solid #B7D4FF" }}>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: "linear-gradient(135deg, #EEF5FF, #DBEAFE)" }}>
                  <Icon size={22} style={{ color: "#0047FF" }} />
                </div>
                <p className="text-2xl font-black text-[#021B44]">{stat.value}</p>
                <p className="text-xs font-semibold text-[#64748B]">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mission */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold"
              style={{ background: "#EEF5FF", color: "#0047FF" }}>
              <Target size={16} /> আমাদের লক্ষ্য
            </span>
            <h3 className="mb-6 text-3xl font-black text-[#021B44] md:text-4xl leading-tight">
              প্রতিটি শিক্ষার্থীর<br />সাফল্যই আমাদের<br />
              <span style={{ color: "#0047FF" }}>সাফল্য</span>
            </h3>
            <p className="mb-6 text-[#64748B] leading-relaxed">
              EAAC প্রতিষ্ঠার মূল উদ্দেশ্য হলো বাংলাদেশের প্রতিটি কোণের মেধাবী শিক্ষার্থীদের কাছে মানসম্পন্ন শিক্ষা পৌঁছে দেওয়া। আমরা বিশ্বাস করি, সঠিক গাইডেন্স ও পরিশ্রম দিয়ে যেকোনো লক্ষ্য অর্জন সম্ভব।
            </p>
            <p className="mb-8 text-[#64748B] leading-relaxed">
              ২০১৮ সাল থেকে আমরা হাজার হাজার শিক্ষার্থীকে তাদের স্বপ্নের Medical, Engineering ও University-তে ভর্তি হতে সাহায্য করেছি।
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {VALUES.map((v) => (
                <div key={v} className="flex items-center gap-2">
                  <CheckCircle size={16} style={{ color: "#0047FF", flexShrink: 0 }} />
                  <span className="text-sm font-semibold text-[#021B44]">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="rounded-3xl p-8 text-white" style={{ background: "linear-gradient(135deg, #021B44, #0047FF)" }}>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  <GraduationCap size={24} color="white" />
                </div>
                <div>
                  <p className="font-black text-lg">EAAC</p>
                  <p className="text-xs text-blue-200">Excellence Academic & Admission Coaching</p>
                </div>
              </div>
              <blockquote className="mb-6 text-lg font-semibold leading-relaxed text-blue-100 italic">
                <p>{'"শিক্ষা হলো সেই অস্ত্র যা দিয়ে তুমি পৃথিবী পরিবর্তন করতে পারো।"'}</p>
              </blockquote>
              <div className="space-y-3">
                {[
                  { label: "Medical ভর্তি সাফল্য", pct: 94 },
                  { label: "Engineering ভর্তি সাফল্য", pct: 91 },
                  { label: "শিক্ষার্থী সন্তুষ্টি", pct: 98 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1 flex justify-between text-xs font-semibold text-blue-200">
                      <span>{item.label}</span>
                      <span>{item.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/20">
                      <div className="h-2 rounded-full bg-gradient-to-r from-[#00AEEF] to-white" style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-16" style={{ background: "white" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-[#0047FF]">আমাদের শিক্ষকমণ্ডলী</p>
            <h3 className="text-3xl font-black text-[#021B44] md:text-4xl">সেরা শিক্ষকদের সাথে শিখুন</h3>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {TEAM.map((member) => (
              <div key={member.name} className="rounded-2xl p-6 text-center transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ border: "1.5px solid #B7D4FF", background: "#F4F8FF" }}>
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full text-2xl font-black text-white"
                  style={{ background: `linear-gradient(135deg, ${member.color}, #00AEEF)` }}>
                  {member.name.charAt(0)}
                </div>
                <h4 className="mb-1 font-black text-[#021B44]">{member.name}</h4>
                <p className="mb-3 text-sm font-bold" style={{ color: member.color }}>{member.subject}</p>
                <div className="flex justify-center gap-4">
                  <span className="text-xs font-semibold text-[#64748B]">{member.experience}</span>
                  <span className="text-xs font-semibold text-[#64748B]">শিক্ষার্থী: {member.students}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16" style={{ background: "linear-gradient(135deg, #EEF5FF, #F4F8FF)" }}>
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h3 className="mb-4 text-3xl font-black text-[#021B44]">আমাদের পরিবারের অংশ হোন</h3>
          <p className="mb-8 text-[#64748B]">হাজার হাজার সফল শিক্ষার্থীর সাথে যোগ দিন এবং আপনার স্বপ্নের দিকে এগিয়ে যান।</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/courses" className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#0047FF] px-8 py-4 text-base font-black text-[#0047FF] transition-all hover:bg-[#EEF5FF]">
              কোর্স দেখুন
            </Link>
            <Link href="/register" className="inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-base font-black text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)", boxShadow: "0 8px 30px rgba(0,71,255,0.35)" }}>
              এখনই শুরু করুন <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}