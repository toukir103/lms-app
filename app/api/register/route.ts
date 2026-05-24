import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "সব field পূরণ করো" },
        { status: 400 }
      );
    }

    // Already exists check
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "এই email দিয়ে আগেই account আছে" },
        { status: 400 }
      );
    }

    // Password hash
    const hashedPassword = await bcrypt.hash(password, 12);

    // User create
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "STUDENT",
      },
    });

    return NextResponse.json(
      { message: "Account তৈরি হয়েছে!", userId: user.id },
      { status: 201 }
    );

  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}