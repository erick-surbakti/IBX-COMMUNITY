"use client";

import { Activity, Clock3, ShieldCheck, Ticket, UserCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { apiClient, demoMessage, isDemoMode } from "@/lib/api-client";
import { cn } from "@/lib/utils";

type Stats = {
  total: number;
  active: number;
  inactive: number;
  admins: number;
};

const statItems = [
  { key: "total", label: "Total anggota", icon: Ticket },
  { key: "active", label: "Aktif", icon: UserCheck },
  { key: "inactive", label: "Nonaktif", icon: Activity },
  { key: "admins", label: "Admin", icon: ShieldCheck }
] as const;

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    apiClient.stats().then((response) => {
      setStats(response.data);
      setDemo(isDemoMode());
    });
  }, []);

  return (
    <section className="grid gap-5">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9973a]">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#ece9df] sm:text-4xl">Ringkasan anggota</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#9b9b92]">
            Pantau komposisi anggota Indobox dan lanjutkan ke pengelolaan data komunitas.
          </p>
        </div>
        <Link className={cn(buttonVariants())} href="/dashboard/members">
          Kelola anggota
        </Link>
      </div>

      {demo ? <div className="rounded-md border border-[#c9973a]/35 bg-[#c9973a]/10 p-3 text-sm text-[#e8c777]">{demoMessage()}</div> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statItems.map((item) => {
          const Icon = item.icon;
          return (
            <Card className="p-5" key={item.key}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#9b9b92]">{item.label}</span>
                <Icon size={18} className="text-[#c9973a]" />
              </div>
              <strong className="mt-4 block text-4xl font-semibold tracking-[-0.03em] text-[#ece9df]">{stats?.[item.key] ?? "..."}</strong>
            </Card>
          );
        })}
      </div>

      <Card className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#ece9df]">
              <Clock3 size={17} className="text-[#c9973a]" />
              Ruang kerja admin
            </div>
            <p className="mt-2 text-sm leading-6 text-[#9b9b92]">
              Gunakan daftar anggota untuk menyiapkan komunikasi screening, relawan, dan akses komunitas.
            </p>
          </div>
          <div className="filmstrip w-full opacity-70 md:w-60" />
        </div>
      </Card>
    </section>
  );
}
