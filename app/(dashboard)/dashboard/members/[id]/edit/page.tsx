"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MemberForm } from "@/components/members/MemberForm";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { apiClient, demoMessage, isDemoMode } from "@/lib/api-client";
import type { Member, MemberInput } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function EditMemberPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(false);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    apiClient.getMember(id).then((response) => {
      setMember(response.data);
      setDemo(isDemoMode());
    });
  }, [id]);

  async function submit(input: MemberInput) {
    setLoading(true);
    await apiClient.updateMember(id, input);
    router.push(`/dashboard/members/${id}`);
  }

  return (
    <section className="grid gap-5">
      <div>
        <Link className={cn(buttonVariants({ variant: "secondary" }))} href={`/dashboard/members/${id}`}>
          <ArrowLeft size={18} />
          Kembali
        </Link>
        <div className="mt-5">
          <Badge variant="gold">Edit ticket</Badge>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Edit anggota</h1>
        </div>
      </div>
      {demo ? <div className="rounded-md border border-[#e7b04b]/45 bg-[#e7b04b]/10 p-3 text-sm text-[#ffe1a0]">{demoMessage()}</div> : null}
      {member ? <MemberForm member={member} loading={loading} onSubmit={submit} /> : <div className="rounded-md border border-white/10 p-8 text-center text-[#9a9caa]">Memuat form...</div>}
    </section>
  );
}
