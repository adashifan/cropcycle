
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const crops = await prisma.cropRecord.findMany({
      include: {
        farm: true,
      },
      orderBy: {
        plantedAt: "desc",
      },
    });

    return NextResponse.json(crops);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch crop records" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const crop = await prisma.cropRecord.create({
      data: {
        cropName: body.cropName,
        family: body.family,
        season: body.season,
        plantedAt: new Date(body.plantedAt),
        farmId: Number(body.farmId),
      },
    });

    return NextResponse.json(crop, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save crop record" },
      { status: 500 }
    );
  }
}
