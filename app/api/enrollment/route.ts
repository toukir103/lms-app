import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, method, transactionId, courseName } = body;

    // debug — কোন field আসছে দেখতে
    console.log("Received:", { name, email, phone, method, transactionId, courseName });

    if (!name || !email || !phone || !transactionId || !courseName) {
      console.log("Missing:", { name, email, phone, transactionId, courseName });
      return NextResponse.json({ error: "সব ঘর পূরণ করুন।" }, { status: 400 });
    }

    const existing = await prisma.enrollmentRequest.findUnique({
      where: { transactionId },
    });
    if (existing) {
      return NextResponse.json(
        { error: "এই Transaction ID আগেই ব্যবহার হয়েছে।" },
        { status: 409 }
      );
    }

    await prisma.enrollmentRequest.create({
      data: {
        name,
        email,
        phone,
        courseName,
        paymentMethod: method,
        transactionId,
        status: "PENDING",
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Enrollment error:", err);
    return NextResponse.json({ error: "সার্ভার এরর।" }, { status: 500 });
  }
}