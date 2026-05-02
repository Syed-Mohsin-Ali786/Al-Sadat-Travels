import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const difficulty = searchParams.get("difficulty");
    const luxury = searchParams.get("luxury");
    const featured = searchParams.get("featured");
    const limit = searchParams.get("limit");

    const where: Record<string, unknown> = { active: true };
    if (difficulty) where.difficulty = difficulty;
    if (luxury) where.luxuryLevel = luxury;
    if (featured === "true") where.featured = true;

    const tours = await prisma.tour.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: limit ? parseInt(limit) : undefined,
    });

    return NextResponse.json({ tours });
  } catch (error) {
    console.error("Error fetching tours:", error);
    return NextResponse.json({ error: "Failed to fetch tours" }, { status: 500 });
  }
}
