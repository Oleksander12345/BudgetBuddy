// src/app/(protected)/layout.tsx
import Sidebar from "@/shared/ui/Sidebar";
import { cookies } from "next/headers";
import { verifyAuthToken } from "@/shared/auth/jwt";
import { redirect } from "next/navigation";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const cookiesSession = await cookies()
  const token = cookiesSession.get("auth")?.value;
  if (!token) redirect("/auth/login");

  try {
    await verifyAuthToken(token);
  } catch {
    redirect("/auth/login");
  }

  return (<div className="flex">
      <Sidebar />
      <main className="min-h-svh flex-1 bg-[#0c0f13] text-white/90">{children}</main>
    </div>);
}