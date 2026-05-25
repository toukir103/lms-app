"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setUnverifiedEmail("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      // ✅ Email verified না হলে আলাদা message
      if (result.error === "EMAIL_NOT_VERIFIED") {
        setUnverifiedEmail(email);
        setError("EMAIL_NOT_VERIFIED");
      } else {
        setError("Email বা Password ভুল আছে");
      }
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  // ✅ Verification email আবার পাঠানো
  async function handleResendVerification() {
    if (!unverifiedEmail) return;
    setLoading(true);

    try {
      const res = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: unverifiedEmail }),
      });

      if (res.ok) {
        setError("RESENT");
      } else {
        setError("resend_failed");
      }
    } catch {
      setError("resend_failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ backgroundColor: "#020B18" }}
    >
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ backgroundColor: "#0066FF" }}
      />

      {/* Logo */}
      <Link href="/">
        <h1
          className="text-4xl font-black tracking-widest mb-2"
          style={{
            color: "#00AAFF",
            textShadow: "0 0 20px #0066FF, 0 0 40px #0066FF",
          }}
        >
          EAAC
        </h1>
      </Link>
      <p className="text-blue-400 mb-8 text-sm">
        Excellence Academic & Admission Coaching
      </p>

      {/* Card */}
      <div
        className="w-full max-w-md rounded-2xl p-8 border"
        style={{
          backgroundColor: "#020F22",
          borderColor: "#0066FF44",
          boxShadow: "0 0 60px #0066FF11",
        }}
      >
        <h2 className="text-2xl font-black text-white text-center mb-6">
          Login করো
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-blue-200 font-semibold mb-2 text-sm">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="তোমার email দাও"
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              style={{
                backgroundColor: "#010A18",
                borderColor: "#0066FF44",
              }}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-blue-200 font-semibold mb-2 text-sm">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="তোমার password দাও"
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              style={{
                backgroundColor: "#010A18",
                borderColor: "#0066FF44",
              }}
            />
          </div>

          {/* ✅ Error Messages */}
          {error === "EMAIL_NOT_VERIFIED" && (
            <div
              className="px-4 py-3 rounded-lg text-sm text-yellow-400 text-center space-y-2"
              style={{
                backgroundColor: "#FFAA0011",
                border: "1px solid #FFAA0033",
              }}
            >
              <p>📧 তোমার email verify হয়নি!</p>
              <p className="text-yellow-300 text-xs">
                {unverifiedEmail} এ verification email পাঠানো হয়েছিল।
              </p>
              <button
                type="button"
                onClick={handleResendVerification}
                disabled={loading}
                className="mt-1 text-xs underline text-yellow-200 hover:text-white transition disabled:opacity-50"
              >
                আবার verification email পাঠাও →
              </button>
            </div>
          )}

          {error === "RESENT" && (
            <div
              className="px-4 py-3 rounded-lg text-sm text-green-400 text-center"
              style={{
                backgroundColor: "#00FF0011",
                border: "1px solid #00FF0033",
              }}
            >
              ✅ Verification email পাঠানো হয়েছে! inbox চেক করো।
            </div>
          )}

          {error === "resend_failed" && (
            <div
              className="px-4 py-3 rounded-lg text-sm text-red-400 text-center"
              style={{
                backgroundColor: "#FF000011",
                border: "1px solid #FF444433",
              }}
            >
              ⚠️ Email পাঠাতে সমস্যা হয়েছে, আবার চেষ্টা করো।
            </div>
          )}

          {error && !["EMAIL_NOT_VERIFIED", "RESENT", "resend_failed"].includes(error) && (
            <div
              className="px-4 py-3 rounded-lg text-sm text-red-400 text-center"
              style={{
                backgroundColor: "#FF000011",
                border: "1px solid #FF444433",
              }}
            >
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-bold text-white transition disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, #0066FF, #00AAFF)",
              boxShadow: "0 0 20px #0066FF55",
            }}
          >
            {loading ? "Loading..." : "Login →"}
          </button>
        </form>

        <p className="text-center text-sm text-blue-500 mt-6">
          Account নেই?{" "}
          <Link
            href="/register"
            className="text-blue-300 hover:text-white font-semibold transition"
          >
            Register করো
          </Link>
        </p>
      </div>
    </div>
  );
}