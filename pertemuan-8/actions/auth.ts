"use server"

import { prisma } from "@/lib/prisma"
import { SESSION_COOKIE, type SessionPayload } from "@/lib/session"
import bcrypt from "bcryptjs"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

type AuthState = { error?: string } | undefined

// REGISTER ACTION
export async function registerAction(
    prevState: AuthState,
    formData: FormData
): Promise<AuthState> {
    const name = (formData.get("name") as string)?.trim()
    const nim = ((formData.get("nim") as string) || "").trim()
    const email = (formData.get("email") as string)?.trim()
    const password = formData.get("password") as string

    if (!name || !email || !password) {
        return {
            error: "Semua data harus diisi"
        }
    }

    if (password.length < 6) {
        return {
            error: "Password minimal 6 karakter!"
        }
    }

    const existUser = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    if (existUser) {
        return {
            error: "Email sudah digunakan, silahkan gunakan email lain!"
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
        data: {
            name: name,
            nim: nim || null,
            email: email,
            password: hashedPassword
        }
    })

    redirect("/login")
}


// LOGIN ACTION
export async function loginAction(
    prevState: AuthState,
    formData: FormData
): Promise<AuthState> {
    const email = (formData.get("email") as string)?.trim()
    const password = formData.get("password") as string

    if (!email || !password) {
        return {
            error: "Semua data harus diisi"
        }
    }

    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    if (!user) {
        return {
            error: "Email tidak ditemukan, silahkan daftar terlebih dahulu!"
        }
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
        return {
            error: "Password salah, silahkan coba lagi!"
        }
    }

    const sessionPayload: SessionPayload = {
        id: user.id,
        name: user.name,
        nim: user.nim,
        email: user.email,
        role: user.role,
        loginAt: new Date().toISOString()
    }

    const cookieStore = await cookies()

    cookieStore.set(SESSION_COOKIE, JSON.stringify(sessionPayload), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
        path: "/"
    })

    redirect("/dashboard")
}

export async function logoutAction() {
    const cookieStore = await cookies()
    cookieStore.delete(SESSION_COOKIE)
    redirect("/login")
}
