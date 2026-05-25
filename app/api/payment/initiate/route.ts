import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import SSLCommerzPayment from "sslcommerz-lts";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId } = await req.json();

    // Course খুঁজে বের করো
    const course = await prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    // আগে থেকে enrolled কিনা চেক করো
    const existing = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id as string,
          courseId,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Already enrolled" },
        { status: 400 }
      );
    }

    // Payment record তৈরি করো
    const payment = await prisma.payment.create({
      data: {
        userId: session.user.id as string,
        courseId,
        amount: course.price ?? 0,
        status: "PENDING",
      },
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

    const sslData = {
      total_amount: course.price ?? 0,
      currency: "BDT",
      tran_id: payment.id,
      success_url: `${appUrl}/api/payment/success`,
      fail_url: `${appUrl}/api/payment/fail`,
      cancel_url: `${appUrl}/api/payment/cancel`,
      shipping_method: "NO",
      product_name: course.title,
      product_category: "Education",
      product_profile: "general",
      cus_name: session.user.name ?? "Student",
      cus_email: session.user.email ?? "",
      cus_add1: "Dhaka",
      cus_city: "Dhaka",
      cus_country: "Bangladesh",
      cus_phone: "01700000000",
    };

    const isLive = process.env.SSLCOMMERZ_IS_LIVE === "true";

    const sslcz = new SSLCommerzPayment(
      process.env.SSLCOMMERZ_STORE_ID!,
      process.env.SSLCOMMERZ_STORE_PASSWORD!,
      isLive
    );

    const response = await sslcz.init(sslData);

    if (response?.GatewayPageURL) {
      // Session ID save করো
      await prisma.payment.update({
        where: { id: payment.id },
        data: { sslSessionId: response.sessionkey },
      });

      return NextResponse.json({ url: response.GatewayPageURL });
    }

    return NextResponse.json(
      { error: "Payment initiation failed" },
      { status: 500 }
    );
  } catch (error) {
    console.error("Payment initiate error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}