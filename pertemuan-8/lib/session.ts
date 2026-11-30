import { cookies } from "next/headers";

// Nama cookie session yang dipakai bersama oleh server actions, proxy, dan halaman.
export const SESSION_COOKIE = "praktikum_session";

export type SessionPayload = {
    id: number;
    name: string;
    nim?: string | null;
    email: string;
    role: string;
    loginAt: string;
};

export async function getSession(): Promise<SessionPayload | null> {
    const cookieStore = await cookies();
    const rawSession = cookieStore.get(SESSION_COOKIE)?.value;

    if (!rawSession) {
        return null;
    }

    try {
        return JSON.parse(rawSession) as SessionPayload;
    } catch {
        return null;
    }
}
