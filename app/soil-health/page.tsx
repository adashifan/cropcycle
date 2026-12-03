
"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Sprout, Leaf, Droplets } from "lucide-react";
import Link from "next/link";

type Farm = {
  id: number;
  name: string;
  location: string;
  soilType: string;
};

const soilInfo: Record<string, { description: string; tips: string[] }> = {
  "Black Soil": {
    description: "Rich in clay and known for retaining moisture.",
    tips: [
      "Avoid excessive watering.",
      "Use organic compost to maintain soil structure.",
      "Consider suitable crops such as cotton and pulses.",
    ],
  },
  "Red Soil": {
    description: "Often low in nitrogen and organic matter.",
    tips: [
      "Add compost or farmyard manure.",
      "Use suitable fertilizers based on soil testing.",
      "Grow legumes as part of crop rotation.",
    ],
  },
  "Alluvial Soil": {
    description: "Generally fertile soil found in river deposits.",
    tips: [
      "Maintain organic matter with compost.",
      "Check nutrient levels regularly.",
      "Use crop rotation to maintain fertility.",
    ],
  },
  "Sandy Soil": {
    description: "Drains water quickly and may lose nutrients easily.",
    tips: [
      "Add organic matter.",
      "Water in smaller, more frequent amounts when needed.",
      "Use mulch to reduce moisture loss.",
    ],
  },
  "Clay Soil": {
    description: "Holds water and nutrients but may drain slowly.",
    tips: [
      "Avoid working the soil when it is too wet.",
      "Add organic matter to improve structure.",
      "Ensure proper drainage.",
    ],
  },
  "Loamy Soil": {
    description: "A balanced mixture of sand, silt and clay.",
    tips: [
      "Maintain organic matter with compost.",
      "Avoid overwatering.",
      "Continue crop rotation to support soil health.",
    ],
  },
};

export default function SoilHealthPage() {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/farms")
      .then((res) => res.json())
      .then((data) => setFarms(Array.isArray(data) ? data : []))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f7ef] p-6 text-[#243b2b] md:p-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard"
          className="mb-8 flex items-center gap-2 text-sm text-green-800"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="mb-8">
          <Sprout size={38} className="mb-3 text-green-700" />
          <h1 className="text-3xl font-bold">Soil Health</h1>
          <p className="mt-2 text-gray-500">
            Explore basic soil information and ways to maintain soil fertility.
          </p>
        </div>

        {loading ? (
          <p>Loading farm details...</p>
        ) : farms.length === 0 ? (
          <p className="rounded-xl bg-white p-6">
            No farms found. Add a farm first.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {farms.map((farm) => {
              const info = soilInfo[farm.soilType] ?? {
                description: "Soil information is not available yet.",
                tips: ["Consider getting a soil test for accurate guidance."],
              };

              return (
                <section
                  key={farm.id}
                  className="rounded-2xl border border-[#e4e9dc] bg-white p-6 shadow-sm"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="rounded-xl bg-green-100 p-3 text-green-700">
                      <Leaf size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{farm.name}</h2>
                      <p className="text-sm text-gray-500">{farm.location}</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500">Soil type</p>
                  <h3 className="mb-2 text-lg font-semibold">{farm.soilType}</h3>
                  <p className="mb-5 text-sm text-gray-600">
                    {info.description}
                  </p>

                  <div className="mb-3 flex items-center gap-2 font-semibold text-green-800">
                    <Droplets size={19} />
                    Soil care suggestions
                  </div>

                  <ul className="list-disc space-y-2 pl-5 text-sm text-gray-600">
                    {info.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-gray-500">
          Note: These are general soil-care suggestions, not laboratory soil
          test results. Actual nutrient levels require soil testing.
        </p>
      </div>
    </main>
  );
}
