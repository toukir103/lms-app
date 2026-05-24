import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = {
  params: Promise<{ courseId: string; moduleId: string; videoId: string }>;
};

// PATCH — Video Lock/Unlock
export async function PATCH(req: Request, { params }: Params) {
  try {
    const { videoId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { isLocked } = await req.json();

    const video = await prisma.video.update({
      where: { id: videoId },
      data: { isLocked },
    });

    return NextResponse.json(video);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

// DELETE — Video Delete
export async function DELETE(req: Request, { params }: Params) {
  try {
    const { videoId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.video.delete({
      where: { id: videoId },
    });

    return NextResponse.json({ message: "Video deleted" });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
