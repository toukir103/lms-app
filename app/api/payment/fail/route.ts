import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const tranId = formData.get("tran_id") as string;

  await prisma.payment.update({
    where: { id: tranId },
    data: { status: "FAILED" },
  });

  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/payment/failed`
  );
}