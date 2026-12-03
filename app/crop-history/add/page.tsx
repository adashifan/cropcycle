
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sprout } from "lucide-react";
import { useRouter } from "next/navigation";

type Farm = {
  id: number;
  name: string;
};

export default function AddCropPage() {
  const router = useRouter();

  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    cropName: "",
    family: "",
    season: "Kharif",
    plantedAt: "",
    farmId: "",
  });

  useEffect(() => {
    fetch("/api/farms")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setFarms(data);
      })
      .catch(() => setError("Could not load farms."));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/crops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Could not save crop. Check your details.");
      }

      router.push("/crop-history");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f7ef] p-6 text-[#243b2b] md:p-10">
      <div className="mx-auto max-w-2xl">

        <Link
          href="/crop-history"
          className="mb-8 flex items-center gap-2 text-sm text-green-800"
        >
          <ArrowLeft size={18} /> Back to Crop History
        </Link>

        <div className="mb-8">
          <Sprout size={38} className="mb-3 text-green-700" />
          <h1 className="text-3xl font-bold">Add Crop Record</h1>
          <p className="mt-2 text-gray-500">
            Record a crop cultivated on your farm.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border bg-white p-6"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Crop Name
            </label>
            <input
              required
              value={form.cropName}
              onChange={(e) =>
                setForm({ ...form, cropName: e.target.value })
              }
              placeholder="Example: Cotton"
              className="w-full rounded-xl border p-3 outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Crop Family
            </label>
            <select
              required
              value={form.family}
              onChange={(e) =>
                setForm({ ...form, family: e.target.value })
              }
              className="w-full rounded-xl border p-3"
            >
              <option value="">Select crop family</option>
              <option value="Cereal">Cereal</option>
              <option value="Pulse">Pulse</option>
              <option value="Oilseed">Oilseed</option>
              <option value="Fiber">Fiber</option>
              <option value="Vegetable">Vegetable</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Season
            </label>
            <select
              value={form.season}
              onChange={(e) =>
                setForm({ ...form, season: e.target.value })
              }
              className="w-full rounded-xl border p-3"
            >
              <option value="Kharif">Kharif</option>
              <option value="Rabi">Rabi</option>
              <option value="Zaid">Zaid</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Planting Date
            </label>
            <input
              required
              type="date"
              value={form.plantedAt}
              onChange={(e) =>
                setForm({ ...form, plantedAt: e.target.value })
              }
              className="w-full rounded-xl border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Select Farm
            </label>
            <select
              required
              value={form.farmId}
              onChange={(e) =>
                setForm({ ...form, farmId: e.target.value })
              }
              className="w-full rounded-xl border p-3"
            >
              <option value="">Choose your farm</option>
              {farms.map((farm) => (
                <option key={farm.id} value={farm.id}>
                  {farm.name}
                </option>
              ))}
            </select>
            {farms.length === 0 && (
              <p className="mt-2 text-sm text-red-600">
                No farms found. Register a farm before adding crops.
              </p>
            )}
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || farms.length === 0}
            className="w-full rounded-xl bg-[#285b3c] px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Crop Record"}
          </button>
        </form>
      </div>
    </main>
  );
}
