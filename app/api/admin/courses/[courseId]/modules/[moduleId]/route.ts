import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ courseId: string; moduleId: string }> };

export async function DELETE(req: Request, { params }: Params) {
  try {
    const { moduleId } = await params;
    const session = await auth();

    if (!session || (session.user as { role?: string })?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.module.delete({
      where: { id: moduleId },
    });

    return NextResponse.json({ message: "Module deleted" });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
