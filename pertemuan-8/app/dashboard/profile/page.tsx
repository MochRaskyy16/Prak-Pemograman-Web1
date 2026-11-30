import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default function ProfilePage() {
    return (
        <main className="min-h-screen bg-slate-50 p-6">
            <Suspense fallback={<p className="max-w-2xl mx-auto text-slate-500">Memuat profil...</p>}>
                <ProfileContent />
            </Suspense>
        </main>
    );
}

async function ProfileContent() {
    const userData = await getSession();

    if (!userData) {
        redirect("/login");
    }

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-2">
                PROFIL PENGGUNA (HALAMAN TERPROTEKSI)
            </span>
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Profil Saya</h1>

            <div className="divide-y divide-slate-200 text-sm text-slate-700">
                <div className="flex justify-between py-3">
                    <span className="font-semibold text-slate-800">Nama Lengkap</span>
                    <span>{userData.name}</span>
                </div>
                <div className="flex justify-between py-3">
                    <span className="font-semibold text-slate-800">NIM</span>
                    <span>{userData.nim || "-"}</span>
                </div>
                <div className="flex justify-between py-3">
                    <span className="font-semibold text-slate-800">Email</span>
                    <span>{userData.email}</span>
                </div>
                <div className="flex justify-between py-3">
                    <span className="font-semibold text-slate-800">Hak Akses</span>
                    <span>{userData.role}</span>
                </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/dashboard" className="bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                    &larr; Kembali ke Dashboard
                </Link>
            </div>
        </div>
    );
}
