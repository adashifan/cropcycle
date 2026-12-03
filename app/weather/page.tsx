
"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, CloudSun, Droplets, Wind, Thermometer, MapPin } from "lucide-react";
import Link from "next/link";

type Farm = {
  id: number;
  name: string;
  location: string;
};

type Weather = {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
};

function getWeatherDescription(code: number) {
  if (code === 0) return "Clear sky";
  if ([1, 2, 3].includes(code)) return "Partly cloudy";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";
  if ([71, 73, 75, 77].includes(code)) return "Snowfall";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Weather information";
}

export default function WeatherPage() {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [selectedFarm, setSelectedFarm] = useState("");
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/farms")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setFarms(data);
          setSelectedFarm(String(data[0].id));
        } else {
          setError("Add a farm first to view its weather.");
          setLoading(false);
        }
      })
      .catch(() => {
        setError("Could not load your farms.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!selectedFarm) return;

    const farm = farms.find((item) => String(item.id) === selectedFarm);
    if (!farm) return;

    async function loadWeather() {
      setLoading(true);
      setError("");
      setWeather(null);

      try {
        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(farm!.location)}&count=1&language=en&format=json`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results?.length) {
          throw new Error("Location not found. Check your farm location.");
        }

        const { latitude, longitude } = geoData.results[0];

        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto`
        );
        const weatherData = await weatherResponse.json();

        if (!weatherData.current) {
          throw new Error("Weather data is unavailable.");
        }

        setWeather({
          temperature: weatherData.current.temperature_2m,
          feelsLike: weatherData.current.apparent_temperature,
          humidity: weatherData.current.relative_humidity_2m,
          windSpeed: weatherData.current.wind_speed_10m,
          precipitation: weatherData.current.precipitation,
          weatherCode: weatherData.current.weather_code,
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load weather."
        );
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
  }, [selectedFarm, farms]);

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
          <CloudSun size={40} className="mb-3 text-green-700" />
          <h1 className="text-3xl font-bold">Farm Weather</h1>
          <p className="mt-2 text-gray-500">
            Check current weather conditions around your farm.
          </p>
        </div>

        <section className="mb-6 rounded-2xl border bg-white p-5">
          <label className="mb-2 block text-sm font-semibold">
            Select your farm
          </label>
          <select
            value={selectedFarm}
            onChange={(e) => setSelectedFarm(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-green-600 md:max-w-sm"
          >
            {farms.map((farm) => (
              <option key={farm.id} value={farm.id}>
                {farm.name} — {farm.location}
              </option>
            ))}
          </select>
        </section>

        {loading ? (
          <p className="rounded-2xl bg-white p-8 text-center text-gray-500">
            Loading current weather...
          </p>
        ) : error ? (
          <p className="rounded-2xl bg-white p-8 text-center text-red-600">
            {error}
          </p>
        ) : weather ? (
          <>
            <section className="rounded-2xl bg-[#245b3b] p-8 text-white">
              <div className="flex items-center gap-2 text-green-100">
                <MapPin size={18} />
                <span>
                  {farms.find((farm) => String(farm.id) === selectedFarm)?.location}
                </span>
              </div>
              <div className="mt-7 flex items-center justify-between gap-4">
                <div>
                  <p className="text-green-100">Current temperature</p>
                  <h2 className="mt-2 text-6xl font-bold">
                    {Math.round(weather.temperature)}°C
                  </h2>
                  <p className="mt-3 text-lg">
                    {getWeatherDescription(weather.weatherCode)}
                  </p>
                </div>
                <CloudSun size={90} className="text-green-100" />
              </div>
              <p className="mt-6 text-sm text-green-100">
                Feels like {Math.round(weather.feelsLike)}°C
              </p>
            </section>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Humidity",
                  value: `${weather.humidity}%`,
                  icon: <Droplets size={24} />,
                },
                {
                  label: "Wind Speed",
                  value: `${weather.windSpeed} km/h`,
                  icon: <Wind size={24} />,
                },
                {
                  label: "Precipitation",
                  value: `${weather.precipitation} mm`,
                  icon: <CloudSun size={24} />,
                },
                {
                  label: "Feels Like",
                  value: `${Math.round(weather.feelsLike)}°C`,
                  icon: <Thermometer size={24} />,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border bg-white p-5"
                >
                  <div className="mb-4 text-green-700">{item.icon}</div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <h3 className="mt-1 text-2xl font-bold">{item.value}</h3>
                </div>
              ))}
            </div>
          </>
        ) : null}

        <p className="mt-6 text-xs text-gray-500">
          Weather data provided by Open-Meteo. Conditions are based on the
          location matched to your farm address.
        </p>
      </div>
    </main>
  );
}

