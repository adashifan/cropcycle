
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const farms = await prisma.farm.findMany({
      include: { crops: true },
    });

    return NextResponse.json(farms);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch farms" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const farm = await prisma.farm.create({
      data: {
        name: body.name,
        location: body.location,
        soilType: body.soilType,
        area: Number(body.area),
      },
    });

    return NextResponse.json(farm, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create farm" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();

    const farm = await prisma.farm.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Farm deleted successfully",
      farm,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete farm" },
      { status: 500 }
    );
  }
}
