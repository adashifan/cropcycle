
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sprout, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AddFarmPage() {
  const router = useRouter();

  const [farms, setFarms] = useState<any[]>([]);

  const [form, setForm] = useState({
    name: "",
    location: "",
    soilType: "Black Soil",
    area: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/farms")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFarms(data);
        }
      })
      .catch((error) => console.error(error));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/farms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Could not add farm. Please check your details.");
      }

      const newFarm = await response.json();
      setFarms((currentFarms) => [...currentFarms, newFarm]);

      setForm({
        name: "",
        location: "",
        soilType: "Black Soil",
        area: "",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this farm? Its crop records will also be deleted."
    );

    if (!confirmed) return;

    try {
      const response = await fetch("/api/farms", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete farm");
      }

      setFarms((currentFarms) =>
        currentFarms.filter((farm) => farm.id !== id)
      );
    } catch {
      alert("Could not delete farm. Please try again.");
    }
  }

   return (
    <main className="min-h-screen bg-[#f5f7ef] px-5 py-10 text-[#243b2b]">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/dashboard"
          className="mb-8 flex items-center gap-2 text-sm text-green-800"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="mb-8">
          <Sprout size={38} className="mb-3 text-green-700" />
          <h1 className="text-3xl font-bold">Register Your Farm</h1>
          <p className="mt-2 text-gray-500">
            Add your farm details to start planning crop rotations.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#e4e9dc] bg-white p-7 shadow-sm"
        >
          <div>
            <label className="mb-2 block font-medium">Farm Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Green Valley Farm"
              className="w-full rounded-xl border p-3 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Location</label>
            <input
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="e.g. Kalaburagi"
              className="w-full rounded-xl border p-3 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Soil Type</label>
            <select
              value={form.soilType}
              onChange={(e) => setForm({ ...form, soilType: e.target.value })}
              className="w-full rounded-xl border bg-white p-3 outline-none focus:border-green-700"
            >
              <option>Black Soil</option>
              <option>Red Soil</option>
              <option>Alluvial Soil</option>
              <option>Sandy Soil</option>
              <option>Clay Soil</option>
              <option>Loamy Soil</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium">Land Area (acres)</label>
            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              placeholder="e.g. 5"
              className="w-full rounded-xl border p-3 outline-none focus:border-green-700"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#285b3c] p-3 font-semibold text-white hover:bg-[#193b2b] disabled:opacity-60"
          >
            {loading ? "Saving..." : "Register Farm"}
          </button>
        
        </form>

        <section className="mt-8 rounded-2xl border bg-white p-6">
          <h2 className="mb-5 text-xl font-bold text-green-900">
            Your Registered Farms
          </h2>

          {farms.length === 0 ? (
            <p className="text-gray-500">No farms registered yet.</p>
          ) : (
            <div className="space-y-4">
              {farms.map((farm) => (
                <div
                  key={farm.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
                >
                  <div>
                    <h3 className="font-semibold">{farm.name}</h3>
                    <p className="text-sm text-gray-500">
                      {farm.location} · {farm.soilType} · {farm.area} acres
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(farm.id)}
                    className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700"
                  >
                    Delete Farm
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
