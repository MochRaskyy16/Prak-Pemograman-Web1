# Modul 8 - Portal Praktikum Web Next.js

Praktikum Pemrograman Web Modul 8: pengenalan Next.js 16 (App Router), koneksi database MySQL Laragon dengan Prisma, autentikasi (register/login/logout), HTTP-Only session cookie, serta proteksi halaman dengan `proxy.ts`.

## Fitur

- Registrasi akun dengan NIM (opsional), password di-hash menggunakan `bcryptjs`
- Login dengan session cookie `praktikum_session` (`httpOnly`, `sameSite: lax`)
- Proteksi rute `/dashboard` dan `/dashboard/profile` melalui `proxy.ts`
- Halaman profil terproteksi yang membaca data dari cookie session
- Halaman beranda menampilkan nama aplikasi dari variabel `APP_NAME`

## Prasyarat

- Node.js 20+
- Laragon dengan MySQL berjalan di port `3306`
- Database `db_praktikum_p8` sudah dibuat (HeidiSQL/Laragon)

## Cara Menjalankan

1. Salin `.env.example` menjadi `.env`, lalu sesuaikan nilainya:

   ```env
   DATABASE_URL="mysql://root:@127.0.0.1:3306/db_praktikum_p8"
   APP_NAME="Portal Praktikum Web Next.js"
   SESSION_SECRET="ganti-dengan-kunci-rahasia-anda"
   ```

2. Sinkronkan schema Prisma ke MySQL:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000).

## Alur Pengujian

1. Buka `/dashboard` sebelum login, `proxy.ts` harus mengalihkan ke `/login`.
2. Buka `/register`, daftarkan akun baru (isi NIM), lalu cek tabel `User` di HeidiSQL.
3. Login, lihat data sesi di `/dashboard`, lalu buka `/dashboard/profile`.
4. Klik **Keluar (Logout)** dan pastikan cookie sesi terhapus.

## Struktur Penting

| Path | Keterangan |
| --- | --- |
| `actions/auth.ts` | Server Actions register, login, logout |
| `lib/prisma.ts` | Koneksi tunggal Prisma Client |
| `lib/session.ts` | Tipe dan pembacaan cookie session |
| `proxy.ts` | Proteksi rute Next.js 16 (pengganti middleware) |
| `app/register/page.tsx` | Form registrasi |
| `app/login/page.tsx` | Form login |
| `app/dashboard/page.tsx` | Dashboard terproteksi |
| `app/dashboard/profile/page.tsx` | Profil terproteksi |
| `prisma/schema.prisma` | Model `User` (termasuk kolom `nim`) |
| `.env.example` | Template variabel lingkungan tanpa kredensial |
