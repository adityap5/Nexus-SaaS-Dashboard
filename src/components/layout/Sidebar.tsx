"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  Settings,
  Users,
  LogOut,
  Command
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Users", href: "/users", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 md:block px-4 py-6">
      <div className="flex h-full w-full flex-col rounded-3xl glass-panel p-4 overflow-hidden">

        {/* Logo Section */}
        <div className="flex items-center gap-3 px-2 mb-8 mt-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg">
            <Command className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">
            Nexus Dashboard
          </span>
        </div>

        {/* Navigation Section */}
        <div className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-all duration-300 liquid-glow relative overflow-hidden",
                  isActive
                    ? "glass-active text-indigo-700"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:translate-x-1 hover:bg-white/40"
                )}
              >
                <item.icon className={cn(
                  "h-5 w-5 transition-colors",
                  isActive ? "text-indigo-600" : "text-slate-400 dark:text-slate-500 group-hover:text-indigo-500"
                )} />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* User / Logout */}
        <div className="mt-auto">
          <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium text-slate-500 dark:text-slate-400 transition-all hover:bg-red-50 hover:text-red-600">
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
