"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EnrollButton({
  courseId,
  isFree,
}: {
  courseId: string;
  isFree: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleEnroll = async () => {
    setLoading(true);
    try {
      if (isFree) {
        // Free course → direct enrollment
        const res = await fetch("/api/enrollment/free", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseId }),
        });

        const data = await res.json();

        if (data.success) {
          router.refresh(); // Page reload করে enrolled state দেখাবে
        } else {
          alert(data.error || "Something went wrong");
        }
      } else {
        // Paid course → SSLCommerz payment
        const res = await fetch("/api/payment/initiate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseId }),
        });

        const data = await res.json();

        if (data.url) {
          window.location.href = data.url;
        } else {
          alert(data.error || "Something went wrong");
        }
      }
    } catch {
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleEnroll}
      disabled={loading}
      className="rounded-2xl px-8 py-4 text-base font-black text-white transition-all hover:scale-105 disabled:opacity-60"
      style={{
        background: isFree
          ? "linear-gradient(135deg, #00AA44, #00DD66)"
          : "linear-gradient(135deg, #0047FF, #00AEEF)",
        boxShadow: isFree
          ? "0 8px 25px rgba(0,170,68,0.35)"
          : "0 8px 25px rgba(0,71,255,0.35)",
      }}
    >
      {loading
        ? "Processing..."
        : isFree
        ? "Free Enroll করুন →"
        : "এখনই Enroll করুন →"}
    </button>
  );
}