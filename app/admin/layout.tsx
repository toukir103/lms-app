import { auth } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
    redirect("/dashboard");
  }
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#020B18" }}>
      {/* Sidebar */}
      <aside
        className="w-64 min-h-screen flex flex-col py-8 px-4 border-r"
        style={{ borderColor: "#0066FF22", backgroundColor: "#020F22" }}
      >
        {/* Logo */}
        <div className="mb-10 flex flex-col items-center">
          <span
            className="text-3xl font-black tracking-widest"
            style={{
              color: "#00AAFF",
              textShadow: "0 0 20px #0066FF, 0 0 40px #0066FF",
            }}
          >
            EAAC
          </span>
          <span className="text-xs text-blue-400 mt-1 tracking-wider">
            Admin Panel
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-2">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-600 hover:text-white transition font-medium"
          >
            🏠 Dashboard
          </Link>
          <Link
            href="/admin/courses"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-600 hover:text-white transition font-medium"
          >
            📚 Courses
          </Link>
          <Link
            href="/admin/users"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-600 hover:text-white transition font-medium"
          >
            👥 Students
          </Link>
          <Link
            href="/admin/enroll"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-600 hover:text-white transition font-medium"
          >
            📝 Student Enroll
          </Link>
        </nav>

        {/* Bottom - Logout */}
        <div className="mt-auto">
          <Link
            href="/api/auth/signout?callbackUrl=/login"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-900 hover:text-white transition font-medium w-full"
          >
            🚪 Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 text-white">{children}</main>
    </div>
  );
}
