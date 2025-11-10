"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BarChart2,
  CircleUserRound,
  BadgeDollarSign,
  User
} from "lucide-react";

/** Утиліта для зручного поєднання класів */
function cn(...a: Array<string | false | null | undefined>) {
  return a.filter(Boolean).join(" ");
}

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  exact?: boolean;
};

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/transactions", label: "Transactions", icon: BarChart2 },
  { href: "/profile", label: "Profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "sticky top-0 h-svh shrink-0 border-r border-white/5 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_60%,#0a0c0f_100%)] w-64"
      )}
      aria-label="Sidebar"
    >
      {/* Header / Логотип */}
      <div className="flex items-center gap-3 px-3 py-3">
        <div className="grid size-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10">
          <BadgeDollarSign className="size-5 text-white/80" />
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-white">BudgetBuddy</div>
          <div className="text-[11px] text-white/40">Personal Finance</div>
        </div>
        {/* Placeholder для майбутніх кнопок */}
        <div className="ml-auto" />
      </div>

      {/* Навігація */}
      <nav className="mt-1 px-2">
        <ul className="flex flex-col gap-4">
          {NAV.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(item.href + "/");

            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex h-10 items-center gap-3 rounded-xl px-2 text-lg outline-none ring-0",
                    isActive
                      ? "bg-white/5 ring-1 ring-white/10 text-white"
                      : "text-white/65 hover:text-white hover:bg-white/5 ring-1 ring-transparent"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      isActive ? "text-white" : "text-white/70 group-hover:text-white"
                    )}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Низ/Акаунт */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/5 p-2">
        <button
          type="button"
          className={cn(
            "flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/4 p-2 text-left",
            "hover:bg-white/8 focus:outline-none focus:ring-2 focus:ring-white/20"
          )}
        >
          <div className="grid size-8 place-items-center rounded-full bg-white/10">
            <CircleUserRound className="size-4 text-white/80" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm text-white">Oleksander</div>
            <div className="truncate text-[11px] text-white/40">Account</div>
          </div>
        </button>
      </div>
    </aside>
  );
}
