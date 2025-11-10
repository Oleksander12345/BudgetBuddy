// src/app/api/auth/login/route.ts
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/shared/db/prisma";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/login/model/schema";
import { signAuthToken } from "@/shared/auth/jwt"; // ← нове

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json();
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400, headers: { "cache-control": "no-store" } }
    );
  }

  const { email, password } = parsed.data as LoginFormValues;

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, email: true, password: true, createdAt: true },
  });

  if (!user) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401, headers: { "cache-control": "no-store" } }
    );
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401, headers: { "cache-control": "no-store" } }
    );
  }

  // згенерували токен
  const token = await signAuthToken({ sub: user.id, email: user.email });

  const res = NextResponse.json(
    { id: user.id, email: user.email, createdAt: user.createdAt },
    { status: 200, headers: { "cache-control": "no-store" } }
  );

  // записали токен в httpOnly cookie
  res.cookies.set("auth", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}
