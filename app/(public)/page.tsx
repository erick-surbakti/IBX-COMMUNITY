import { Clapperboard, LogIn, MessageCircle, Ticket, Users } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <header className="flex items-center justify-between gap-4 border-b border-white/10 py-4">
        <Link href="/" className="flex items-center gap-3">
          <BrandLogo subtitle="Film community" />
        </Link>
        <Link className={cn(buttonVariants())} href="/login">
          <LogIn size={18} />
          Login admin
        </Link>
      </header>

      <section className="relative mt-5 overflow-hidden rounded-md border border-white/10 bg-[#1b1d24]">
        <div className="filmstrip opacity-80" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-34" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14151a] via-[#14151a]/86 to-[#14151a]/35" />
        <div className="relative grid min-h-[68vh] content-end gap-5 p-5 sm:p-8 lg:p-12">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#c9973a]">Komunitas film Indonesia</p>
          <div className="max-w-3xl">
            <h1 className="hero-wordmark text-6xl text-[#ece9df] sm:text-7xl lg:text-8xl">Indobox</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#c9c5b8] sm:text-lg">
              Ruang komunitas untuk mengelola anggota, menjaga kontak tetap rapi, dan menyiapkan kegiatan layar bersama.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className={cn(buttonVariants({ size: "lg" }))} href="/login">
              <LogIn size={18} />
              Masuk dashboard
            </Link>
            <a className={cn(buttonVariants({ variant: "secondary", size: "lg" }))} href="https://wa.me/6281200000000" target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-4 py-4 md:grid-cols-3">
        <Card className="p-5">
          <Ticket className="text-[#c9973a]" size={20} />
          <h2 className="mt-4 text-lg font-semibold">Data anggota</h2>
          <p className="mt-2 text-sm leading-6 text-[#9b9b92]">Kontak, role, dan status tersusun untuk kebutuhan admin komunitas.</p>
        </Card>
        <Card className="p-5">
          <Users className="text-[#6eb7aa]" size={20} />
          <h2 className="mt-4 text-lg font-semibold">Operasional komunitas</h2>
          <p className="mt-2 text-sm leading-6 text-[#9b9b92]">Flow sederhana untuk mencari, menambah, mengedit, dan menonaktifkan anggota.</p>
        </Card>
        <Card className="p-5">
          <Clapperboard className="text-[#c9973a]" size={20} />
          <h2 className="mt-4 text-lg font-semibold">Nuansa bioskop</h2>
          <p className="mt-2 text-sm leading-6 text-[#9b9b92]">Visual gelap, aksen marquee, dan detail ticket yang tetap bersih untuk dashboard.</p>
        </Card>
      </section>
    </main>
  );
}
