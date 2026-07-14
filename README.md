# Indobox Community Dashboard

Frontend untuk komunitas film Indobox. Aplikasi ini berisi landing page publik dan dashboard admin untuk CRUD data anggota komunitas.

## Tech Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- shadcn-style local components di `components/ui`
- REST API client dengan fallback demo in-memory

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka:

```text
http://127.0.0.1:3000
```

Build production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Environment

Copy `.env.example` ke `.env.local` jika perlu override backend:

```text
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

Default backend mengikuti PRD:

```text
http://localhost:8080
```

## Routes

- `/` - landing page publik
- `/login` - login admin
- `/dashboard` - overview statistik anggota
- `/dashboard/members` - daftar anggota
- `/dashboard/members/new` - tambah anggota
- `/dashboard/members/[id]` - detail anggota
- `/dashboard/members/[id]/edit` - edit anggota

## API Flow

Semua request backend harus lewat:

```text
lib/api-client.ts
```

Endpoint yang dipakai:

```text
POST   /v1/admin/auth/login
GET    /v1/admin/members
POST   /v1/admin/members
GET    /v1/admin/members/{id}
PATCH  /v1/admin/members/{id}
DELETE /v1/admin/members/{id}
```

API client punya timeout pendek. Jika `indobox-cms` belum aktif, request otomatis masuk mode demo.

## Demo Mode

Seed data demo ada di:

```text
lib/seed-demo.ts
```

Mode demo:

- tidak memakai `localStorage`
- data hanya disimpan di memory browser
- CRUD tetap berfungsi sementara
- data hilang setelah refresh penuh
- banner demo ditampilkan di dashboard

## UI Notes

UI sudah dipindah ke Tailwind + komponen gaya shadcn lokal:

```text
components/ui/button.tsx
components/ui/card.tsx
components/ui/input.tsx
components/ui/badge.tsx
lib/utils.ts
```

Identitas visual:

- dark cinema dashboard
- aksen gold dan teal
- heading serif untuk rasa poster film
- member card berbentuk ticket stub
- desktop memakai sidebar
- mobile memakai bottom navigation

## File Penting

```text
app/globals.css
app/(public)/page.tsx
app/(public)/login/page.tsx
app/(dashboard)/dashboard/layout.tsx
app/(dashboard)/dashboard/page.tsx
app/(dashboard)/dashboard/members/page.tsx
components/layout/DashboardShell.tsx
components/members/MemberTicket.tsx
components/members/MemberForm.tsx
components/brand/BrandLogo.tsx
lib/api-client.ts
lib/auth.ts
lib/types.ts
```

## Brand Assets

Logo dan favicon berada di:

```text
public/indobox-logo.png
public/favicon.ico
public/favicon.png
public/apple-touch-icon.png
```

## Catatan Lanjutan

Prioritas berikutnya:

1. Ganti auth in-memory menjadi cookie httpOnly via route handler/server action.
2. Samakan payload API dengan backend final jika response token atau pagination berbeda.
3. Tambahkan pagination server-side untuk members.
4. Tambahkan toast untuk create/update/deactivate success/error.
5. Tambahkan test ringan untuk API client demo fallback.

Jangan tambahkan database, ORM, atau migration di frontend ini. Backend `indobox-cms` tetap source of truth.
