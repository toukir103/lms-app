import { auth } from "@/auth";
import VideoPlayer from "@/components/VideoPlayer";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ courseId: string; videoId: string }>;
}) {
  const session = await auth();
  const { courseId, videoId } = await params;

  const video = await prisma.video.findUnique({
    where: { id: videoId },
    include: {
      module: {
        include: {
          course: true,
          videos: { orderBy: { order: "asc" } },
        },
      },
    },
  });

  if (!video) notFound(); // ✅ শুধু একবার

  // 🔒 Locked video block করো
  if (video.isLocked) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link
            href={`/dashboard/courses/${courseId}`}
            className="text-blue-400 hover:text-blue-200 transition"
          >
            ← Back to Course
          </Link>
        </div>

        <div
          className="rounded-xl p-16 text-center border"
          style={{
            backgroundColor: "#020F22",
            borderColor: "#FF444433",
            boxShadow: "0 0 40px #FF000011",
          }}
        >
          <p className="text-6xl mb-6">🔒</p>
          <h2 className="text-2xl font-black mb-3" style={{ color: "#FF4444" }}>
            এই Video টা Locked!
          </h2>
          <p className="text-blue-400 mb-8">
            এই video টা এখনো unlock হয়নি। <br />
            Admin unlock করলে দেখতে পাবে।
          </p>
          <Link
            href={`/dashboard/courses/${courseId}`}
            className="px-8 py-3 rounded-lg font-semibold transition"
            style={{
              background: "linear-gradient(135deg, #0066FF, #00AAFF)",
              boxShadow: "0 0 20px #0066FF55",
            }}
          >
            ← Course এ ফিরে যাও
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = video.module.videos.findIndex((v) => v.id === videoId);
  const prevVideo = video.module.videos[currentIndex - 1] || null;
  const nextVideo = video.module.videos[currentIndex + 1] || null;

  const progress = await prisma.videoProgress.findUnique({
    where: {
      userId_videoId: {
        userId: session?.user?.id as string,
        videoId: videoId,
      },
    },
  });

  const isCompleted = progress?.isCompleted || false;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link
          href={`/dashboard/courses/${courseId}`}
          className="text-blue-400 hover:text-blue-200 transition"
        >
          ← Back to Course
        </Link>
        <span className="text-blue-600">|</span>
        <p className="text-blue-300 text-sm">{video.module.title}</p>
      </div>

      <h1
        className="text-2xl font-black mb-6 tracking-wide"
        style={{ color: "#00AAFF", textShadow: "0 0 20px #0066FF" }}
      >
        {video.order}. {video.title}
      </h1>

      <div
        className="rounded-xl overflow-hidden border mb-6"
        style={{
          borderColor: "#0066FF44",
          boxShadow: "0 0 40px #0066FF22",
        }}
      >
        <VideoPlayer
          videoId={videoId}
          youtubeId={video.youtubeId}
          courseId={courseId}
          isCompleted={isCompleted}
        />
      </div>

      <div className="flex justify-between gap-4">
        {prevVideo ? (
          <Link
            href={`/dashboard/courses/${courseId}/watch/${prevVideo.id}`}
            className="flex items-center gap-2 px-5 py-3 rounded-lg border border-blue-500 text-blue-300 hover:bg-blue-900 transition font-semibold"
          >
            ← {prevVideo.title}
          </Link>
        ) : (
          <div />
        )}

        {nextVideo ? (
          <Link
            href={`/dashboard/courses/${courseId}/watch/${nextVideo.id}`}
            className="flex items-center gap-2 px-5 py-3 rounded-lg font-semibold transition"
            style={{
              background: "linear-gradient(135deg, #0066FF, #00AAFF)",
              boxShadow: "0 0 20px #0066FF55",
            }}
          >
            {nextVideo.title} →
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}