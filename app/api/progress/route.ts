import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { videoId } = await req.json();

    if (!videoId) {
      return NextResponse.json(
        { error: "Video ID দেওয়া আবশ্যক" },
        { status: 400 },
      );
    }

    // Video আছে কিনা check করো
    const video = await prisma.video.findUnique({
      where: { id: videoId },
    });

    if (!video) {
      return NextResponse.json({ error: "Video not found" }, { status: 404 });
    }

    // Progress upsert — আগে থাকলে update, না থাকলে create
    const progress = await prisma.videoProgress.upsert({
      where: {
        userId_videoId: {
          userId: session.user?.id as string,
          videoId,
        },
      },
      update: {
        isCompleted: true,
        watchedAt: new Date(),
      },
      create: {
        userId: session.user?.id as string,
        videoId,
        isCompleted: true,
      },
    });

    return NextResponse.json(progress, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
