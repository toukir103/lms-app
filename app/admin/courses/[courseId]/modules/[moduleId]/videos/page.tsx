"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type Video = {
  id: string;
  title: string;
  youtubeId: string;
  order: number;
  duration: number | null;
  isLocked: boolean;
};

export default function VideosPage() {
  const { courseId, moduleId } = useParams();
  const [videos, setVideos] = useState<Video[]>([]);
  const [moduleTitle, setModuleTitle] = useState("");
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    youtubeId: "",
    duration: "",
  });

  useEffect(() => {
    fetch(`/api/admin/courses/${courseId}/modules/${moduleId}/videos`)
      .then((res) => res.json())
      .then((data) => {
        setModuleTitle(data.moduleTitle || "");
        setVideos(data.videos || []);
        setFetching(false);
      });
  }, [courseId, moduleId]);

  async function handleAddVideo(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.youtubeId.trim()) return;
    setLoading(true);
    setError("");

    const res = await fetch(
      `/api/admin/courses/${courseId}/modules/${moduleId}/videos`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          youtubeId: form.youtubeId,
          duration: form.duration ? parseInt(form.duration) : null,
          order: videos.length + 1,
        }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      setLoading(false);
      return;
    }

    setVideos([...videos, data]);
    setForm({ title: "", youtubeId: "", duration: "" });
    setLoading(false);
  }

  async function handleToggleLock(videoId: string, isLocked: boolean) {
    const res = await fetch(
      `/api/admin/courses/${courseId}/modules/${moduleId}/videos/${videoId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isLocked: !isLocked }),
      },
    );

    if (res.ok) {
      setVideos(
        videos.map((v) =>
          v.id === videoId ? { ...v, isLocked: !isLocked } : v,
        ),
      );
    }
  }

  async function handleDeleteVideo(videoId: string) {
    if (!confirm("এই video টা delete করবে?")) return;

    const res = await fetch(
      `/api/admin/courses/${courseId}/modules/${moduleId}/videos/${videoId}`,
      { method: "DELETE" },
    );

    if (res.ok) {
      setVideos(videos.filter((v) => v.id !== videoId));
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
          href={`/admin/courses/${courseId}/modules`}
          className="text-blue-400 hover:text-blue-200 transition"
        >
          ← Back
        </Link>
        <div>
          <h1
            className="text-3xl font-black tracking-wide"
            style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
          >
            Videos
          </h1>
          <p className="text-blue-300 mt-1">{moduleTitle}</p>
        </div>
      </div>

      {/* Add Video Form */}
      <div
        className="rounded-xl p-6 border mb-8"
        style={{
          backgroundColor: "#020F22",
          borderColor: "#0066FF44",
          boxShadow: "0 0 30px #0066FF11",
        }}
      >
        <h2 className="text-blue-200 font-bold mb-4">+ New Video</h2>
        <form onSubmit={handleAddVideo} className="space-y-4">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Video title লেখো..."
            className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
          />
          <input
            type="text"
            value={form.youtubeId}
            onChange={(e) => setForm({ ...form, youtubeId: e.target.value })}
            placeholder="YouTube Video ID (যেমন: dQw4w9WgXcQ)"
            className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
          />
          <input
            type="number"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            placeholder="Duration (seconds এ, যেমন: 3600)"
            className="w-full px-4 py-3 rounded-lg border text-white placeholder-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ backgroundColor: "#010A18", borderColor: "#0066FF44" }}
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, #0066FF, #00AAFF)",
              boxShadow: "0 0 20px #0066FF55",
            }}
          >
            {loading ? "Adding..." : "+ Add Video"}
          </button>
        </form>
      </div>

      {/* Video List */}
      {videos.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center border"
          style={{ backgroundColor: "#020F22", borderColor: "#0066FF44" }}
        >
          <p className="text-4xl mb-4">🎬</p>
          <p className="text-blue-300 text-lg">এখনো কোনো video নেই</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {videos.map((video) => (
            <div
              key={video.id}
              className="rounded-xl p-5 border flex items-center justify-between"
              style={{
                backgroundColor: "#020F22",
                borderColor: video.isLocked ? "#FF004422" : "#0066FF44",
                boxShadow: video.isLocked
                  ? "0 0 20px #FF004411"
                  : "0 0 20px #0066FF11",
              }}
            >
              <div className="flex items-center gap-4">
                <Image
                  src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                  alt={video.title}
                  width={96}
                  height={64}
                  className="rounded-lg object-cover"
                />
                <div>
                  <p className="text-white font-bold">
                    {video.isLocked ? "🔒" : "🔓"} {video.order}. {video.title}
                  </p>
                  <p className="text-blue-400 text-sm mt-1">
                    🎞️ {video.youtubeId}
                    {video.duration && (
                      <span className="ml-3">
                        ⏱️ {Math.floor(video.duration / 60)} min
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                {/* Lock Toggle */}
                <button
                  onClick={() => handleToggleLock(video.id, video.isLocked)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold transition"
                  style={
                    video.isLocked
                      ? {
                          border: "1px solid #FF4444",
                          color: "#FF4444",
                        }
                      : {
                          border: "1px solid #00AAFF",
                          color: "#00AAFF",
                        }
                  }
                >
                  {video.isLocked ? "🔒 Locked" : "🔓 Unlocked"}
                </button>

                {/* Delete */}
                <button
                  onClick={() => handleDeleteVideo(video.id)}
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
