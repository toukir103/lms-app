import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnrollButton from "./EnrollButton"; // ✅ আলাদা ফাইল থেকে import

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const session = await auth();

  const enrollment = session?.user?.id
    ? await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId: session.user.id,
            courseId,
          },
        },
      })
    : null;

  const isEnrolled = !!enrollment;
  const isFree = !course.price || course.price === 0;

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          videos: { orderBy: { order: "asc" } },
        },
      },
    },
  });

  if (!course || !course.isPublished) notFound();

  const completedVideos = session?.user?.id
    ? await prisma.videoProgress.findMany({
        where: {
          userId: session.user.id, // ✅ type cast সরানো
          isCompleted: true,
        },
        select: { videoId: true },
      })
    : [];

  const completedVideoIds = new Set(completedVideos.map((p) => p.videoId));

  const totalVideos = course.modules.reduce(
    (acc, module) => acc + module.videos.length,
    0,
  );

  const completedCount = course.modules.reduce(
    (acc, module) =>
      acc + module.videos.filter((v) => completedVideoIds.has(v.id)).length,
    0,
  );

  const progressPercent =
    totalVideos > 0 ? Math.round((completedCount / totalVideos) * 100) : 0;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard/courses"
          className="text-blue-400 hover:text-blue-200 transition"
        >
          ← Back
        </Link>
        <div>
          <h1
            className="text-3xl font-black tracking-wide"
            style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
          >
            {course.title}
          </h1>
          {course.description && (
            <p className="text-blue-300 mt-1">{course.description}</p>
          )}
        </div>
      </div>

      {/* Enroll Button অথবা Enrolled Badge */}
      <div className="mb-8">
        {isEnrolled ? (
          <div
            className="inline-flex items-center gap-2 rounded-2xl px-8 py-4 font-black"
            style={{
              background: "linear-gradient(135deg, #00AA44, #00DD66)",
              boxShadow: "0 8px 25px rgba(0,170,68,0.35)",
              color: "white",
            }}
          >
            ✅ তুমি এই course-এ Enrolled আছো
          </div>
        ) : (
          <EnrollButton courseId={course.id} isFree={isFree} />
        )}
      </div>
      <div className="mb-8">
        <EnrollButton courseId={course.id} />
      </div>

      {/* Progress Bar */}
      <div
        className="rounded-xl p-6 border mb-8"
        style={{
          backgroundColor: "#020F22",
          borderColor: "#0066FF44",
          boxShadow: "0 0 30px #0066FF11",
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <p className="text-blue-200 font-semibold">Overall Progress</p>
          <p className="text-2xl font-black" style={{ color: "#00AAFF" }}>
            {progressPercent}%
          </p>
        </div>
        <div
          className="w-full rounded-full h-3"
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
        <p className="text-blue-400 text-sm mt-2">
          {completedCount} / {totalVideos} videos completed
        </p>
      </div>

      {/* Module List */}
      <div className="flex flex-col gap-6">
        {course.modules.map((module) => {
          const moduleCompleted = module.videos.filter((v) =>
            completedVideoIds.has(v.id),
          ).length;

          return (
            <div
              key={module.id}
              className="rounded-xl border overflow-hidden"
              style={{
                backgroundColor: "#020F22",
                borderColor: "#0066FF44",
                boxShadow: "0 0 20px #0066FF11",
              }}
            >
              {/* Module Header */}
              <div
                className="px-6 py-4 flex items-center justify-between"
                style={{ borderBottom: "1px solid #0066FF22" }}
              >
                <div>
                  <h2 className="text-white font-bold text-lg">
                    {module.order}. {module.title}
                  </h2>
                  <p className="text-blue-400 text-sm mt-1">
                    ✅ {moduleCompleted}/{module.videos.length} completed
                  </p>
                </div>
                <span
                  className="text-2xl font-black"
                  style={{ color: "#00AAFF" }}
                >
                  {module.videos.length > 0
                    ? Math.round((moduleCompleted / module.videos.length) * 100)
                    : 0}
                  %
                </span>
              </div>

              {/* Video List */}
              <div className="divide-y" style={{ borderColor: "#0066FF11" }}>
                {module.videos.map((video) => {
                  const isCompleted = completedVideoIds.has(video.id);
                  const isLocked = video.isLocked;

                  return isLocked ? (
                    <div
                      key={video.id}
                      className="flex items-center gap-4 px-6 py-4 cursor-not-allowed"
                      style={{ opacity: 0.5 }}
                    >
                      <span className="text-xl">🔒</span>
                      <div className="flex-1">
                        <p className="text-gray-500 font-medium">
                          {video.order}. {video.title}
                        </p>
                        <p className="text-gray-600 text-xs mt-1">
                          এই video টা এখনো unlock হয়নি
                        </p>
                      </div>
                      <span
                        className="text-xs px-3 py-1 rounded-full font-semibold"
                        style={{
                          backgroundColor: "#FF000022",
                          color: "#FF4444",
                          border: "1px solid #FF444433",
                        }}
                      >
                        Locked
                      </span>
                    </div>
                  ) : (
                    <Link
                      key={video.id}
                      href={`/dashboard/courses/${course.id}/watch/${video.id}`}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-blue-900 hover:bg-opacity-20 transition"
                    >
                      <span className="text-xl">
                        {isCompleted ? "✅" : "▶️"}
                      </span>
                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            isCompleted ? "text-blue-400" : "text-white"
                          }`}
                        >
                          {video.order}. {video.title}
                        </p>
                        {video.duration && (
                          <p className="text-blue-500 text-sm mt-1">
                            ⏱️ {Math.floor(video.duration / 60)} min
                          </p>
                        )}
                      </div>
                      <span className="text-blue-500">→</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
