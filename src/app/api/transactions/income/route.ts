// src/app/api/transactions/income/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/shared/db/prisma";
import { incomeSchema } from "@/features/dashboard/model/schema";
import { cookies } from "next/headers";
import { verifyAuthToken } from "@/shared/auth/jwt";
import { Prisma } from "@/generated/prisma";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  // 1. auth
  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await verifyAuthToken(token);
  const userId = payload.sub as string;

  // 2. query-параметри
  const { searchParams } = new URL(req.url);
  const limitParam = searchParams.get("limit");
  const q = searchParams.get("q");
  const category = searchParams.get("category");
  // const range = searchParams.get("range"); // поки не юзаємо

  const take = limitParam ? Math.min(Number(limitParam), 200) : undefined;

  // 3. будуємо where з коректним типом
  const where: Prisma.TransactionWhereInput = {
    userId,
    type: "INCOME",
  };

  if (q && q.trim() !== "") {
    where.note = {
      contains: q.trim(),
      mode: "insensitive",
    };
  }

  if (category && category.trim() !== "") {
    where.category = {
      name: category,
    };
  }

  const transactions = await prisma.transaction.findMany({
    where,
    orderBy: { date: "desc" },
    ...(take ? { take } : {}),
    include: { category: true },
  });

  return NextResponse.json(transactions, {
    status: 200,
    headers: { "cache-control": "no-store" },
  });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const json = await req.json();

  // 1. валідація запиту від фронта
  const parsed = incomeSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  const { description, category, amount } = parsed.data;

  // 2. дістаємо юзера з cookie
  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await verifyAuthToken(token);
  const userId = payload.sub as string;

  try {
    // 3. шукаємо категорію цього юзера
    let categoryRow = await prisma.category.findFirst({
      where: {
        userId,
        name: category,
      },
    });

    // 4. якщо юзер прислав нову назву — створюємо категорію "на льоту"
    if (!categoryRow) {
      categoryRow = await prisma.category.create({
        data: {
          userId,
          name: category,
        },
      });
    }

    // 5. створюємо транзакцію
    const transaction = await prisma.transaction.create({
      data: {
        userId,
        categoryId: categoryRow.id,
        type: "INCOME",
        amount: amount,
        date: new Date(),
        note: description,
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json(transaction, {
      status: 201,
      headers: { "cache-control": "no-store" },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500, headers: { "cache-control": "no-store" } },
    );
  }
}
