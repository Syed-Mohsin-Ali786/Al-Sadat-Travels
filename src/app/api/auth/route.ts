import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword, generateToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, email, password, name } = body;

    if (action === "login") {
      if (!email || !password) {
        return NextResponse.json({ error: "Email and password required" }, { status: 400 });
      }

      const admin = await prisma.admin.findUnique({ where: { email } });
      if (!admin) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }

      const isValid = await verifyPassword(password, admin.password);
      if (!isValid) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }

      const token = generateToken(admin.id);
      const response = NextResponse.json({
        success: true,
        admin: { id: admin.id, email: admin.email, name: admin.name },
        token,
      });

      response.cookies.set("admin_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: "/",
      });

      return response;
    }

    if (action === "register") {
      if (!email || !password || !name) {
        return NextResponse.json({ error: "All fields required" }, { status: 400 });
      }

      const existing = await prisma.admin.findUnique({ where: { email } });
      if (existing) {
        return NextResponse.json({ error: "Admin already exists" }, { status: 409 });
      }

      const hashedPassword = await hashPassword(password);
      const admin = await prisma.admin.create({
        data: { email, password: hashedPassword, name },
      });

      const token = generateToken(admin.id);
      const response = NextResponse.json({
        success: true,
        admin: { id: admin.id, email: admin.email, name: admin.name },
        token,
      });

      response.cookies.set("admin_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60,
        path: "/",
      });

      return response;
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Auth error:", error);
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
}
