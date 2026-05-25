import Link from "next/link";

export default function PaymentCancelledPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#010A18" }}
    >
      <div
        className="rounded-2xl p-10 text-center max-w-md w-full border"
        style={{
          backgroundColor: "#020F22",
          borderColor: "#FFB30033",
          boxShadow: "0 0 40px #FFB30011",
        }}
      >
        <div className="text-6xl mb-4">⚠️</div>
        <h1 className="text-3xl font-black mb-3 text-yellow-400">
          Payment Cancelled
        </h1>
        <p className="text-gray-400 mb-8">
          তুমি payment cancel করেছো। যখন চাও enroll করতে পারবে।
        </p>

        <Link
          href="/dashboard/courses"
          className="inline-block rounded-xl px-8 py-4 font-black text-white"
          style={{
            background: "linear-gradient(135deg, #FFB300, #FF6600)",
            boxShadow: "0 8px 25px rgba(255,179,0,0.3)",
          }}
        >
          Courses দেখো →
        </Link>
      </div>
    </div>
  );
}