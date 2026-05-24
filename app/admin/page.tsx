import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminPage() {
  const session = await auth();

  const [totalCourses, totalStudents, totalVideos] = await Promise.all([
    prisma.course.count(),
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.video.count(),
  ]);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1
          className="text-3xl font-black tracking-wide"
          style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
        >
          Admin Dashboard
        </h1>
        <p className="text-blue-300 mt-1">
          Welcome back, {session?.user?.name} 👋
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard title="Total Courses" value={totalCourses} icon="📚" />
        <StatCard title="Total Students" value={totalStudents} icon="👥" />
        <StatCard title="Total Videos" value={totalVideos} icon="🎬" />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-blue-200 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/admin/courses/new"
            className="px-6 py-3 rounded-lg font-semibold transition"
            style={{
              background: "linear-gradient(135deg, #0066FF, #00AAFF)",
              boxShadow: "0 0 20px #0066FF55",
            }}
          >
            + New Course
          </Link>
          <Link
            href="/admin/courses"
            className="px-6 py-3 rounded-lg font-semibold border border-blue-500 text-blue-300 hover:bg-blue-900 transition"
          >
            View All Courses
          </Link>
          <Link
            href="/admin/users"
            className="px-6 py-3 rounded-lg font-semibold border border-blue-500 text-blue-300 hover:bg-blue-900 transition"
          >
            View Students
          </Link>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: string;
}) {
  return (
    <div
      className="rounded-xl p-6 border"
      style={{
        backgroundColor: "#020F22",
        borderColor: "#0066FF44",
        boxShadow: "0 0 30px #0066FF11",
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{icon}</span>
        <span
          className="text-4xl font-black"
          style={{ color: "#00AAFF", textShadow: "0 0 15px #0066FF" }}
        >
          {value}
        </span>
      </div>
      <p className="text-blue-300 font-medium">{title}</p>
    </div>
  );
}
