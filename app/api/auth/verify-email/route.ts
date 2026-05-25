import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    if (!token || !email) {
      return NextResponse.redirect(
        new URL("/login?error=invalid_link", req.url)
      );
    }

    // ✅ Token খোঁজো
    const verificationToken = await prisma.verificationToken.findFirst({
      where: {
        identifier: email,
        token,
      },
    });

    // ✅ Token না পেলে
    if (!verificationToken) {
      return NextResponse.redirect(
        new URL("/login?error=invalid_token", req.url)
      );
    }

    // ✅ Token expire হয়ে গেলে
    if (verificationToken.expires < new Date()) {
      await prisma.verificationToken.delete({
        where: {
          identifier_token: {
            identifier: email,
            token,
          },
        },
      });
      return NextResponse.redirect(
        new URL("/login?error=token_expired", req.url)
      );
    }

    // ✅ User এর emailVerified update করো
    await prisma.user.update({
      where: { email },
      data: { emailVerified: new Date() },
    });

    // ✅ Token delete করো (একবারই use হবে)
    await prisma.verificationToken.delete({
      where: {
        identifier_token: {
          identifier: email,
          token,
        },
      },
    });

    // ✅ Success — login page এ redirect
    return NextResponse.redirect(
      new URL("/login?verified=true", req.url)
    );
  } catch (error) {
    console.error("Verify email error:", error);
    return NextResponse.redirect(
      new URL("/login?error=server_error", req.url)
    );
  }
}