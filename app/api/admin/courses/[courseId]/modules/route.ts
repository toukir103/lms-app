import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ courseId: string }> };

export async function POST(req: Request, { params }: Params) {
  try {
    const { courseId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, order } = await req.json();

    if (!title) {
      return NextResponse.json(
        { error: "Title দেওয়া আবশ্যক" },
        { status: 400 },
      );
    }

    const newModule = await prisma.module.create({
      // ✅ module → newModule
      data: {
        title,
        order,
        courseId,
      },
      include: {
        videos: true,
      },
    });

    return NextResponse.json(newModule, { status: 201 }); // ✅ module → newModule
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
