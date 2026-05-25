import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const tranId = formData.get("tran_id") as string;
  const valId = formData.get("val_id") as string;
  const status = formData.get("status") as string;

  if (status !== "VALID" && status !== "VALIDATED") {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/payment/failed`
    );
  }

  // Payment update করো
  const payment = await prisma.payment.update({
    where: { id: tranId },
    data: {
      status: "SUCCESS",
      transactionId: valId,
    },
  });

  // Enrollment তৈরি করো
  await prisma.enrollment.upsert({
    where: {
      userId_courseId: {
        userId: payment.userId,
        courseId: payment.courseId,
      },
    },
    create: {
      userId: payment.userId,
      courseId: payment.courseId,
    },
    update: {},
  });

  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?courseId=${payment.courseId}`
  );
}