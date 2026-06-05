"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

export async function updateStatus(formData: FormData) {
  const id = formData.get("id") as string;
  const status = formData.get("status") as string;

  if (status === "APPROVED") {
    const request = await prisma.enrollmentRequest.findUnique({
      where: { id },
    });

    if (!request) return;

    const course = await prisma.course.findFirst({
      where: { title: request.courseName },
    });

    if (!course) {
      await prisma.enrollmentRequest.update({
        where: { id },
        data: {
          status: "APPROVED",
          adminNote: "Course পাওয়া যায়নি, manually assign করুন।",
        },
      });
      revalidatePath("/admin/enrollments");
      return;
    }

    let user = await prisma.user.findUnique({
      where: { email: request.email },
    });

    if (!user) {
      const tempPassword = Math.random().toString(36).slice(-8).toUpperCase();
      const hashedPassword = await bcrypt.hash(tempPassword, 10);

      user = await prisma.user.create({
        data: {
          name: request.name,
          email: request.email,
          phone: request.phone,
          password: hashedPassword,
          role: "STUDENT",
        },
      });

      console.log(`✅ নতুন student: ${request.email} | Password: ${tempPassword}`);
    }

    await prisma.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: user.id,
          courseId: course.id,
        },
      },
      update: {},
      create: {
        userId: user.id,
        courseId: course.id,
      },
    });

    await prisma.enrollmentRequest.update({
      where: { id },
      data: { status: "APPROVED", userId: user.id },
    });

    revalidatePath("/admin/enrollments");
    return;
  }

  await prisma.enrollmentRequest.update({
    where: { id },
    data: { status: status as "PENDING" | "APPROVED" | "REJECTED" },
  });

  revalidatePath("/admin/enrollments");
}