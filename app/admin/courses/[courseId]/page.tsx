"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditCoursePage() {
  const router = useRouter();
  const { courseId } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    thumbnail: "",
    isPublished: false,
  });

  useEffect(() => {
    fetch(`/api/admin/courses/${courseId}`)
      .then((res) => res.json())
      .then((data) => {
        setForm({
          title: data.title || "",
          description: data.description || "",
          thumbnail: data.thumbnail || "",
          isPublished: data.isPublished || false,
        });
        setFetching(false);
      });
  }, [courseId]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch(`/api/admin/courses/${courseId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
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

  async function handleDelete() {
    if (!confirm("এই course টা delete করবে?")) return;

    const res = await fetch(`/api/admin/courses/${courseId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      router.push("/admin/courses");
      router.refresh();
    }
  }

  if (fetching) {
    return (
      <div className="flex items-center justify-center h-64">
        <p
          className="text-xl font-bold animate-pulse"
          style={{ color: "#00AAFF" }}
        >
          Loading...
        </p>
      </div>
    );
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
          Edit Course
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
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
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
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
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
              type="url"
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
            />
          </div>

          {/* Published Toggle */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isPublished"
              checked={form.isPublished}
              onChange={(e) =>
                setForm({ ...form, isPublished: e.target.checked })
              }
              className="w-5 h-5 accent-blue-500"
            />
            <label
              htmlFor="isPublished"
              className="text-blue-200 font-semibold cursor-pointer"
            >
              Published (Students দেখতে পাবে)
            </label>
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleDelete}
              className="px-6 py-3 rounded-lg font-semibold border border-red-500 text-red-400 hover:bg-red-900 transition"
            >
              🗑️ Delete
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50"
              style={{
                background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                boxShadow: "0 0 20px #0066FF55",
              }}
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
