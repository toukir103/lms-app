import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await req.json();

  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });

  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  // শুধু free course এই route দিয়ে enroll হবে
  if (course.price && course.price > 0) {
    return NextResponse.json(
      { error: "This is a paid course" },
      { status: 400 }
    );
  }

  // Already enrolled চেক
  const existing = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: session.user.id!,
        courseId,
      },
    },
  });

  if (existing) {
    return NextResponse.json({ error: "Already enrolled" }, { status: 400 });
  }

  await prisma.enrollment.create({
    data: {
      userId: session.user.id!,
      courseId,
    },
  });

  return NextResponse.json({ success: true });
}