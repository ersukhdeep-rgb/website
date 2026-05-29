import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ProjectCard from "./components/ProjectCard";
import { projects } from "@/data/projects";

const featuredProjects = projects.filter((p) => p.featured);
const recentProjects = projects.filter((p) => !p.featured).slice(0, 4);

const cities = ["Toronto", "Burnaby", "Mississauga", "Brampton", "Milton", "Coquitlam"];
const cityCounts: Record<string, number> = {};
cities.forEach((c) => {
  cityCounts[c] = projects.filter((p) => p.city === c).length;
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />

        {/* Featured Projects */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-emerald-600 text-sm font-semibold uppercase tracking-wide mb-1">Handpicked for You</p>
                <h2 className="text-3xl font-bold text-gray-900">Featured Projects</h2>
              </div>
              <Link
                href="/projects"
                className="text-emerald-600 hover:text-emerald-800 text-sm font-semibold flex items-center gap-1"
              >
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} featured />
              ))}
            </div>
          </div>
        </section>

        {/* Browse by City */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="text-emerald-600 text-sm font-semibold uppercase tracking-wide mb-1">Explore Across Canada</p>
              <h2 className="text-3xl font-bold text-gray-900">Browse by City</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {cities.map((city) => (
                <Link
                  key={city}
                  href={`/projects?city=${encodeURIComponent(city)}`}
                  className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 text-white text-center hover:from-emerald-700 hover:to-emerald-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="text-3xl mb-2">
                    {city === "Toronto" ? "🇨🇦" :
                     city === "Burnaby" ? "🌊" :
                     city === "Mississauga" ? "🏡" :
                     city === "Brampton" ? "🏘️" :
                     city === "Milton" ? "🌿" : "🏔️"}
                  </div>
                  <p className="font-bold text-lg">{city}</p>
                  <p className="text-gray-300 text-sm mt-0.5 group-hover:text-emerald-200">
                    {cityCounts[city] || 0} project{(cityCounts[city] || 0) !== 1 ? "s" : ""}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* More Projects */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-emerald-600 text-sm font-semibold uppercase tracking-wide mb-1">More to Explore</p>
                <h2 className="text-3xl font-bold text-gray-900">Latest Listings</h2>
              </div>
              <Link
                href="/projects"
                className="text-emerald-600 hover:text-emerald-800 text-sm font-semibold flex items-center gap-1"
              >
                View All 13
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-emerald-600 text-sm font-semibold uppercase tracking-wide mb-1">Why PreconstructPro</p>
              <h2 className="text-3xl font-bold text-gray-900">Your Trusted Pre-Construction Partner</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🔍",
                  title: "Curated Real Projects",
                  desc: "Every listing is a real, verified pre-construction development from Canada's most reputable builders — no fake listings, no outdated info.",
                },
                {
                  icon: "📊",
                  title: "Up-to-Date Information",
                  desc: "Pricing, availability, and occupancy dates are refreshed regularly. We work directly with developers to bring you the latest details.",
                },
                {
                  icon: "🔑",
                  title: "VIP Platinum Access",
                  desc: "Register with us to get priority access to pre-launch pricing, exclusive floor plans, and assignment sale opportunities before the public.",
                },
              ].map((item) => (
                <div key={item.title} className="text-center p-6 rounded-2xl border border-gray-100 hover:border-emerald-200 hover:shadow-md transition-all">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-bold text-xl text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-emerald-600 to-emerald-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Invest in Pre-Construction?
            </h2>
            <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
              Get exclusive VIP access to the best pre-construction deals in Canada before they open to the public.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/projects"
                className="bg-white text-emerald-700 font-bold px-8 py-4 rounded-xl hover:bg-emerald-50 transition-colors text-lg"
              >
                Browse All Projects
              </Link>
              <a
                href="mailto:contact@preconstructpro.ca"
                className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
