import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ courseId: string }> };

// GET — Single Course
export async function GET(req: Request, { params }: Params) {
  try {
    const { courseId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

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

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json(course);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

// PATCH — Update Course
export async function PATCH(req: Request, { params }: Params) {
  try {
    const { courseId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, description, thumbnail, isPublished } = await req.json();

    if (!title) {
      return NextResponse.json(
        { error: "Title দেওয়া আবশ্যক" },
        { status: 400 },
      );
    }

    const course = await prisma.course.update({
      where: { id: courseId },
      data: {
        title,
        description: description || null,
        thumbnail: thumbnail || null,
        isPublished,
      },
    });

    return NextResponse.json(course);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

// DELETE — Delete Course
export async function DELETE(req: Request, { params }: Params) {
  try {
    const { courseId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.course.delete({
      where: { id: courseId },
    });

    return NextResponse.json({ message: "Course deleted" });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
