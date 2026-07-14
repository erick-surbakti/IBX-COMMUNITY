"use client";

import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { MemberTicket } from "@/components/members/MemberTicket";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { apiClient, demoMessage, isDemoMode } from "@/lib/api-client";
import type { Member, MemberRole, MemberStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | MemberStatus>("all");
  const [role, setRole] = useState<"all" | MemberRole>("all");
  const [loading, setLoading] = useState(true);
  const [demo, setDemo] = useState(false);

  const query = useMemo(() => ({ search, status, role }), [search, status, role]);

  useEffect(() => {
    apiClient.listMembers(query).then((response) => {
      setMembers(response.data);
      setDemo(isDemoMode());
      setLoading(false);
    });
  }, [query]);

  async function deactivate(id: number) {
    await apiClient.deactivateMember(id);
    const response = await apiClient.listMembers(query);
    setMembers(response.data);
    setDemo(isDemoMode());
  }

  return (
    <section className="grid gap-5">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#c9973a]">Members</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#ece9df] sm:text-4xl">Anggota komunitas</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#9b9b92]">Kelola kontak, role, dan status anggota Indobox.</p>
        </div>
        <Link className={cn(buttonVariants())} href="/dashboard/members/new">
          <Plus size={18} />
          Tambah anggota
        </Link>
      </div>

      {demo ? <div className="rounded-md border border-[#c9973a]/35 bg-[#c9973a]/10 p-3 text-sm text-[#e8c777]">{demoMessage()}</div> : null}

      <Card className="p-4">
        <div className="grid gap-3 lg:grid-cols-[1fr_170px_170px]">
          <label className="grid gap-2 text-sm font-medium text-[#9b9b92]">
            Cari
            <div className="relative">
              <Search size={16} className="absolute left-3 top-3 text-[#77776f]" />
              <Input className="pl-9" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Nama atau email" />
            </div>
          </label>
          <label className="grid gap-2 text-sm font-medium text-[#9b9b92]">
            Status
            <Select value={status} onChange={(event) => setStatus(event.target.value as typeof status)}>
              <option value="all">Semua</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-[#9b9b92]">
            Role
            <Select value={role} onChange={(event) => setRole(event.target.value as typeof role)}>
              <option value="all">Semua</option>
              <option value="admin">Admin</option>
              <option value="member">Member</option>
            </Select>
          </label>
        </div>
      </Card>

      {loading ? <div className="rounded-md border border-white/10 p-8 text-center text-[#9b9b92]">Memuat anggota...</div> : null}
      {!loading && members.length === 0 ? <div className="rounded-md border border-white/10 p-8 text-center text-[#9b9b92]">Tidak ada anggota yang cocok.</div> : null}
      <div className="grid gap-2.5">
        {members.map((member) => (
          <MemberTicket member={member} key={member.id} onDeactivate={deactivate} />
        ))}
      </div>
    </section>
  );
}
