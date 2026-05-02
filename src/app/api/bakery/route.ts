import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const limit = searchParams.get("limit");

    const where: Record<string, unknown> = { available: true };
    if (category) where.category = category;

    const items = await prisma.bakeryItem.findMany({
      where,
      orderBy: { sortOrder: "asc" },
      take: limit ? parseInt(limit) : undefined,
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("Error fetching bakery items:", error);
    return NextResponse.json({ error: "Failed to fetch bakery items" }, { status: 500 });
  }
}
