"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type Video = {
  id: string;
  title: string;
  order: number;
};

type Module = {
  id: string;
  title: string;
  order: number;
  videos: Video[];
};

export default function ModulesPage() {
  const { courseId } = useParams();
  const [modules, setModules] = useState<Module[]>([]);
  const [courseTitle, setCourseTitle] = useState("");
  const [fetching, setFetching] = useState(true);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/admin/courses/${courseId}`)
      .then((res) => res.json())
      .then((data) => {
        setCourseTitle(data.title);
        setModules(data.modules || []);
        setFetching(false);
      });
  }, [courseId]);

  async function handleAddModule(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    setError("");

    const res = await fetch(`/api/admin/courses/${courseId}/modules`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order: modules.length + 1 }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      setLoading(false);
      return;
    }

    setModules([...modules, data]);
    setTitle("");
    setLoading(false);
  }

  async function handleDeleteModule(moduleId: string) {
    if (!confirm("এই module টা delete করবে?")) return;

    const res = await fetch(
      `/api/admin/courses/${courseId}/modules/${moduleId}`,
      { method: "DELETE" }
    );

    if (res.ok) {
      setModules(modules.filter((m) => m.id !== moduleId));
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
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/courses"
          className="text-blue-400 hover:text-blue-200 transition"
        >
          ← Back
        </Link>
        <div>
          <h1
            className="text-3xl font-black tracking-wide"
            style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
          >
            Modules
          </h1>
          <p className="text-blue-300 mt-1">{courseTitle}</p>
        </div>
      </div>

      {/* Add Module Form */}
      <div
        className="rounded-xl p-6 border mb-8"
        style={{
          backgroundColor: "#020F22",
          borderColor: "#0066FF44",
          boxShadow: "0 0 30px #0066FF11",
        }}
      >
        <h2 className="text-blue-200 font-bold mb-4">+ New Module</h2>
        <form onSubmit={handleAddModule} className="flex gap-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Module title লেখো..."
            className="flex-1 px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, #0066FF, #00AAFF)",
              boxShadow: "0 0 20px #0066FF55",
            }}
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </form>
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
      </div>

      {/* Module List */}
      {modules.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center border"
          style={{ backgroundColor: "#020F22", borderColor: "#0066FF44" }}
        >
          <p className="text-4xl mb-4">📦</p>
          <p className="text-blue-300 text-lg">এখনো কোনো module নেই</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {modules.map((module) => (
            <div
              key={module.id}
              className="rounded-xl p-5 border flex items-center justify-between"
              style={{
                backgroundColor: "#020F22",
                borderColor: "#0066FF44",
                boxShadow: "0 0 20px #0066FF11",
              }}
            >
              <div>
                <p className="text-white font-bold">
                  {module.order}. {module.title}
                </p>
                <p className="text-blue-400 text-sm mt-1">
                  🎬 {module.videos.length} Videos
                </p>
              </div>

              <div className="flex gap-2">
                <Link
                  href={`/admin/courses/${courseId}/modules/${module.id}/videos`}
                  className="px-4 py-2 rounded-lg text-sm font-semibold transition"
                  style={{
                    background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                  }}
                >
                  🎬 Videos
                </Link>
                <button
                  onClick={() => handleDeleteModule(module.id)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold border border-red-500 text-red-400 hover:bg-red-900 transition"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}