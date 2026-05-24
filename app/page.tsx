import { BarChart3, BookOpen, Video } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom right, #F4F8FF, #FFFFFF, #EAF3FF)",
      }}
    >
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#B7D4FF] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                boxShadow: "0 0 25px rgba(0,102,255,0.35)",
              }}
            ></div>

            <div className="leading-none">
              <h1
                className="text-2xl font-black tracking-[0.2em]"
                style={{
                  color: "#0047FF",
                  textShadow: "0 2px 10px rgba(0,102,255,0.25)",
                }}
              >
                EAAC
              </h1>
            </div>
          </div>

          {/* Nav Items */}
          <div className="hidden items-center gap-10 md:flex">
            {["Home", "Courses", "About", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="px-2 text-sm font-bold text-[#021B44] transition-all duration-300 hover:text-[#0066FF]"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl border border-[#B7D4FF] bg-white px-5 py-2.5 text-sm font-bold text-[#0047FF] transition-all duration-300 hover:bg-[#EEF5FF]"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                boxShadow: "0 10px 30px rgba(0,102,255,0.35)",
              }}
            >
              Register →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative">
        {/* Glow Effects */}
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-200 opacity-40 blur-3xl"></div>

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-200 opacity-40 blur-3xl"></div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-24 text-center lg:px-10">
          {/* Badge */}
          <div
            className="mb-8 rounded-full border px-6 py-2 text-sm font-bold"
            style={{
              borderColor: "#B7D4FF",
              backgroundColor: "#FFFFFF",
              color: "#0047FF",
              boxShadow: "0 4px 20px rgba(0,102,255,0.08)",
            }}
          >
            বাংলাদেশের আধুনিক Learning Platform
          </div>
          {/* Main Title */}
          <h1 className="max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            <span style={{ color: "#021B44" }}>Learn Smart With</span>

            <br />

            <span
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 25px rgba(0,102,255,0.25)",
              }}
            >
              EAAC LMS
            </span>
          </h1>
          {/* Subtitle */}
          <p className="mt-8 max-w-3xl text-lg leading-8 text-[#475569]">
            Complete academic preparation platform for HSC, Admission and
            Competitive Exams with smart learning, premium courses and progress
            tracking system.
          </p>
          {/* Buttons */}
          <div className=" mt-12 flex flex-wrap items-center justify-center gap-10">
            <Link
              href="/register"
              className="inline-flex rounded-xl px-8 py-4 text-base font-black text-white transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                boxShadow: "0 12px 35px rgba(0,102,255,0.35)",
              }}
            >
              Start Learning
            </Link>

            <Link
              href="/courses"
              className="inline-flex rounded-xl border border-[#B7D4FF] bg-white px-8 py-4 text-base font-black text-[#0047FF] transition-all duration-300 hover:bg-[#EEF5FF]"
            >
              Explore Courses
            </Link>
          </div>
          {/* Feature Cards */}
          <div className="mt-40 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Premium Courses",
                desc: "Structured smart learning system",
                icon: BookOpen,
              },
              {
                title: "Progress Tracking",
                desc: "Track every completed lesson",
                icon: BarChart3,
              },
              {
                title: "Video Learning",
                desc: "HD YouTube embedded lectures",
                icon: Video,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border bg-white p-8 transition-all duration-300 hover:-translate-y-2"
                  style={{
                    borderColor: "#B7D4FF",
                    boxShadow: "0 10px 35px rgba(0,102,255,0.08)",
                  }}
                >
                  {/* Icon */}
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2FF]">
                    <Icon size={26} color="#0047FF" />
                  </div>

                  <h3
                    className="text-2xl font-black"
                    style={{ color: "#0047FF" }}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[#64748B]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
     
    </div>
    
  );
}
