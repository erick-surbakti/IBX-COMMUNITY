"use client";

import { CalendarDays, Edit, Eye, Mail, Phone, Power } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Member } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MemberTicket({
  member,
  onDeactivate
}: {
  member: Member;
  onDeactivate?: (id: number) => void;
}) {
  return (
    <article className="relative overflow-hidden rounded-md border border-white/10 bg-[#1b1d24]/76 transition hover:border-[#c9973a]/30 hover:bg-[#1f2129]">
      <div className="absolute inset-y-0 left-0 w-1 bg-[#c9973a]" />
      <div className="absolute left-[5.75rem] top-[-10px] hidden size-5 rounded-full bg-[#14151a] md:block" />
      <div className="absolute bottom-[-10px] left-[5.75rem] hidden size-5 rounded-full bg-[#14151a] md:block" />

      <div className="grid md:grid-cols-[6.5rem_1fr]">
        <div className="flex items-center justify-between border-b border-dashed border-white/12 px-4 py-3 md:block md:border-b-0 md:border-r md:py-5">
          <div>
            <p className="text-lg font-semibold text-[#e0b75b]">#{member.id}</p>
            <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#77776f]">Seat</p>
          </div>
          <Badge variant={member.status === "active" ? "default" : "danger"}>{member.status}</Badge>
        </div>

        <div className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-lg font-semibold tracking-[-0.01em] text-[#ece9df]">{member.name}</h2>
              <Badge variant="muted">{member.role}</Badge>
            </div>
            <div className="mt-3 grid gap-2 text-sm text-[#9b9b92] lg:grid-cols-3">
              <span className="flex min-w-0 items-center gap-2">
                <Mail size={15} className="shrink-0 text-[#c9973a]" />
                <span className="truncate">{member.email}</span>
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <Phone size={15} className="shrink-0 text-[#6eb7aa]" />
                <span className="truncate">{member.phone_number || "No HP belum diisi"}</span>
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays size={15} className="shrink-0 text-[#77776f]" />
                {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(member.joined_at))}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 gap-2">
            <Link className={cn(buttonVariants({ variant: "icon", size: "icon" }))} href={`/dashboard/members/${member.id}`} title="Lihat detail" aria-label="Lihat detail">
              <Eye size={16} />
            </Link>
            <Link className={cn(buttonVariants({ variant: "icon", size: "icon" }))} href={`/dashboard/members/${member.id}/edit`} title="Edit" aria-label="Edit">
              <Edit size={16} />
            </Link>
            {member.status === "active" && onDeactivate ? (
              <Button variant="icon" size="icon" type="button" onClick={() => onDeactivate(member.id)} title="Nonaktifkan" aria-label="Nonaktifkan">
                <Power size={16} className="text-[#d96c6c]" />
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
