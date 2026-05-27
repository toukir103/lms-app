import { auth } from "@/auth";
import { sendTempPasswordEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

// Random temp password generator
function generateTempPassword(length = 8): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

export async function POST(req: NextRequest) {
  try {
    // শুধু ADMIN এক্সেস করতে পারবে
    const session = await auth();
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, email, phone, courseId } = await req.json();

    // Validation
    if (!name || !email || !courseId) {
      return NextResponse.json(
        { error: "নাম, ইমেইল এবং কোর্স আবশ্যক" },
        { status: 400 },
      );
    }

    // Course আছে কিনা চেক
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, title: true },
    });
    if (!course) {
      return NextResponse.json(
        { error: "কোর্স পাওয়া যায়নি" },
        { status: 404 },
      );
    }

    // User আগে থেকে আছে কিনা চেক
    let user = await prisma.user.findUnique({ where: { email } });
    let tempPassword: string | null = null;
    let isNewUser = false;

    if (!user) {
      // নতুন user তৈরি করো temp password দিয়ে
      tempPassword = generateTempPassword();
      const hashedPassword = await bcrypt.hash(tempPassword, 12);

      user = await prisma.user.create({
        data: {
          name,
          email,
          phone: phone || null,
          password: hashedPassword,
          role: "STUDENT",
          emailVerified: true, // Admin-created user, তাই verified
        },
      });
      isNewUser = true;
    } else {
      // User আগে থেকে আছে — শুধু phone update করো যদি দেওয়া থাকে
      if (phone && !user.phone) {
        await prisma.user.update({
          where: { id: user.id },
          data: { phone },
        });
      }
    }

    // Enrollment আগে থেকে আছে কিনা চেক
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: user.id, courseId } },
    });

    if (existingEnrollment) {
      return NextResponse.json(
        { error: "এই student ইতিমধ্যে এই কোর্সে enrolled আছে" },
        { status: 409 },
      );
    }

    // Enrollment তৈরি করো
    await prisma.enrollment.create({
      data: { userId: user.id, courseId },
    });

    // নতুন user হলে email পাঠাও
    if (isNewUser && tempPassword) {
      try {
        await sendTempPasswordEmail(email, name, tempPassword, course.title);
      } catch (emailError) {
        console.error("Email পাঠাতে সমস্যা:", emailError);
        // Email fail হলেও enrollment সফল — শুধু log করো
      }
    }

    return NextResponse.json({
      success: true,
      isNewUser,
      message: isNewUser
        ? `${name} কে নতুন অ্যাকাউন্ট তৈরি করে ${course.title} কোর্সে enroll করা হয়েছে। Email পাঠানো হয়েছে।`
        : `${name} কে ${course.title} কোর্সে enroll করা হয়েছে।`,
    });
  } catch (error) {
    console.error("Enrollment error:", error);
    return NextResponse.json(
      { error: "সার্ভারে সমস্যা হয়েছে" },
      { status: 500 },
    );
  }
}
