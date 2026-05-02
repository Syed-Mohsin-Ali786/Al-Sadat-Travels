import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminFromRequest } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const adminId = await getAdminFromRequest(request);
    if (!adminId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const tour = await prisma.tour.findUnique({ where: { id } });
      if (!tour) return NextResponse.json({ error: "Tour not found" }, { status: 404 });
      return NextResponse.json({ tour });
    }

    const tours = await prisma.tour.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({ tours });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const adminId = await getAdminFromRequest(request);
    if (!adminId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const tour = await prisma.tour.create({
      data: {
        ...body,
        images: JSON.stringify(body.images || []),
        highlights: JSON.stringify(body.highlights || []),
        inclusions: JSON.stringify(body.inclusions || []),
        exclusions: JSON.stringify(body.exclusions || []),
        itinerary: JSON.stringify(body.itinerary || []),
      },
    });

    return NextResponse.json({ success: true, tour }, { status: 201 });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const adminId = await getAdminFromRequest(request);
    if (!adminId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const { id, ...data } = body;

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    // Stringify arrays if provided
    if (data.images) data.images = JSON.stringify(data.images);
    if (data.highlights) data.highlights = JSON.stringify(data.highlights);
    if (data.inclusions) data.inclusions = JSON.stringify(data.inclusions);
    if (data.exclusions) data.exclusions = JSON.stringify(data.exclusions);
    if (data.itinerary) data.itinerary = JSON.stringify(data.itinerary);

    const tour = await prisma.tour.update({ where: { id }, data });
    return NextResponse.json({ success: true, tour });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const adminId = await getAdminFromRequest(request);
    if (!adminId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await prisma.tour.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
