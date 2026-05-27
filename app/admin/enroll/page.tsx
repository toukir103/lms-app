"use client";

import { useState, useEffect } from "react";

interface Course {
  id: string;
  title: string;
  isPublished: boolean;
}

export default function AdminEnrollPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingCourses, setFetchingCourses] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    courseId: "",
  });

  // Courses লোড করো
  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await fetch("/api/admin/courses");
        const data = await res.json();
        setCourses(data.courses || data || []);
      } catch {
        console.error("Courses লোড হয়নি");
      } finally {
        setFetchingCourses(false);
      }
    }
    fetchCourses();
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setMessage(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/admin/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ type: "error", text: data.error || "সমস্যা হয়েছে" });
      } else {
        setMessage({ type: "success", text: data.message });
        setForm({ name: "", email: "", phone: "", courseId: "" });
      }
    } catch {
      setMessage({ type: "error", text: "নেটওয়ার্ক সমস্যা হয়েছে" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#021B44]">Student Enroll করুন</h1>
        <p className="text-[#64748B] text-sm mt-1">
          নতুন student-এর জন্য অ্যাকাউন্ট তৈরি হবে এবং temp password ইমেইলে পাঠানো হবে।
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl border border-[#B7D4FF] shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-[#021B44] mb-1.5">
              পূর্ণ নাম <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="যেমন: রাহেলা বেগম"
              className="w-full px-4 py-2.5 rounded-lg border border-[#B7D4FF] bg-[#F4F8FF] text-[#021B44] text-sm focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#021B44] mb-1.5">
              ইমেইল <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="student@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-[#B7D4FF] bg-[#F4F8FF] text-[#021B44] text-sm focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10 transition"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-[#021B44] mb-1.5">
              ফোন নম্বর{" "}
              <span className="text-[#64748B] font-normal">(ঐচ্ছিক)</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="01XXXXXXXXX"
              className="w-full px-4 py-2.5 rounded-lg border border-[#B7D4FF] bg-[#F4F8FF] text-[#021B44] text-sm focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10 transition"
            />
          </div>

          {/* Course */}
          <div>
            <label className="block text-sm font-medium text-[#021B44] mb-1.5">
              কোর্স <span className="text-red-500">*</span>
            </label>
            {fetchingCourses ? (
              <div className="w-full px-4 py-2.5 rounded-lg border border-[#B7D4FF] bg-[#F4F8FF] text-[#64748B] text-sm">
                লোড হচ্ছে...
              </div>
            ) : (
              <select
                name="courseId"
                value={form.courseId}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-[#B7D4FF] bg-[#F4F8FF] text-[#021B44] text-sm focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10 transition"
              >
                <option value="">— কোর্স বেছে নিন —</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                    {!course.isPublished ? " (unpublished)" : ""}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Message */}
          {message && (
            <div
              className={`px-4 py-3 rounded-lg text-sm font-medium ${
                message.type === "success"
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {message.type === "success" ? "✅ " : "❌ "}
              {message.text}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#0047FF] hover:bg-[#0033CC] text-white font-semibold rounded-lg text-sm transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "প্রসেস হচ্ছে..." : "Enroll করুন ও Email পাঠান"}
          </button>
        </form>
      </div>

      {/* Info box */}
      <div className="mt-4 bg-[#EEF4FF] border border-[#B7D4FF] rounded-xl p-4 text-sm text-[#0047FF]">
        <p className="font-semibold mb-1">কীভাবে কাজ করে?</p>
        <ul className="text-[#64748B] space-y-1 list-disc list-inside">
          <li>নতুন student হলে — অ্যাকাউন্ট তৈরি + temp password ইমেইলে যাবে</li>
          <li>আগের student হলে — শুধু কোর্সে enroll হবে</li>
          <li>Student নিজে Settings থেকে password পরিবর্তন করবে</li>
        </ul>
      </div>
    </div>
  );
}