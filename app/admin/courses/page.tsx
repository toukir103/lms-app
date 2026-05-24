import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    include: {
      _count: {
        select: { modules: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="text-3xl font-black tracking-wide"
            style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
          >
            Courses
          </h1>
          <p className="text-blue-300 mt-1">সব course এখানে দেখো</p>
        </div>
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
      </div>

      {/* Course List */}
      {courses.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center border"
          style={{ backgroundColor: "#020F22", borderColor: "#0066FF44" }}
        >
          <p className="text-4xl mb-4">📚</p>
          <p className="text-blue-300 text-lg">এখনো কোনো course নেই</p>
          <Link
            href="/admin/courses/new"
            className="inline-block mt-4 px-6 py-2 rounded-lg font-semibold"
            style={{ background: "linear-gradient(135deg, #0066FF, #00AAFF)" }}
          >
            প্রথম Course বানাও
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="rounded-xl p-6 border flex flex-col gap-4"
              style={{
                backgroundColor: "#020F22",
                borderColor: "#0066FF44",
                boxShadow: "0 0 30px #0066FF11",
              }}
            >
              {/* Course Title */}
              <div>
                <h2 className="text-lg font-bold text-white mb-1">
                  {course.title}
                </h2>
                <p className="text-blue-400 text-sm line-clamp-2">
                  {course.description || "কোনো description নেই"}
                </p>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm">
                <span className="text-blue-300">
                  📦 {course._count.modules} Modules
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    course.isPublished
                      ? "bg-green-900 text-green-300"
                      : "bg-yellow-900 text-yellow-300"
                  }`}
                >
                  {course.isPublished ? "✅ Published" : "⏳ Draft"}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-auto">
                <Link
                  href={`/admin/courses/${course.id}`}
                  className="flex-1 text-center px-4 py-2 rounded-lg text-sm font-semibold border border-blue-500 text-blue-300 hover:bg-blue-900 transition"
                >
                  ✏️ Edit
                </Link>
                <Link
                  href={`/admin/courses/${course.id}/modules`}
                  className="flex-1 text-center px-4 py-2 rounded-lg text-sm font-semibold transition"
                  style={{
                    background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                  }}
                >
                  📦 Modules
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}