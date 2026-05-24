import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ courseId: string; moduleId: string }> };

// GET — Module এর সব Videos
export async function GET(req: Request, { params }: Params) {
  try {
    const { moduleId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const foundModule = await prisma.module.findUnique({ // ✅ module → foundModule
      where: { id: moduleId },
      include: {
        videos: { orderBy: { order: "asc" } },
      },
    });

    if (!foundModule) {
      return NextResponse.json({ error: "Module not found" }, { status: 404 });
    }

    return NextResponse.json({
      moduleTitle: foundModule.title,
      videos: foundModule.videos,
    });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

// POST — New Video
export async function POST(req: Request, { params }: Params) {
  try {
    const { moduleId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, youtubeId, duration, order } = await req.json();

    if (!title || !youtubeId) {
      return NextResponse.json(
        { error: "Title এবং YouTube ID দেওয়া আবশ্যক" },
        { status: 400 }
      );
    }

    const video = await prisma.video.create({
      data: {
        title,
        youtubeId,
        duration: duration || null,
        order,
        moduleId,
      },
    });

    return NextResponse.json(video, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}