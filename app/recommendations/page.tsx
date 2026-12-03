

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sprout, Leaf, RefreshCw } from "lucide-react";

type Recommendation = {
  previousCrop: string;
  suggestedCrop: string;
  reason: string;
  score: number;
};

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadRecommendations() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/recommendations");

      if (!response.ok) {
        throw new Error("Could not load recommendations.");
      }

      const data = await response.json();
      setRecommendations(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecommendations();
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
            <h1 className="text-3xl font-bold">Crop Recommendations</h1>
            <p className="mt-2 text-gray-500">
              Discover alternative crops for healthier crop rotations.
            </p>
          </div>

          <button
            onClick={loadRecommendations}
            className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold"
          >
            <RefreshCw size={17} /> Refresh
          </button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-gray-500">Total Suggestions</p>
            <h2 className="mt-2 text-3xl font-bold">{recommendations.length}</h2>
          </div>

          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-gray-500">Crop Rotations Available</p>
            <h2 className="mt-2 text-3xl font-bold">
              {new Set(recommendations.map((r) => r.previousCrop)).size}
            </h2>
          </div>
        </div>

        <section className="rounded-2xl border bg-white p-6">
          <h2 className="mb-5 text-xl font-bold">Suggested Crop Rotations</h2>

          {loading ? (
            <p className="py-8 text-center text-gray-500">Generating recommendations...</p>
          ) : error ? (
            <p className="py-8 text-center text-red-600">{error}</p>
          ) : recommendations.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              No recommendations available yet. Add a supported crop to your crop history.
            </p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {recommendations.map((item, index) => (
                <div
                  key={`${item.previousCrop}-${item.suggestedCrop}-${index}`}
                  className="rounded-xl border border-[#e4e9dc] bg-[#f8faf5] p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <Leaf size={25} className="text-green-700" />
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                      Score: {item.score}/100
                    </span>
                  </div>

                  <p className="text-sm text-gray-500">Previous crop</p>
                  <h3 className="text-lg font-bold">{item.previousCrop}</h3>

                  <div className="my-3 text-green-700">↓ Rotate to</div>

                  <h3 className="text-xl font-bold text-green-800">
                    {item.suggestedCrop}
                  </h3>

                  <p className="mt-4 border-t pt-4 text-sm leading-6 text-gray-600">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <p className="mt-5 text-xs text-gray-500">
          Note: These are rule-based educational suggestions. Actual crop
          selection should consider local climate, soil tests and water availability.
        </p>
      </div>
    </main>
  );
}
