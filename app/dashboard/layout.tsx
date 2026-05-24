import { auth } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

const colors = {
  background: "#F4F8FF",
  primary: "#0047FF",
  secondary: "#0066FF",
  accent: "#00AEEF",
  dark: "#021B44",
  card: "#FFFFFF",
  border: "#B7D4FF",
  text: "#0F172A",
  lightText: "#64748B",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.background }}
    >
      {/* NAVBAR */}
      <nav
        className="flex items-center justify-between px-8 py-4 sticky top-0 z-50"
        style={{
          backgroundColor: colors.card,
          borderBottom: `1px solid ${colors.border}`,
          boxShadow: "0 5px 20px rgba(0,71,255,0.08)",
        }}
      >
        {/* Logo */}
        <Link href="/dashboard">
          <span
            className="text-2xl font-black tracking-widest"
            style={{
              color: colors.primary,
              textShadow: "0 0 10px rgba(0,71,255,0.25)",
            }}
          >
            EAAC
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-lg text-sm font-medium transition"
            style={{
              color: colors.dark,
            }}
          >
            🏠 Dashboard
          </Link>

          <Link
            href="/dashboard/courses"
            className="px-4 py-2 rounded-lg text-sm font-medium transition"
            style={{ color: colors.dark }}
          >
            📚 My Courses
          </Link>

          <Link
            href="/dashboard/progress"
            className="px-4 py-2 rounded-lg text-sm font-medium transition"
            style={{ color: colors.dark }}
          >
            📊 Progress
          </Link>
        </div>

        {/* USER */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="font-semibold text-sm" style={{ color: colors.dark }}>
              {session.user?.name}
            </p>
            <p className="text-xs" style={{ color: colors.lightText }}>
              {session.user?.email}
            </p>
          </div>

          <Link
            href="/api/auth/signout"
            className="px-4 py-2 rounded-lg text-sm font-semibold transition"
            style={{
              color: "#fff",
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
              boxShadow: "0 8px 20px rgba(0,71,255,0.25)",
            }}
          >
            🚪 Logout
          </Link>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main
        className="flex-1 p-8 max-w-7xl mx-auto w-full"
        style={{ color: colors.text }}
      >
        {children}
      </main>

      {/* FOOTER */}
      <footer
        className="text-center py-5 text-xs"
        style={{
          borderTop: `1px solid ${colors.border}`,
          color: colors.lightText,
          backgroundColor: colors.card,
        }}
      >
        © 2026 Excellence Academic & Admission Coaching
      </footer>
    </div>
  );
}
