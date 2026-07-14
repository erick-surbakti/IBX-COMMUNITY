"use client";

import { LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { apiClient, demoMessage, isDemoMode } from "@/lib/api-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    await apiClient.login(email, password);
    if (isDemoMode()) {
      setMessage(demoMessage());
      setTimeout(() => router.push("/dashboard"), 500);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-8">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-5 flex items-center gap-3">
          <BrandLogo />
        </Link>
        <Card className="overflow-hidden">
          <div className="filmstrip" />
          <form className="grid gap-5 p-5" onSubmit={onSubmit}>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#e7b04b]">Admin area</p>
              <h1 className="mt-2 font-serif text-3xl font-semibold">Masuk dashboard</h1>
              <p className="mt-2 text-sm leading-6 text-[#9a9caa]">Login ke backend jika tersedia, atau lanjut otomatis ke mode demo.</p>
            </div>
            {message ? <div className="rounded-md border border-[#e7b04b]/45 bg-[#e7b04b]/10 p-3 text-sm text-[#ffe1a0]">{message}</div> : null}
            <label className="grid gap-2 text-sm font-bold text-[#9a9caa]">
              Email
              <Input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com" required />
            </label>
            <label className="grid gap-2 text-sm font-bold text-[#9a9caa]">
              Password
              <Input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="admin-password" required />
            </label>
            <Button disabled={loading} type="submit">
              <LogIn size={18} />
              {loading ? "Memeriksa..." : "Login"}
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}
