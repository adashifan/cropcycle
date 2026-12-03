
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sprout, ArrowLeft, Plus, Leaf } from "lucide-react";

type Crop = {
  id: number;
  cropName: string;
  family: string;
  season: string;
  plantedAt: string;
  farm: {
    name: string;
  };
};

export default function CropHistoryPage() {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/crops")
      .then((res) => res.json())
      .then((data) => setCrops(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f7ef] p-6 text-[#243b2b] md:p-10">
      <div className="mx-auto max-w-5xl">

        <Link href="/dashboard" className="mb-8 flex items-center gap-2 text-sm text-green-800">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Sprout size={38} className="mb-3 text-green-700" />
            <h1 className="text-3xl font-bold">Crop History</h1>
            <p className="mt-2 text-gray-500">
              Track crops previously cultivated on your farms.
            </p>
          </div>

          <Link
            href="/crop-history/add"
            className="flex items-center gap-2 rounded-xl bg-[#285b3c] px-5 py-3 text-white"
          >
            <Plus size={18} /> Add Crop
          </Link>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-gray-500">Total Crop Records</p>
            <h2 className="mt-2 text-3xl font-bold">{crops.length}</h2>
          </div>

          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-gray-500">Crop Families</p>
            <h2 className="mt-2 text-3xl font-bold">
              {new Set(crops.map((crop) => crop.family)).size}
            </h2>
          </div>
        </div>

        <section className="rounded-2xl border bg-white p-6">
          <h2 className="mb-5 text-xl font-bold">Recorded Crops</h2>

          {loading ? (
            <p className="py-8 text-center text-gray-500">Loading crops...</p>
          ) : crops.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              No crop records found yet.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {crops.map((crop) => (
                <div
                  key={crop.id}
                  className="rounded-xl border border-[#e4e9dc] bg-[#f8faf5] p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <Leaf className="text-green-700" size={25} />
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
                      {crop.season}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold">{crop.cropName}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Farm: {crop.farm.name}
                  </p>

                  <div className="mt-5 border-t pt-4 text-sm">
                    <p>Crop family: {crop.family}</p>
                    <p className="mt-2">
                      Planted: {new Date(crop.plantedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
