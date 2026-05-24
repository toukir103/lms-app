import { prisma } from "@/lib/prisma";
import Image from "next/image"; // ✅ Added
import Link from "next/link";

export default async function StudentCoursesPage() {
  const courses = await prisma.course.findMany({
    where: { isPublished: true },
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
      <div className="mb-8">
        <h1
          className="text-3xl font-black tracking-wide"
          style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
        >
          All Courses
        </h1>
        <p className="text-blue-300 mt-1">সব available courses এখানে দেখো</p>
      </div>

      {/* Course List */}
      {courses.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center border"
          style={{ backgroundColor: "#020F22", borderColor: "#0066FF44" }}
        >
          <p className="text-4xl mb-4">📚</p>
          <p className="text-blue-300 text-lg">
            এখনো কোনো course available নেই
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/dashboard/courses/${course.id}`}
              className="rounded-xl border flex flex-col overflow-hidden hover:scale-105 transition-transform"
              style={{
                backgroundColor: "#020F22",
                borderColor: "#0066FF44",
                boxShadow: "0 0 30px #0066FF11",
              }}
            >
              {/* Thumbnail */}
              {course.thumbnail ? (
                <div className="relative w-full h-40">
                  {" "}
                  {/* ✅ relative wrapper added */}
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  className="w-full h-40 flex items-center justify-center text-5xl"
                  style={{
                    background: "linear-gradient(135deg, #020F22, #0066FF22)",
                  }}
                >
                  📚
                </div>
              )}

              {/* Info */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h2 className="text-lg font-bold text-white">{course.title}</h2>
                <p className="text-blue-400 text-sm line-clamp-2 flex-1">
                  {course.description || "কোনো description নেই"}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-blue-300 text-sm">
                    📦 {course._count.modules} Modules
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                    }}
                  >
                    Start →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
