"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

const cities = ["All Cities", "Toronto", "Burnaby", "Coquitlam", "Mississauga", "Brampton", "Milton"];
const types = ["All Types", "Condo", "Townhouse", "Mixed-Use", "Detached", "Loft"];
const statuses = ["All Statuses", "Selling Now", "Under Construction", "Launching Soon", "Registration Open", "Coming Soon"];

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCity = searchParams.get("city") || "";
  const currentType = searchParams.get("type") || "";
  const currentStatus = searchParams.get("status") || "";

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== "All Cities" && value !== "All Types" && value !== "All Statuses") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/projects?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-sm font-semibold text-gray-700 mr-1">Filter:</span>

          {/* City */}
          <select
            value={currentCity || "All Cities"}
            onChange={(e) => updateFilter("city", e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 hover:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 cursor-pointer"
          >
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Type */}
          <select
            value={currentType || "All Types"}
            onChange={(e) => updateFilter("type", e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 hover:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 cursor-pointer"
          >
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          {/* Status */}
          <select
            value={currentStatus || "All Statuses"}
            onChange={(e) => updateFilter("status", e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 hover:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 cursor-pointer"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Clear filters */}
          {(currentCity || currentType || currentStatus) && (
            <button
              onClick={() => router.push("/projects")}
              className="text-sm text-emerald-600 hover:text-emerald-800 font-medium underline underline-offset-2"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
