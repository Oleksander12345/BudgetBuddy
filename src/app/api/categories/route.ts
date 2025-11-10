// src/app/api/categories/route.ts
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/shared/db/prisma";
import { verifyAuthToken } from "@/shared/auth/jwt";
import { z } from "zod";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

// локальна перевірка на унікальний конфлікт
function isPrismaUniqueError(
  err: unknown
): err is PrismaClientKnownRequestError & { code: "P2002" } {
  return err instanceof PrismaClientKnownRequestError && err.code === "P2002";
}

// фронт у тебе шле name + type, але в схемі prisma Category поля type нема,
// тому type ми приймемо, але ігноруємо
const categorySchema = z.object({
  name: z.string().min(2, "Category name is too short"),
  type: z.enum(["INCOME", "EXPENSE"]).optional(),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  // 1. auth
  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await verifyAuthToken(token);
  const userId = payload.sub as string;

  // 2. validate body
  const json = await req.json();
  const parsed = categorySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { name } = parsed.data;

  try {
    const cat = await prisma.category.create({
      data: {
        userId,
        name,
      },
    });

    return NextResponse.json(cat, {
      status: 201,
      headers: { "cache-control": "no-store" },
    });
  } catch (e) {
    // у моделі в тебе є @@unique([userId, name])
    if (isPrismaUniqueError(e)) {
      return NextResponse.json(
        { error: "Category with this name already exists" },
        { status: 409 }
      );
    }

    console.error(e);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// Якщо захочеш ще й список категорій
export async function GET(): Promise<NextResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await verifyAuthToken(token);
  const userId = payload.sub as string;

  const cats = await prisma.category.findMany({
    where: { userId },
    orderBy: { name: "asc" },
  });

  return NextResponse.json(cats, {
    status: 200,
    headers: { "cache-control": "no-store" },
  });
}
