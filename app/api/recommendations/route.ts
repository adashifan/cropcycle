
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const rotationRules: Record<
  string,
  { crop: string; reason: string; score: number }[]
> = {
  Cotton: [
    {
      crop: "Groundnut",
      reason: "A legume crop that can contribute nitrogen to the soil.",
      score: 90,
    },
    {
      crop: "Chickpea",
      reason: "A legume crop that diversifies crop rotation.",
      score: 85,
    },
  ],
  Wheat: [
    {
      crop: "Green Gram",
      reason: "A legume crop that helps diversify crop rotation.",
      score: 92,
    },
    {
      crop: "Mustard",
      reason: "A different crop family for crop diversification.",
      score: 82,
    },
  ],
  Rice: [
    {
      crop: "Chickpea",
      reason: "A legume option suitable after rice in suitable conditions.",
      score: 90,
    },
    {
      crop: "Lentil",
      reason: "A legume crop that diversifies rotation.",
      score: 86,
    },
  ],
  Maize: [
    {
      crop: "Soybean",
      reason: "A legume crop that diversifies rotation after maize.",
      score: 91,
    },
    {
      crop: "Groundnut",
      reason: "A legume option that can contribute nitrogen.",
      score: 85,
    },
  ],
  Groundnut: [
    {
      crop: "Wheat",
      reason: "A cereal crop from a different crop family.",
      score: 88,
    },
    {
      crop: "Maize",
      reason: "A cereal crop that diversifies the sequence.",
      score: 84,
    },
  ],
  Chickpea: [
    {
      crop: "Sorghum",
      reason: "A cereal crop from a different crop family.",
      score: 89,
    },
    {
      crop: "Maize",
      reason: "A different crop family for crop diversification.",
      score: 84,
    },
  ],
};

export async function GET() {
  try {
    const crops = await prisma.cropRecord.findMany({
      orderBy: { plantedAt: "desc" },
    });

    const recommendations = [];

    for (const crop of crops) {
      const rules = rotationRules[crop.cropName.trim()];

      if (!rules) continue;

      for (const rule of rules) {
        recommendations.push({
          previousCrop: crop.cropName,
          suggestedCrop: rule.crop,
          reason: rule.reason,
          score: rule.score,
        });
      }
    }

    return NextResponse.json(recommendations);
  } catch (error) {
    console.error("Recommendation error:", error);

    return NextResponse.json(
      { error: "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}
