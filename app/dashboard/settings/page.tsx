"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setMessage(null);
  }

  function toggleShow(field: "current" | "new" | "confirm") {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  }

  // Password strength checker
  function getStrength(password: string): { level: number; label: string; color: string } {
    if (!password) return { level: 0, label: "", color: "" };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { level: 1, label: "দুর্বল", color: "bg-red-500" };
    if (score === 2) return { level: 2, label: "মোটামুটি", color: "bg-yellow-500" };
    if (score === 3) return { level: 3, label: "ভালো", color: "bg-blue-500" };
    return { level: 4, label: "শক্তিশালী", color: "bg-green-500" };
  }

  const strength = getStrength(form.newPassword);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    if (form.newPassword !== form.confirmPassword) {
      setMessage({ type: "error", text: "নতুন পাসওয়ার্ড দুটো মিলছে না" });
      return;
    }
    if (form.newPassword.length < 6) {
      setMessage({ type: "error", text: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে" });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/user/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ type: "error", text: data.error || "সমস্যা হয়েছে" });
      } else {
        setMessage({ type: "success", text: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!" });
        setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      }
    } catch {
      setMessage({ type: "error", text: "নেটওয়ার্ক সমস্যা হয়েছে" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto py-10 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#021B44]">সেটিংস</h1>
        <p className="text-[#64748B] text-sm mt-1">আপনার অ্যাকাউন্টের পাসওয়ার্ড পরিবর্তন করুন</p>
      </div>

      <div className="bg-white rounded-2xl border border-[#B7D4FF] shadow-sm p-6">
        <h2 className="text-base font-semibold text-[#021B44] mb-5 flex items-center gap-2">
          <span className="w-7 h-7 bg-[#EEF4FF] rounded-lg flex items-center justify-center text-[#0047FF] text-xs">🔒</span>
          পাসওয়ার্ড পরিবর্তন
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-[#021B44] mb-1.5">
              বর্তমান পাসওয়ার্ড
            </label>
            <div className="relative">
              <input
                type={showPasswords.current ? "text" : "password"}
                name="currentPassword"
                value={form.currentPassword}
                onChange={handleChange}
                required
                placeholder="আপনার বর্তমান পাসওয়ার্ড"
                className="w-full px-4 py-2.5 pr-10 rounded-lg border border-[#B7D4FF] bg-[#F4F8FF] text-[#021B44] text-sm focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10 transition"
              />
              <button
                type="button"
                onClick={() => toggleShow("current")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0047FF] text-xs"
              >
                {showPasswords.current ? "লুকান" : "দেখুন"}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-[#021B44] mb-1.5">
              নতুন পাসওয়ার্ড
            </label>
            <div className="relative">
              <input
                type={showPasswords.new ? "text" : "password"}
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                required
                placeholder="কমপক্ষে ৬ অক্ষর"
                className="w-full px-4 py-2.5 pr-10 rounded-lg border border-[#B7D4FF] bg-[#F4F8FF] text-[#021B44] text-sm focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/10 transition"
              />
              <button
                type="button"
                onClick={() => toggleShow("new")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0047FF] text-xs"
              >
                {showPasswords.new ? "লুকান" : "দেখুন"}
              </button>
            </div>

            {/* Strength bar */}
            {form.newPassword && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all ${
                        i <= strength.level ? strength.color : "bg-[#E2E8F0]"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-[#64748B]">
                  শক্তি:{" "}
                  <span
                    className={
                      strength.level <= 1
                        ? "text-red-500"
                        : strength.level === 2
                        ? "text-yellow-600"
                        : strength.level === 3
                        ? "text-blue-600"
                        : "text-green-600"
                    }
                  >
                    {strength.label}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-[#021B44] mb-1.5">
              নতুন পাসওয়ার্ড নিশ্চিত করুন
            </label>
            <div className="relative">
              <input
                type={showPasswords.confirm ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                placeholder="আবার লিখুন"
                className={`w-full px-4 py-2.5 pr-10 rounded-lg border bg-[#F4F8FF] text-[#021B44] text-sm focus:outline-none focus:ring-2 transition ${
                  form.confirmPassword && form.confirmPassword !== form.newPassword
                    ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                    : form.confirmPassword && form.confirmPassword === form.newPassword
                    ? "border-green-400 focus:border-green-400 focus:ring-green-100"
                    : "border-[#B7D4FF] focus:border-[#0047FF] focus:ring-[#0047FF]/10"
                }`}
              />
              <button
                type="button"
                onClick={() => toggleShow("confirm")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0047FF] text-xs"
              >
                {showPasswords.confirm ? "লুকান" : "দেখুন"}
              </button>
            </div>
            {form.confirmPassword && form.confirmPassword !== form.newPassword && (
              <p className="text-xs text-red-500 mt-1">পাসওয়ার্ড মিলছে না</p>
            )}
            {form.confirmPassword && form.confirmPassword === form.newPassword && (
              <p className="text-xs text-green-600 mt-1">✓ পাসওয়ার্ড মিলেছে</p>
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
            className="w-full py-3 bg-[#0047FF] hover:bg-[#0033CC] text-white font-semibold rounded-lg text-sm transition disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {loading ? "পরিবর্তন হচ্ছে..." : "পাসওয়ার্ড পরিবর্তন করুন"}
          </button>
        </form>
      </div>

      {/* Tips */}
      <div className="mt-4 bg-[#EEF4FF] border border-[#B7D4FF] rounded-xl p-4 text-sm text-[#64748B]">
        <p className="font-semibold text-[#0047FF] mb-1">💡 নিরাপদ পাসওয়ার্ডের টিপস</p>
        <ul className="space-y-0.5 list-disc list-inside">
          <li>কমপক্ষে ৮ অক্ষর ব্যবহার করুন</li>
          <li>বড় ও ছোট হাতের অক্ষর মিলিয়ে লিখুন</li>
          <li>সংখ্যা ও বিশেষ চিহ্ন (!@#$) যোগ করুন</li>
        </ul>
      </div>
    </div>
  );
}