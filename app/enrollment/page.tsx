"use client";
import { BookOpen, Send, Shield } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

type PaymentMethod = "bKash" | "Nagad";

function EnrollmentForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseName = decodeURIComponent(searchParams.get("course") ?? "");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    method: "bKash" as PaymentMethod,
    transactionId: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    console.log("Form data:", form);
    console.log("courseName:", courseName);
    if (!form.name || !form.email || !form.phone || !form.transactionId) {
      setError("সব ঘর পূরণ করুন।");
      return;
    }

    if (!courseName) {
      setError("কোর্স সিলেক্ট করা হয়নি।");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/enrollment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, courseName }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "সমস্যা হয়েছে, আবার চেষ্টা করুন।");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("সার্ভার এর সাথে যোগাযোগ করা যাচ্ছে না।");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F0F6FF] px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-sm border border-[#B7D4FF]">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-8 w-8 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="mb-2 text-xl font-black text-[#021B44]">
            আবেদন সফলভাবে জমা হয়েছে!
          </h2>
          <p className="text-sm leading-relaxed text-[#64748B]">
            আপনার Transaction ID যাচাই করার পর আমরা আপনাকে Gmail-এ জানাবো।
            <br />
            সাধারণত ২৪ ঘণ্টার মধ্যে কোর্স অ্যাক্সেস দেওয়া হবে।
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 rounded-xl bg-[#0047FF] px-6 py-2.5 text-sm font-bold text-white hover:opacity-90"
          >
            হোমে ফিরে যান
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F0F6FF] px-4 py-10">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-sm border border-[#B7D4FF]">
        <div
          className="h-1.5 w-full"
          style={{ background: "linear-gradient(90deg, #0047FF, #00AEEF)" }}
        />

        <div className="p-8">
          <h1 className="mb-1 text-2xl font-black text-[#021B44]">
            ভর্তির আবেদন
          </h1>
          <p className="mb-5 text-sm text-[#64748B]">
            নিচের তথ্য পূরণ করুন। পেমেন্ট যাচাইয়ের পর কোর্স অ্যাক্সেস দেওয়া
            হবে।
          </p>

          {/* Course badge — readonly */}
          {courseName ? (
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg bg-[#E6F1FB] px-3 py-1.5 text-sm font-semibold text-[#0047FF]">
              <BookOpen size={14} />
              {courseName}
            </div>
          ) : (
            <div className="mb-6 rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">
              কোনো কোর্স সিলেক্ট হয়নি। কোর্স পেজ থেকে ভর্তি হন বাটনে ক্লিক
              করুন।
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#475569]">
                পূর্ণ নাম <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="আপনার পূর্ণ নাম লিখুন"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#475569]">
                Gmail ঠিকানা <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="example@gmail.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#475569]">
                মোবাইল নম্বর <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="01XXXXXXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10"
              />
            </div>

            {/* Payment info box */}
            <div className="rounded-xl border border-[#B7D4FF] bg-[#F0F6FF] p-4">
              <p className="mb-2 text-xs font-bold text-[#0047FF]">
                পেমেন্ট করুন
              </p>
              <div className="mb-2 flex flex-wrap gap-2">
                <span className="rounded-lg border border-[#B7D4FF] bg-white px-3 py-1 text-xs text-[#021B44]">
                  <strong className="text-[#0047FF]">bKash:</strong> 01700000000
                </span>
                <span className="rounded-lg border border-[#B7D4FF] bg-white px-3 py-1 text-xs text-[#021B44]">
                  <strong className="text-[#0047FF]">Nagad:</strong> 01800000000
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                উপরের নম্বরে Send Money করুন, তারপর Transaction ID দিন।
              </p>
            </div>

            {/* Payment method */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#475569]">
                পেমেন্ট মাধ্যম <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-3">
                {(["bKash", "Nagad"] as PaymentMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setForm({ ...form, method: m })}
                    className={`flex-1 rounded-xl border py-2.5 text-sm font-bold transition-all ${
                      form.method === m
                        ? "border-[#0047FF] bg-[#E6F1FB] text-[#0047FF]"
                        : "border-[#CBD5E1] text-[#64748B] hover:border-[#0047FF]/40"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Transaction ID */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[#475569]">
                Transaction ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="যেমন: 8N7A6K4D3J"
                value={form.transactionId}
                onChange={(e) =>
                  setForm({ ...form, transactionId: e.target.value })
                }
                className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-sm outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !courseName}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{
                background: "linear-gradient(135deg, #0047FF, #00AEEF)",
              }}
            >
              <Send size={16} />
              {loading ? "জমা হচ্ছে..." : "আবেদন জমা দিন"}
            </button>

            <p className="flex items-center justify-center gap-1 text-xs text-[#94A3B8]">
              <Shield size={12} /> আপনার তথ্য সম্পূর্ণ সুরক্ষিত
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function EnrollmentPage() {
  return (
    <Suspense>
      <EnrollmentForm />
    </Suspense>
  );
}
