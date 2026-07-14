"use client";

import { Film, LogOut, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/button";
import { clearToken } from "@/lib/auth";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Ringkasan", icon: Film },
  { href: "/dashboard/members", label: "Anggota", icon: Users }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  function logout() {
    clearToken();
    router.push("/login");
  }

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[17rem] border-r border-white/10 bg-[#14151a]/92 p-4 backdrop-blur-xl lg:flex lg:flex-col">
        <Link href="/dashboard" className="flex items-center gap-3 px-2 py-2">
          <BrandLogo subtitle="Admin Dashboard" />
        </Link>

        <div className="my-5 filmstrip opacity-70" />

        <nav className="grid gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-md border px-3 text-sm font-medium transition",
                  active
                    ? "border-[#c9973a]/28 bg-[#c9973a]/10 text-[#ece9df]"
                    : "border-transparent text-[#9b9b92] hover:border-white/10 hover:bg-white/[0.04] hover:text-[#ece9df]"
                )}
                href={item.href}
                key={item.href}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-3" />

        <Button className="w-full justify-start" variant="ghost" onClick={logout}>
          <LogOut size={18} />
          Keluar
        </Button>
      </aside>

      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-24 pt-4 sm:px-6 lg:ml-[17rem] lg:w-[calc(100%-17rem)] lg:px-8 lg:py-7">
        {children}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-1 border-t border-white/10 bg-[#14151a]/95 p-2 backdrop-blur lg:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-md text-xs font-medium",
                active ? "bg-[#c9973a] text-[#17140c]" : "text-[#9b9b92]"
              )}
              href={item.href}
              key={item.href}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
        <button className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-md text-xs font-medium text-[#9b9b92]" onClick={logout}>
          <LogOut size={18} />
          Keluar
        </button>
      </nav>
    </div>
  );
}
