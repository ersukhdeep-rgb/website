import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { projects } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} | PreconstructPro`,
    description: project.description,
  };
}

const statusColors: Record<string, string> = {
  "Selling Now": "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Launching Soon": "bg-blue-100 text-blue-800 border-blue-200",
  "Coming Soon": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Under Construction": "bg-orange-100 text-orange-800 border-orange-200",
  "Registration Open": "bg-purple-100 text-purple-800 border-purple-200",
};

const typeIcons: Record<string, string> = {
  Condo: "🏢",
  Townhouse: "🏘️",
  Detached: "🏠",
  "Mixed-Use": "🏙️",
  Loft: "🏗️",
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const related = projects
    .filter((p) => p.slug !== slug && (p.city === project.city || p.type === project.type))
    .slice(0, 3);

  return (
    <>
      <Navbar />
      <div className="pt-16">
        {/* Hero banner */}
        <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white">
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.3' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
              <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-emerald-400 transition-colors">Projects</Link>
              <span>/</span>
              <span className="text-gray-200">{project.name}</span>
            </nav>

            <div className="flex flex-wrap items-start gap-4 mb-4">
              <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold border ${statusColors[project.status] || "bg-gray-100 text-gray-700 border-gray-200"}`}>
                {project.status}
              </span>
              {project.featured && (
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-emerald-600 text-white">
                  ★ Featured
                </span>
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold mb-3">{project.name}</h1>
            <p className="text-xl text-emerald-300 font-medium mb-2">{project.developer}</p>
            <div className="flex items-center text-gray-300 text-lg">
              <svg className="w-5 h-5 mr-2 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {project.location}
            </div>
          </div>
        </div>

        <main className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Left / Main content */}
              <div className="lg:col-span-2 space-y-8">

                {/* Visual placeholder */}
                <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl h-72 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-3">{typeIcons[project.type] || "🏗️"}</div>
                    <p className="text-gray-500 font-medium">{project.name}</p>
                    <p className="text-gray-400 text-sm">{project.city}, Canada</p>
                  </div>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: "Starting From", value: project.priceFrom, icon: "💰" },
                    { label: "Total Units", value: project.units.toLocaleString(), icon: "🏠" },
                    { label: "Storeys", value: project.storeys.toString(), icon: "🏢" },
                    { label: "Occupancy", value: project.occupancy, icon: "📅" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm">
                      <div className="text-2xl mb-1">{stat.icon}</div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{stat.label}</p>
                      <p className="font-bold text-gray-900 text-sm">{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* About */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">About This Project</h2>
                  <p className="text-gray-600 leading-relaxed">{project.description}</p>
                </div>

                {/* Highlights */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Project Highlights</h2>
                  <ul className="space-y-3">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Amenities */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {project.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                        <span className="text-emerald-500">✦</span>
                        <span className="text-sm text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right sidebar — CTA */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
                  <div className="text-center mb-6">
                    <p className="text-sm text-gray-500 mb-1">Starting From</p>
                    <p className="text-3xl font-bold text-emerald-600">{project.priceFrom}</p>
                    <p className="text-sm text-gray-400 mt-1">Prices subject to change</p>
                  </div>

                  <div className="space-y-3 mb-6 text-sm">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Type</span>
                      <span className="font-semibold text-gray-800">{project.type}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Developer</span>
                      <span className="font-semibold text-gray-800 text-right max-w-36">{project.developer}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Neighbourhood</span>
                      <span className="font-semibold text-gray-800">{project.neighborhood}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">City</span>
                      <span className="font-semibold text-gray-800">{project.city}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-500">Occupancy</span>
                      <span className="font-semibold text-gray-800">{project.occupancy}</span>
                    </div>
                  </div>

                  <a
                    href={`mailto:contact@preconstructpro.ca?subject=Interest in ${encodeURIComponent(project.name)}`}
                    className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl text-center transition-colors text-lg mb-3"
                  >
                    Register Interest
                  </a>
                  <a
                    href={`tel:+14165550123`}
                    className="block w-full border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-3 px-6 rounded-xl text-center transition-colors"
                  >
                    Call Us: (416) 555-0123
                  </a>

                  <p className="text-xs text-gray-400 text-center mt-4">
                    No obligation. VIP access &amp; floor plans available.
                  </p>
                </div>
              </div>
            </div>

            {/* Related projects */}
            {related.length > 0 && (
              <div className="mt-16">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {related.map((rp) => {
                    const typeIcon = typeIcons[rp.type] || "🏗️";
                    return (
                      <Link
                        key={rp.slug}
                        href={`/projects/${rp.slug}`}
                        className="group bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex gap-4 items-center"
                      >
                        <div className="text-4xl shrink-0">{typeIcon}</div>
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors truncate">{rp.name}</p>
                          <p className="text-sm text-gray-500 truncate">{rp.city} · {rp.type}</p>
                          <p className="text-sm font-semibold text-emerald-600">{rp.priceFrom}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8">
              <Link
                href="/projects"
                className="inline-flex items-center text-emerald-600 hover:text-emerald-800 font-semibold"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to All Projects
              </Link>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
