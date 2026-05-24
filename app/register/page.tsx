"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      setLoading(false);
      return;
    }

    router.push("/login");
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
          Register করো
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-blue-200 font-semibold mb-2 text-sm">
              নাম
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="তোমার নাম দাও"
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              style={{
                backgroundColor: "#010A18",
                borderColor: "#0066FF44",
              }}
            />
          </div>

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
              minLength={6}
              placeholder="কমপক্ষে ৬ অক্ষর"
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              style={{
                backgroundColor: "#010A18",
                borderColor: "#0066FF44",
              }}
            />
          </div>

          {error && (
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
            {loading ? "Loading..." : "Register করো →"}
          </button>
        </form>

        <p className="text-center text-sm text-blue-500 mt-6">
          Already account আছে?{" "}
          <Link
            href="/login"
            className="text-blue-300 hover:text-white font-semibold transition"
          >
            Login করো
          </Link>
        </p>
      </div>
    </div>
  );
}
