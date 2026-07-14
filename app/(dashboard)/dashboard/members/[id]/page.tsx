"use client";

import { ArrowLeft, Edit, Power } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { apiClient, demoMessage, isDemoMode } from "@/lib/api-client";
import type { Member } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function MemberDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);
  const [member, setMember] = useState<Member | null>(null);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    apiClient.getMember(id).then((response) => {
      setMember(response.data);
      setDemo(isDemoMode());
    });
  }, [id]);

  async function deactivate() {
    await apiClient.deactivateMember(id);
    router.push("/dashboard/members");
  }

  return (
    <section className="grid gap-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Link className={cn(buttonVariants({ variant: "secondary" }))} href="/dashboard/members">
            <ArrowLeft size={18} />
            Kembali
          </Link>
          <div className="mt-5">
            <Badge variant="gold">Member detail</Badge>
            <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Detail anggota</h1>
          </div>
        </div>
        {member ? (
          <Link className={cn(buttonVariants())} href={`/dashboard/members/${member.id}/edit`}>
            <Edit size={18} />
            Edit data
          </Link>
        ) : null}
      </div>
      {demo ? <div className="rounded-md border border-[#e7b04b]/45 bg-[#e7b04b]/10 p-3 text-sm text-[#ffe1a0]">{demoMessage()}</div> : null}
      {!member ? (
        <div className="rounded-md border border-white/10 p-8 text-center text-[#9a9caa]">Memuat detail...</div>
      ) : (
        <Card className="overflow-hidden">
          <div className="filmstrip" />
          <div className="grid gap-0 lg:grid-cols-[14rem_1fr]">
            <div className="border-b border-dashed border-white/15 bg-[#e7b04b]/10 p-5 lg:border-b-0 lg:border-r">
              <p className="font-serif text-5xl font-black text-[#e7b04b]">#{member.id}</p>
              <Badge className="mt-4" variant={member.status === "active" ? "default" : "danger"}>{member.status}</Badge>
            </div>
            <div className="grid gap-4 p-5">
              {[
                ["Nama", member.name],
                ["Email", member.email],
                ["No HP/WA", member.phone_number || "-"],
                ["Role", member.role],
                ["Tanggal gabung", new Intl.DateTimeFormat("id-ID", { dateStyle: "full" }).format(new Date(member.joined_at))]
              ].map(([label, value]) => (
                <div className="grid gap-1 border-b border-white/10 pb-4 last:border-0 last:pb-0" key={label}>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a9caa]">{label}</span>
                  <strong className="break-words text-lg text-[#f2f1ec]">{value}</strong>
                </div>
              ))}
              {member.status === "active" ? (
                <Button className="w-full md:w-max" variant="danger" type="button" onClick={deactivate}>
                  <Power size={18} />
                  Nonaktifkan anggota
                </Button>
              ) : null}
            </div>
          </div>
        </Card>
      )}
    </section>
  );
}
