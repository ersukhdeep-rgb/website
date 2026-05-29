import Link from "next/link";
import { Project } from "@/data/projects";

const statusColors: Record<string, string> = {
  "Selling Now": "bg-emerald-100 text-emerald-800",
  "Launching Soon": "bg-blue-100 text-blue-800",
  "Coming Soon": "bg-yellow-100 text-yellow-800",
  "Under Construction": "bg-orange-100 text-orange-800",
  "Registration Open": "bg-purple-100 text-purple-800",
};

const typeIcons: Record<string, string> = {
  Condo: "🏢",
  Townhouse: "🏘️",
  Detached: "🏠",
  "Mixed-Use": "🏙️",
  Loft: "🏗️",
};

interface Props {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: Props) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 ${
        featured ? "ring-2 ring-emerald-500 ring-offset-2" : ""
      }`}
    >
      {/* Image area */}
      <div className="relative h-52 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-2">{typeIcons[project.type] || "🏗️"}</div>
            <p className="text-gray-500 text-sm font-medium">{project.name}</p>
          </div>
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Status badge */}
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[project.status] || "bg-gray-100 text-gray-700"}`}>
            {project.status}
          </span>
        </div>

        {featured && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-600 text-white">
              ★ Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-emerald-600 transition-colors line-clamp-1">
            {project.name}
          </h3>
          <span className="ml-2 shrink-0 text-lg">{typeIcons[project.type]}</span>
        </div>

        <p className="text-sm text-gray-500 mb-3">
          {project.developer}
        </p>

        <div className="flex items-center text-sm text-gray-600 mb-4">
          <svg className="w-4 h-4 mr-1 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{project.neighborhood}, {project.city}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-500">From</p>
            <p className="text-xs font-bold text-gray-900 leading-tight">{project.priceFrom}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-500">Units</p>
            <p className="text-xs font-bold text-gray-900">{project.units.toLocaleString()}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2 text-center">
            <p className="text-xs text-gray-500">Occupancy</p>
            <p className="text-xs font-bold text-gray-900">{project.occupancy}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
            {project.type} · {project.storeys} storeys
          </span>
          <span className="text-emerald-600 text-sm font-semibold group-hover:text-emerald-700 flex items-center">
            View Details
            <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
