"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewCoursePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title"),
      description: formData.get("description"),
      thumbnail: formData.get("thumbnail"),
    };

    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      setError(result.error || "Something went wrong");
      setLoading(false);
      return;
    }

    router.push("/admin/courses");
    router.refresh();
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/courses"
          className="text-blue-400 hover:text-blue-200 transition"
        >
          ← Back
        </Link>
        <h1
          className="text-3xl font-black tracking-wide"
          style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
        >
          New Course
        </h1>
      </div>

      {/* Form */}
      <div
        className="rounded-xl p-8 border"
        style={{
          backgroundColor: "#020F22",
          borderColor: "#0066FF44",
          boxShadow: "0 0 30px #0066FF11",
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-blue-200 font-semibold mb-2">
              Course Title *
            </label>
            <input
              name="title"
              type="text"
              required
              placeholder="যেমন: HSC Physics Complete Course"
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-blue-200 font-semibold mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="এই course সম্পর্কে কিছু লেখো..."
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
            />
          </div>

          {/* Thumbnail */}
          <div>
            <label className="block text-blue-200 font-semibold mb-2">
              Thumbnail URL
            </label>
            <input
              name="thumbnail"
              type="url"
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          {/* Buttons */}
          <div className="flex gap-4">
            <Link
              href="/admin/courses"
              className="flex-1 text-center px-6 py-3 rounded-lg font-semibold border border-blue-500 text-blue-300 hover:bg-blue-900 transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50"
              style={{
                background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                boxShadow: "0 0 20px #0066FF55",
              }}
            >
              {loading ? "Creating..." : "Create Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
