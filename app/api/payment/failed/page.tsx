import Link from "next/link";

export default function PaymentFailedPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#010A18" }}
    >
      <div
        className="rounded-2xl p-10 text-center max-w-md w-full border"
        style={{
          backgroundColor: "#020F22",
          borderColor: "#FF444433",
          boxShadow: "0 0 40px #FF000022",
        }}
      >
        <div className="text-6xl mb-4">❌</div>
        <h1 className="text-3xl font-black mb-3 text-red-400">
          Payment Failed!
        </h1>
        <p className="text-gray-400 mb-8">
          Payment সফল হয়নি। আবার চেষ্টা করো অথবা অন্য payment method ব্যবহার করো।
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard/courses"
            className="inline-block rounded-xl px-6 py-3 font-bold text-white border border-red-500 hover:bg-red-500 hover:bg-opacity-20 transition"
          >
            ← Courses এ ফিরে যাও
          </Link>
        </div>
      </div>
    </div>
  );
}