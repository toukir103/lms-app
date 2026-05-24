import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ProgressPage() {
  const session = await auth();

  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          videos: { orderBy: { order: "asc" } },
        },
      },
    },
  });

  const completedVideos = await prisma.videoProgress.findMany({
    where: {
      userId: session?.user?.id as string,
      isCompleted: true,
    },
    select: { videoId: true },
  });

  const completedVideoIds = new Set(completedVideos.map((p) => p.videoId));

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1
          className="text-3xl font-black tracking-wide"
          style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
        >
          My Progress 📊
        </h1>
        <p className="text-blue-300 mt-1">
          তোমার সব course এর progress এখানে দেখো
        </p>
      </div>

      {/* Course Progress List */}
      {courses.length === 0 ? (
        <div
          className="rounded-xl p-12 text-center border"
          style={{ backgroundColor: "#020F22", borderColor: "#0066FF44" }}
        >
          <p className="text-4xl mb-4">📊</p>
          <p className="text-blue-300 text-lg">
            এখনো কোনো course available নেই
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {courses.map((course) => {
            const totalVideos = course.modules.reduce(
              (acc, module) => acc + module.videos.length,
              0,
            );

            const completedCount = course.modules.reduce(
              (acc, module) =>
                acc +
                module.videos.filter((v) => completedVideoIds.has(v.id)).length,
              0,
            );

            const progressPercent =
              totalVideos > 0
                ? Math.round((completedCount / totalVideos) * 100)
                : 0;

            return (
              <div
                key={course.id}
                className="rounded-xl border overflow-hidden"
                style={{
                  backgroundColor: "#020F22",
                  borderColor: "#0066FF44",
                  boxShadow: "0 0 30px #0066FF11",
                }}
              >
                {/* Course Header */}
                <div className="px-6 py-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-bold text-lg">
                      {course.title}
                    </h2>
                    <span
                      className="text-2xl font-black"
                      style={{ color: "#00AAFF" }}
                    >
                      {progressPercent}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div
                    className="w-full rounded-full h-3 mb-2"
                    style={{ backgroundColor: "#010A18" }}
                  >
                    <div
                      className="h-3 rounded-full transition-all"
                      style={{
                        width: `${progressPercent}%`,
                        background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                        boxShadow: "0 0 10px #0066FF",
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-blue-400 text-sm">
                      {completedCount} / {totalVideos} videos completed
                    </p>
                    <Link
                      href={`/dashboard/courses/${course.id}`}
                      className="text-sm font-semibold px-4 py-1 rounded-full transition"
                      style={{
                        background: "linear-gradient(135deg, #0066FF, #00AAFF)",
                      }}
                    >
                      Continue →
                    </Link>
                  </div>
                </div>

                {/* Module Progress */}
                <div className="border-t" style={{ borderColor: "#0066FF22" }}>
                  {course.modules.map((module) => {
                    const moduleTotal = module.videos.length;
                    const moduleCompleted = module.videos.filter((v) =>
                      completedVideoIds.has(v.id),
                    ).length;
                    const modulePercent =
                      moduleTotal > 0
                        ? Math.round((moduleCompleted / moduleTotal) * 100)
                        : 0;

                    return (
                      <div
                        key={module.id}
                        className="px-6 py-3 flex items-center justify-between border-b last:border-b-0"
                        style={{ borderColor: "#0066FF11" }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg">
                            {modulePercent === 100 ? "✅" : "📦"}
                          </span>
                          <p className="text-blue-200 text-sm font-medium">
                            {module.order}. {module.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div
                            className="w-24 rounded-full h-2"
                            style={{ backgroundColor: "#010A18" }}
                          >
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${modulePercent}%`,
                                background:
                                  "linear-gradient(135deg, #0066FF, #00AAFF)",
                              }}
                            />
                          </div>
                          <span className="text-blue-400 text-xs w-10 text-right">
                            {moduleCompleted}/{moduleTotal}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
