import { prisma } from "@/lib/prisma";
import { sendVerificationEmail } from "@/lib/resend";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "সব field পূরণ করো" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Email আগে থেকেই আছে" },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    // ✅ User বানাও (emailVerified ছাড়া)
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // ✅ VerificationToken আলাদা table এ save করো
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 ঘন্টা

    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires,
      },
    });

    // ✅ Verification email পাঠাও
    await sendVerificationEmail(email, name, token);

    return NextResponse.json({
      success: true,
      message: "Registration সফল! Email check করো।",
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Server error হয়েছে" }, { status: 500 });
  }
}
