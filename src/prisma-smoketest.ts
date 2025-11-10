import { PrismaClient } from "@/generated/prisma";
const prisma = new PrismaClient();

async function main() {
  // Для Postgres підійде SELECT 1; для MySQL — також; для SQLite — SELECT 1;
  await prisma.$queryRaw`SELECT 1`;
  console.log("✅ DB connection OK (Prisma query engine запустився).");
}

main()
  .catch((e) => {
    console.error("❌ DB connection FAIL:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
