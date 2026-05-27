import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, phone, method, transactionId, courseId } = body;

  // এখানে আপনার database-এ save করুন
  // যেমন: Prisma, Supabase, MongoDB ইত্যাদি
  console.log("New enrollment:", {
    name,
    email,
    phone,
    method,
    transactionId,
    courseId,
  });

  // উদাহরণ: Prisma দিয়ে save
  // await prisma.enrollment.create({
  //   data: { name, email, phone, paymentMethod: method, transactionId, courseId, status: "pending" }
  // });

  return NextResponse.json({ success: true });
}
