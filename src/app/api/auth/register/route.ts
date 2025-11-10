// src/app/api/auth/register/route.ts
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/shared/db/prisma";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/features/auth/register/model/schema";
import { signAuthToken } from "@/shared/auth/jwt";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

export function isPrismaUniqueError(
  err: unknown
): err is PrismaClientKnownRequestError & { code: "P2002" } {
  return err instanceof PrismaClientKnownRequestError && err.code === "P2002";
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json();
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400, headers: { "cache-control": "no-store" } }
    );
  }

  const { email, password } = parsed.data as RegisterFormValues;

  const hash = await bcrypt.hash(password, 12);

  try {
    const user = await prisma.user.create({
      data: { email, password: hash },
      select: { id: true, email: true, createdAt: true },
    });
    await prisma.category.createMany({
  data: [
    { userId: user.id, name: "groceries" },
    { userId: user.id, name: "rent" },
    { userId: user.id, name: "entertainment" },
    { userId: user.id, name: "transport" },
    { userId: user.id, name: "other" },
  ],
  skipDuplicates: true,
});
    // згенерували токен
    const token = await signAuthToken({ sub: user.id, email: user.email });

    const res = NextResponse.json(
      { id: user.id, email: user.email, createdAt: user.createdAt },
      { status: 201, headers: { "cache-control": "no-store" } }
    );

    // кладемо в httpOnly cookie
    res.cookies.set("auth", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 днів
    });

    return res;
  } catch (e: unknown) {
    if (isPrismaUniqueError(e)) {
      const target =
        typeof e.meta === "object" && e.meta && "target" in e.meta
          ? (e.meta as Record<string, unknown>).target
          : undefined;

      return NextResponse.json(
        { error: "Email is already registered", target },
        { status: 409, headers: { "cache-control": "no-store" } }
      );
    }
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500, headers: { "cache-control": "no-store" } }
    );
  }
}
