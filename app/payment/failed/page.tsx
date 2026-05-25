import Link from "next/link";

export default function PaymentFailed() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6"
      style={{ background: "#F4F8FF" }}>
      <div className="rounded-3xl bg-white p-12 text-center shadow-xl"
        style={{ border: "1.5px solid #B7D4FF" }}>
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
          <span className="text-3xl text-red-500">✕</span>
        </div>
        <h2 className="mb-2 text-2xl font-black text-[#021B44]">
          Payment ব্যর্থ হয়েছে
        </h2>
        <p className="mb-8 text-[#64748B]">
          আবার চেষ্টা করুন অথবা অন্য payment method ব্যবহার করুন।
        </p>
        <Link href="/courses"
          className="rounded-2xl px-8 py-3 font-black text-white"
          style={{ background: "linear-gradient(135deg, #0047FF, #00AEEF)" }}>
          Courses-এ ফিরুন
        </Link>
      </div>
    </div>
  );
}