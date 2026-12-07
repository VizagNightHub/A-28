"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Store, ShieldCheck, User, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E7EC] bg-white/95 backdrop-blur-sm dark:border-[#242736] dark:bg-[#161821]/95">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight text-[#101828] dark:text-white">
            A-<span className="text-[#5B21B6] dark:text-[#8B5CF6]">28</span>
          </span>
          <span className="hidden items-center gap-1 rounded-full border border-[#E4E7EC] bg-[#F6F7FB] px-2.5 py-1 text-xs font-medium text-[#475467] dark:border-[#2A2E40] dark:bg-[#0D0E12] dark:text-zinc-400 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[#5B21B6] dark:text-[#8B5CF6]" />
            1 km Radar
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Mode Switcher */}
          <nav className="flex items-center gap-1 rounded-xl border border-[#E4E7EC] bg-[#F6F7FB] p-1 dark:border-[#2A2E40] dark:bg-[#0D0E12]">
            <Link
              href="/"
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                pathname === "/"
                  ? "bg-[#5B21B6] text-white dark:bg-[#7C3AED]"
                  : "text-[#475467] hover:text-[#101828] dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              <span>Client</span>
            </Link>

            <Link
              href="/partner"
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                pathname.startsWith("/partner")
                  ? "bg-[#5B21B6] text-white dark:bg-[#7C3AED]"
                  : "text-[#475467] hover:text-[#101828] dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Store className="h-3.5 w-3.5" />
              <span>Salon</span>
            </Link>

            <Link
              href="/admin"
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                pathname.startsWith("/admin")
                  ? "bg-[#5B21B6] text-white dark:bg-[#7C3AED]"
                  : "text-[#475467] hover:text-[#101828] dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>
          </nav>

          {/* Crisp Light / Dark Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#F6F7FB] text-[#475467] transition-colors hover:border-[#5B21B6] hover:text-[#101828] dark:border-[#2A2E40] dark:bg-[#0D0E12] dark:text-zinc-300 dark:hover:border-[#8B5CF6] dark:hover:text-white"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-amber-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
