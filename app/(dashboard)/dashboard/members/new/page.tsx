"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MemberForm } from "@/components/members/MemberForm";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { apiClient, demoMessage, isDemoMode } from "@/lib/api-client";
import type { MemberInput } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function NewMemberPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [demo, setDemo] = useState(false);

  async function submit(input: MemberInput) {
    setLoading(true);
    await apiClient.createMember(input);
    setDemo(isDemoMode());
    router.push("/dashboard/members");
  }

  return (
    <section className="grid gap-5">
      <div>
        <Link className={cn(buttonVariants({ variant: "secondary" }))} href="/dashboard/members">
          <ArrowLeft size={18} />
          Kembali
        </Link>
        <div className="mt-5">
          <Badge variant="gold">New ticket</Badge>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Tambah anggota</h1>
        </div>
      </div>
      {demo ? <div className="rounded-md border border-[#e7b04b]/45 bg-[#e7b04b]/10 p-3 text-sm text-[#ffe1a0]">{demoMessage()}</div> : null}
      <MemberForm loading={loading} onSubmit={submit} />
    </section>
  );
}
