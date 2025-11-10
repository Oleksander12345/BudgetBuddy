// src/app/api/profile/change-password/route.ts
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "@/shared/db/prisma";
import { verifyAuthToken } from "@/shared/auth/jwt";
import { changePasswordSchema } from "@/features/profile/model/schema";

export async function POST(req: NextRequest): Promise<NextResponse> {
  // 1. розпарсимо тіло
  const json = await req.json();
  const parsed = changePasswordSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const { currentPassword, newPassword } = parsed.data;

  // 2. дістати юзера з куки
  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await verifyAuthToken(token);
  const userId = payload.sub as string;

  // 3. знайти юзера в БД
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // 4. перевірити поточний пароль
  const ok = await bcrypt.compare(currentPassword, user.password);
  if (!ok) {
    return NextResponse.json(
      { error: "Current password is incorrect" },
      { status: 400 }
    );
  }

  // 5. захешити новий і зберегти
  const newHash = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({
    where: { id: userId },
    data: { password: newHash },
  });

  return NextResponse.json(
    { success: true },
    { status: 200, headers: { "cache-control": "no-store" } }
  );
}
