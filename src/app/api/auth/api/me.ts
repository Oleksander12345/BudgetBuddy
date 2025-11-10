// src/features/auth/api/me.ts
export async function fetchMe() {
  const res = await fetch("/api/auth/me", {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json() as Promise<{ id: string; email: string }>;
}
