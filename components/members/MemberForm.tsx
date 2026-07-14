"use client";

import { Save } from "lucide-react";
import { FormEvent, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import type { Member, MemberInput, MemberRole, MemberStatus } from "@/lib/types";

const initialInput: MemberInput = {
  name: "",
  email: "",
  phone_number: "",
  role: "member",
  status: "active"
};

export function MemberForm({
  member,
  loading,
  onSubmit
}: {
  member?: Member;
  loading?: boolean;
  onSubmit: (input: MemberInput) => Promise<void>;
}) {
  const [input, setInput] = useState<MemberInput>(
    member
      ? {
          name: member.name,
          email: member.email,
          phone_number: member.phone_number,
          role: member.role,
          status: member.status
        }
      : initialInput
  );
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!input.name.trim() || !input.email.trim()) {
      setError("Nama dan email wajib diisi.");
      return;
    }
    await onSubmit(input);
  }

  return (
    <Card>
      <form className="grid gap-5 p-5" onSubmit={submit}>
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e7b04b]">Member record</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold">{member ? "Update data anggota" : "Buat anggota baru"}</h2>
          </div>
          <Badge variant={input.status === "active" ? "default" : "danger"}>{input.status}</Badge>
        </div>

        {error ? <div className="rounded-md border border-[#e7b04b]/45 bg-[#e7b04b]/10 p-3 text-sm text-[#ffe1a0]">{error}</div> : null}

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-[#9a9caa]">
            Nama
            <Input value={input.name} onChange={(event) => setInput({ ...input, name: event.target.value })} required />
          </label>
          <label className="grid gap-2 text-sm font-bold text-[#9a9caa]">
            Email
            <Input type="email" value={input.email} onChange={(event) => setInput({ ...input, email: event.target.value })} required />
          </label>
          <label className="grid gap-2 text-sm font-bold text-[#9a9caa]">
            No HP/WA
            <Input value={input.phone_number} onChange={(event) => setInput({ ...input, phone_number: event.target.value })} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-2 text-sm font-bold text-[#9a9caa]">
              Role
              <Select value={input.role} onChange={(event) => setInput({ ...input, role: event.target.value as MemberRole })}>
                <option value="member">Member</option>
                <option value="admin">Admin</option>
              </Select>
            </label>
            <label className="grid gap-2 text-sm font-bold text-[#9a9caa]">
              Status
              <Select value={input.status} onChange={(event) => setInput({ ...input, status: event.target.value as MemberStatus })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Select>
            </label>
          </div>
        </div>

        <Button className="w-full md:w-max" disabled={loading} type="submit">
          <Save size={18} />
          {loading ? "Menyimpan..." : "Simpan perubahan"}
        </Button>
      </form>
    </Card>
  );
}
