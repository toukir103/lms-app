"use client";

import { useState } from "react";

type Props = {
  videoId: string;
  youtubeId: string;
  courseId: string;
  isCompleted: boolean;
};

export default function VideoPlayer({
  videoId,
  youtubeId,
  courseId,
  isCompleted: initialCompleted,
}: Props) {
  const [isCompleted, setIsCompleted] = useState(initialCompleted);
  const [loading, setLoading] = useState(false);

  async function markAsCompleted() {
    if (isCompleted || loading) return;
    setLoading(true);

    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ videoId }),
    });

    if (res.ok) {
      setIsCompleted(true);
    }

    setLoading(false);
  }

  return (
    <div>
      {/* YouTube Embed */}
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
          title="Video Player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>

      {/* Mark as Completed Button */}
      <div
        className="px-6 py-4 flex items-center justify-between"
        style={{ backgroundColor: "#020F22" }}
      >
        <p className="text-blue-300 text-sm">
          {isCompleted
            ? "✅ এই video টা complete করেছো!"
            : "⏳ Video দেখা শেষ হলে complete করো"}
        </p>

        <button
          onClick={markAsCompleted}
          disabled={isCompleted || loading}
          className="px-6 py-2 rounded-lg font-semibold transition disabled:opacity-60"
          style={
            isCompleted
              ? {
                  backgroundColor: "#064e3b",
                  color: "#6ee7b7",
                  border: "1px solid #059669",
                }
              : {
                  background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                  boxShadow: "0 0 20px #0066FF55",
                }
          }
        >
          {loading
            ? "Saving..."
            : isCompleted
              ? "✅ Completed"
              : "Mark as Complete"}
        </button>
      </div>
    </div>
  );
}
