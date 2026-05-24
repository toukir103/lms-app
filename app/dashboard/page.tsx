import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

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

  const totalCompleted = completedVideos.length;

  const totalUnlocked = courses.reduce(
    (acc, course) =>
      acc +
      course.modules.reduce(
        (acc2, module) =>
          acc2 + module.videos.filter((v) => !v.isLocked).length,
        0,
      ),
    0,
  );

  const overallPercent =
    totalUnlocked > 0 ? Math.round((totalCompleted / totalUnlocked) * 100) : 0;

  return (
    <div style={{ background: colors.background }} className="min-h-screen p-6">
      {/* HEADER */}
      <div className="mb-8">
        <h1
          className="text-3xl font-black"
          style={{
            color: colors.primary,
            textShadow: "0 0 10px rgba(0,71,255,0.2)",
          }}
        >
          My Progress 📊
        </h1>

        <p style={{ color: colors.lightText }} className="mt-1">
          তোমার সব course এর progress এখানে দেখো
        </p>
      </div>

      {/* OVERALL CARD */}
      <div
        className="rounded-2xl p-6 border mb-8"
        style={{
          backgroundColor: colors.card,
          borderColor: colors.border,
          boxShadow: "0 10px 30px rgba(0,71,255,0.08)",
        }}
      >
        <div className="flex justify-between mb-3">
          <p className="font-semibold" style={{ color: colors.dark }}>
            Overall Progress
          </p>
          <p
            className="text-2xl font-black"
            style={{
              color: colors.primary,
              textShadow: "0 0 10px rgba(0,71,255,0.2)",
            }}
          >
            {overallPercent}%
          </p>
        </div>

        <div
          className="w-full h-3 rounded-full"
          style={{ backgroundColor: colors.border }}
        >
          <div
            className="h-3 rounded-full"
            style={{
              width: `${overallPercent}%`,
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
            }}
          />
        </div>

        <p className="mt-2 text-sm" style={{ color: colors.lightText }}>
          {totalCompleted} / {totalUnlocked} unlocked videos completed
        </p>
      </div>

      {/* COURSE LIST */}
      <div className="flex flex-col gap-6">
        {courses.map((course) => {
          const unlockedVideos = course.modules.reduce(
            (acc, module) =>
              acc + module.videos.filter((v) => !v.isLocked).length,
            0,
          );

          const completedCount = course.modules.reduce(
            (acc, module) =>
              acc +
              module.videos.filter(
                (v) => !v.isLocked && completedVideoIds.has(v.id),
              ).length,
            0,
          );

          const progressPercent =
            unlockedVideos > 0
              ? Math.round((completedCount / unlockedVideos) * 100)
              : 0;

          return (
            <div
              key={course.id}
              className="rounded-2xl border overflow-hidden"
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
                boxShadow: "0 8px 25px rgba(0,71,255,0.08)",
              }}
            >
              {/* COURSE HEADER */}
              <div className="p-6">
                <div className="flex justify-between mb-4">
                  <h2 style={{ color: colors.dark }} className="font-bold">
                    {course.title}
                  </h2>

                  <span
                    className="text-xl font-black"
                    style={{ color: colors.primary }}
                  >
                    {progressPercent}%
                  </span>
                </div>

                <div
                  className="h-2 rounded-full mb-3"
                  style={{ backgroundColor: colors.border }}
                >
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${progressPercent}%`,
                      background: `linear-gradient(135deg, ${colors.secondary}, ${colors.accent})`,
                    }}
                  />
                </div>

                <div className="flex justify-between items-center">
                  <p style={{ color: colors.lightText }} className="text-sm">
                    {completedCount} / {unlockedVideos} videos completed
                  </p>

                  <Link
                    href={`/dashboard/courses/${course.id}`}
                    className="text-white px-4 py-1 rounded-full text-sm font-semibold"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                    }}
                  >
                    Continue →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
