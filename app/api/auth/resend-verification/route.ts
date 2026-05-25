import { prisma } from "@/lib/prisma";
import { Resend } from "resend";
import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email দাও" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });

    // ✅ User না থাকলেও same response (security)
    if (!user) {
      return NextResponse.json({ ok: true });
    }

    // ✅ Already verified হলে
    if (user.emailVerified) {
      return NextResponse.json(
        { error: "Email আগেই verify হয়ে গেছে" },
        { status: 400 }
      );
    }

    // ✅ পুরনো token delete করো
    await prisma.verificationToken.deleteMany({
      where: { identifier: email },
    });

    // ✅ নতুন token বানাও
    const token = randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 ঘন্টা

    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires,
      },
    });

    // ✅ Verification link
    const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify-email?token=${token}&email=${encodeURIComponent(email)}`;

    // ✅ Email পাঠাও
    await resend.emails.send({
      from: "EAAC <noreply@yourdomain.com>", // তোমার domain দাও
      to: email,
      subject: "✅ তোমার EAAC account verify করো",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; background: #020B18; color: white; padding: 40px; border-radius: 16px;">
          <h1 style="color: #00AAFF; text-align: center; letter-spacing: 4px;">EAAC</h1>
          <p style="color: #93C5FD; text-align: center; font-size: 14px;">Excellence Academic & Admission Coaching</p>
          
          <hr style="border-color: #0066FF33; margin: 24px 0;" />
          
          <h2 style="color: white; text-align: center;">Email Verify করো</h2>
          <p style="color: #93C5FD; text-align: center;">
            নিচের button এ click করো তোমার account activate করতে।
          </p>
          
          <div style="text-align: center; margin: 32px 0;">
            <a href="${verifyUrl}"
              style="background: linear-gradient(135deg, #0066FF, #00AAFF); color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px;">
              ✅ Verify করো
            </a>
          </div>
          
          <p style="color: #475569; font-size: 12px; text-align: center;">
            এই link টি 24 ঘন্টা পর expire হয়ে যাবে।<br/>
            যদি তুমি register না করে থাকো, এই email ignore করো।
          </p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Resend verification error:", error);
    return NextResponse.json(
      { error: "Server error হয়েছে" },
      { status: 500 }
    );
  }
}