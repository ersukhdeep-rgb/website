import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FilterBar from "../components/FilterBar";
import ProjectCard from "../components/ProjectCard";
import { projects } from "@/data/projects";

interface Props {
  searchParams: Promise<{ city?: string; type?: string; status?: string }>;
}

export default async function ProjectsPage({ searchParams }: Props) {
  const { city, type, status } = await searchParams;

  const filtered = projects.filter((p) => {
    if (city && p.city !== city) return false;
    if (type && p.type !== type) return false;
    if (status && p.status !== status) return false;
    return true;
  });

  const title =
    city || type || status
      ? [city, type, status].filter(Boolean).join(" · ")
      : "All Pre-Construction Projects";

  return (
    <>
      <Navbar />
      <div className="pt-16">
        {/* Page header */}
        <div className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-emerald-400 text-sm font-semibold uppercase tracking-wide mb-2">Pre-Construction Listings</p>
            <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
            <p className="text-gray-400 mt-2 text-lg">
              Showing {filtered.length} of {projects.length} projects
            </p>
          </div>
        </div>

        <Suspense fallback={<div className="h-16 bg-white border-b border-gray-200" />}>
          <FilterBar />
        </Suspense>

        <main className="bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <div className="text-6xl mb-4">🏗️</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">No projects found</h2>
                <p className="text-gray-500">Try adjusting your filters to see more results.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    featured={project.featured}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
