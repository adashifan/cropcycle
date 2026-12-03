
"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";

import {
  LayoutDashboard,
  Tractor,
  History,
  Wheat,
  Sprout,
  CloudSun,
  Code,
  Plus,
  Leaf,
  Droplets,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Farm = {
  id: number;
  name: string;
  location: string;
  soilType: string;
  area: number;
};

type Crop = {
  id: number;
  cropName: string;
  family: string;
  season: string;
};

export default function Dashboard() {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [farmResponse, cropResponse] = await Promise.all([
          fetch("/api/farms"),
          fetch("/api/crops"),
        ]);

        if (!farmResponse.ok || !cropResponse.ok) {
          throw new Error("Failed to load dashboard data");
        }

        const farmData = await farmResponse.json();
        const cropData = await cropResponse.json();

        setFarms(Array.isArray(farmData) ? farmData : []);
        setCrops(Array.isArray(cropData) ? cropData : []);
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  const totalArea = farms.reduce(
    (sum, farm) => sum + Number(farm.area || 0),
    0
  );

  const cropDistribution = Object.values(
    crops.reduce(
      (acc: Record<string, { name: string; count: number }>, crop) => {
        const name = crop.cropName;

        if (!acc[name]) {
          acc[name] = { name, count: 0 };
        }

        acc[name].count += 1;
        return acc;
      },
      {}
    )
  );

  return (
    <div className="min-h-screen bg-[#f5f7ef] text-[#243b2b] md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-[#193b2b] p-6 text-white md:min-h-screen md:w-64">

        <h1 className="mb-10 flex items-center gap-2 text-2xl font-bold">
          <Sprout className="text-[#b9d7a5]" />
          CropCycle
        </h1>

        <nav className="space-y-3">

          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-xl bg-white/15 p-3"
          >
            <LayoutDashboard size={19} /> Dashboard
          </Link>

          <Link
            href="/farms"
            className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/15"
          >
            <Tractor size={19} /> My Farms
          </Link>

          <Link
            href="/crop-history"
            className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/15"
          >
            <History size={19} /> Crop History
          </Link>

          <Link
            href="/recommendations"
            className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/15"
          >
            <Wheat size={19} /> Recommendations
          </Link>

          <Link
            href="/soil-health"
            className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/15"
          >
            <Sprout size={19} /> Soil Health
          </Link>

          <Link
            href="/weather"
            className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/15"
          >
            <CloudSun size={19} /> Weather
          </Link>

          <Link
            href="/api-docs"
            className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/15"
          >
            <Code size={19} /> API Documentation
          </Link>

        </nav>

        <p className="mt-16 text-sm text-green-200">
          Smart farming, healthier soil.
        </p>

      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 p-6 md:p-10">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-sm text-gray-500">Welcome to</p>

            <h2 className="text-3xl font-bold">
              Your Farm Dashboard
            </h2>

            <p className="mt-2 text-gray-500">
              Monitor your farms and plan healthier crop rotations.
            </p>
          </div>

          <Link
            href="/farms"
            className="flex items-center gap-2 rounded-xl bg-[#285b3c] px-5 py-3 font-medium text-white hover:bg-[#193b2b]"
          >
            <Plus size={18} /> Add Farm
          </Link>

        </div>

        {/* Statistics Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            title="Total Farms"
            value={loading ? "..." : farms.length.toString()}
            icon={<Tractor />}
          />

          <StatCard
            title="Total Land"
            value={loading ? "..." : `${totalArea} acres`}
            icon={<Leaf />}
          />

          <StatCard
            title="Crop Records"
            value={loading ? "..." : crops.length.toString()}
            icon={<Wheat />}
          />

          <StatCard
            title="Soil Health"
            value={
              loading
                ? "..."
                : `${farms.filter((farm) => farm.soilType).length} assessed`
            }
            icon={<Droplets />}
          />

        </div>

        {/* Crop Distribution Chart */}
        <section className="mt-8 rounded-2xl border border-[#e4e9dc] bg-white p-6 shadow-sm">

          <h3 className="mb-5 text-xl font-bold">
            Crop Distribution
          </h3>

          {cropDistribution.length === 0 ? (
            <p className="py-12 text-center text-gray-500">
              Add crop records to see your crop distribution.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={cropDistribution}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Bar
                  dataKey="count"
                  fill="#285b3c"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>
            </ResponsiveContainer>
          )}

        </section>

        {/* Your Farms */}
        <section className="mt-10 rounded-2xl border border-[#e4e9dc] bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between">

            <div>
              <h3 className="text-xl font-bold">
                Your Farms
              </h3>

              <p className="text-sm text-gray-500">
                Farms registered in CropCycle
              </p>
            </div>

            <Sprout className="text-green-700" size={28} />

          </div>

          {loading ? (
            <p className="py-8 text-center text-gray-500">
              Loading farms...
            </p>
          ) : farms.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              No farms added yet.
            </p>
          ) : (

            <div className="grid gap-4 md:grid-cols-2">

              {farms.map((farm) => (

                <div
                  key={farm.id}
                  className="rounded-xl border border-[#e4e9dc] bg-[#f8faf5] p-5"
                >

                  <h4 className="text-lg font-bold">
                    {farm.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    {farm.location}
                  </p>

                  <div className="mt-4 flex justify-between text-sm">
                    <span>Soil: {farm.soilType}</span>
                    <span>{farm.area} acres</span>
                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#e4e9dc] bg-white p-5 shadow-sm">

      <div className="mb-4 flex items-center justify-between text-green-800">
        {title}
        {icon}
      </div>

      <p className="text-2xl font-bold">
        {value}
      </p>

    </div>
  );
}
