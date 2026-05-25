"use client";

import {
  ChevronRight,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const CONTACT_INFO = [
  {
    icon: Phone,
    title: "ফোন",
    value: "+880 1700-000000",
    sub: "সকাল ৯টা — রাত ৯টা",
    color: "#0047FF",
  },
  {
    icon: Mail,
    title: "ইমেইল",
    value: "info@eaac.edu.bd",
    sub: "২৪ ঘণ্টার মধ্যে উত্তর",
    color: "#00AEEF",
  },
  {
    icon: MapPin,
    title: "ঠিকানা",
    value: "ঢাকা, বাংলাদেশ",
    sub: "মিরপুর, ঢাকা-১২১৬",
    color: "#0066FF",
  },
  {
    icon: Clock,
    title: "অফিস সময়",
    value: "শনি — বৃহস্পতিবার",
    sub: "সকাল ৯টা — বিকাল ৬টা",
    color: "#021B44",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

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
                  color: item.href === "/contact" ? "#0047FF" : "#021B44",
                }}
              >
                {item.label}
                {item.href === "/contact" && (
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

      {/* Hero */}
      <div
        className="relative overflow-hidden py-20 md:py-28"
        style={{
          background:
            "linear-gradient(135deg, #021B44 0%, #0047FF 60%, #00AEEF 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-[#B7D4FF]">
            যোগাযোগ করুন
          </p>
          <h2 className="mb-6 text-4xl font-black text-white md:text-5xl">
            আমরা সাহায্য করতে <br />
            <span style={{ color: "#00AEEF" }}>সর্বদা প্রস্তুত</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-blue-100">
            যেকোনো প্রশ্ন বা সমস্যায় আমাদের সাথে যোগাযোগ করুন। আমাদের টিম
            সর্বদা আপনার সেবায় নিয়োজিত।
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="mx-auto -mt-8 max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {CONTACT_INFO.map((info) => {
            const Icon = info.icon;
            return (
              <div
                key={info.title}
                className="flex flex-col items-center rounded-2xl bg-white p-5 text-center shadow-lg"
                style={{ border: "1.5px solid #B7D4FF" }}
              >
                <div
                  className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ background: `${info.color}15` }}
                >
                  <Icon size={20} style={{ color: info.color }} />
                </div>
                <p className="text-xs font-bold text-[#64748B] mb-1">
                  {info.title}
                </p>
                <p className="text-sm font-black text-[#021B44] leading-tight">
                  {info.value}
                </p>
                <p className="text-xs text-[#64748B] mt-1">{info.sub}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form + Map */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <div
            className="rounded-3xl bg-white p-8 shadow-lg"
            style={{ border: "1.5px solid #B7D4FF" }}
          >
            <div className="mb-8 flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                }}
              >
                <MessageCircle size={22} color="white" />
              </div>
              <div>
                <h3 className="text-xl font-black text-[#021B44]">
                  মেসেজ পাঠান
                </h3>
                <p className="text-sm text-[#64748B]">আমরা শীঘ্রই উত্তর দেব</p>
              </div>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                  }}
                >
                  <Send size={28} color="white" />
                </div>
                <h4 className="mb-2 text-xl font-black text-[#021B44]">
                  মেসেজ পাঠানো হয়েছে!
                </h4>
                <p className="text-[#64748B]">
                  ধন্যবাদ। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-6 rounded-xl border border-[#B7D4FF] px-6 py-2.5 text-sm font-bold text-[#0047FF] hover:bg-[#EEF5FF]"
                >
                  আরেকটি মেসেজ পাঠান
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#021B44]">
                      আপনার নাম *
                    </label>
                    <input
                      type="text"
                      placeholder="নাম লিখুন"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full rounded-xl border px-4 py-3 text-sm text-[#021B44] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#0047FF]"
                      style={{ borderColor: "#B7D4FF", background: "#F4F8FF" }}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#021B44]">
                      ফোন নম্বর
                    </label>
                    <input
                      type="tel"
                      placeholder="01XXXXXXXXX"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full rounded-xl border px-4 py-3 text-sm text-[#021B44] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#0047FF]"
                      style={{ borderColor: "#B7D4FF", background: "#F4F8FF" }}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#021B44]">
                    ইমেইল *
                  </label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border px-4 py-3 text-sm text-[#021B44] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#0047FF]"
                    style={{ borderColor: "#B7D4FF", background: "#F4F8FF" }}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#021B44]">
                    বিষয়
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="w-full rounded-xl border px-4 py-3 text-sm text-[#021B44] outline-none transition-all focus:border-[#0047FF]"
                    style={{ borderColor: "#B7D4FF", background: "#F4F8FF" }}
                  >
                    <option value="">বিষয় নির্বাচন করুন</option>
                    <option value="admission">ভর্তি সংক্রান্ত</option>
                    <option value="course">কোর্স সম্পর্কিত</option>
                    <option value="technical">Technical সমস্যা</option>
                    <option value="payment">পেমেন্ট সংক্রান্ত</option>
                    <option value="other">অন্যান্য</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#021B44]">
                    বার্তা *
                  </label>
                  <textarea
                    placeholder="আপনার বার্তা লিখুন..."
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border px-4 py-3 text-sm text-[#021B44] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#0047FF]"
                    style={{ borderColor: "#B7D4FF", background: "#F4F8FF" }}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={
                    loading || !form.name || !form.email || !form.message
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-black text-white transition-all hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
                  style={{
                    background: "linear-gradient(135deg, #0047FF, #00AEEF)",
                    boxShadow: "0 8px 25px rgba(0,71,255,0.35)",
                  }}
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      পাঠানো হচ্ছে...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> মেসেজ পাঠান
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right side info */}
          <div className="flex flex-col gap-6">
            {/* WhatsApp CTA */}
            <div
              className="rounded-3xl p-8 text-white"
              style={{
                background: "linear-gradient(135deg, #021B44, #0047FF)",
              }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <MessageCircle size={24} color="white" />
              </div>
              <h4 className="mb-2 text-xl font-black">
                WhatsApp-এ যোগাযোগ করুন
              </h4>
              <p className="mb-6 text-sm text-blue-200 leading-relaxed">
                দ্রুত সাড়া পেতে আমাদের WhatsApp-এ মেসেজ করুন। আমাদের টিম সবসময়
                ready।
              </p>
              <a
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-black text-[#0047FF] transition-all hover:scale-105"
              >
                WhatsApp করুন <ChevronRight size={16} />
              </a>
            </div>

            {/* FAQ */}
            <div
              className="rounded-3xl bg-white p-8"
              style={{ border: "1.5px solid #B7D4FF" }}
            >
              <h4 className="mb-6 text-lg font-black text-[#021B44]">
                সাধারণ জিজ্ঞাসা
              </h4>
              <div className="space-y-4">
                {[
                  {
                    q: "কোর্সে কিভাবে ভর্তি হব?",
                    a: "Register করুন, তারপর Courses থেকে পছন্দের কোর্সে ভর্তি হন।",
                  },
                  {
                    q: "পেমেন্ট কিভাবে করব?",
                    a: "bKash, Nagad, ক্রেডিট/ডেবিট কার্ড সব মাধ্যমে পেমেন্ট করা যায়।",
                  },
                  {
                    q: "ভিডিও কি offline দেখা যাবে?",
                    a: "না, সব ভিডিও online stream-এ দেখতে হবে।",
                  },
                ].map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl p-4"
                    style={{ background: "#F4F8FF" }}
                  >
                    <p className="mb-1 text-sm font-black text-[#021B44]">
                      {faq.q}
                    </p>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
