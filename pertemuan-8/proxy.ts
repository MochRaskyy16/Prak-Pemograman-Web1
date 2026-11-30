import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Case-sensitive, harus sama dengan cookie yang di-set di actions/auth.ts
const SESSION_COOKIE = "praktikum_session";

export function proxy(request: NextRequest) {
    const sessionCookie = request.cookies.get(SESSION_COOKIE);
    const { pathname } = request.nextUrl;

    // Belum login lalu membuka dashboard (termasuk /dashboard/profile) -> ke login
    if (pathname.startsWith("/dashboard") && !sessionCookie) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Sudah login lalu membuka login/register -> ke dashboard
    if ((pathname.startsWith("/login") || pathname.startsWith("/register")) && sessionCookie) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard", "/dashboard/:path*", "/login", "/register"],
};
