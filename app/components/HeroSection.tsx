import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white overflow-hidden pt-16">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* City skyline silhouette */}
      <div className="absolute bottom-0 left-0 right-0 opacity-20">
        <svg viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 200V120h40v-40h20V60h20v20h20V60h40v60h20V80h10V40h20V80h10v40h30V80h20V40h10v40h10V80h20v40h40V60h20V20h20V60h20v60h20V80h40V60h20v60h40V40h40V100h20V60h20v60h100V80h20V40h20V80h20v40h20V60h30V40h20v20h20V40h30v80h20V60h20V40h20v80h200V80h30V40h20v40h20v80h200v-60h20V60h20v80h40V40h10v80"
            fill="white"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center bg-emerald-500/20 border border-emerald-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse" />
            <span className="text-emerald-300 text-sm font-medium">13 Active Pre-Construction Projects</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Discover Canada&apos;s{" "}
            <span className="text-emerald-400">Best Pre-Construction</span>{" "}
            Opportunities
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
            Access exclusive pre-construction condos, townhouses, and mixed-use developments from Canada&apos;s most trusted builders — before they sell out.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
            >
              Browse All Projects
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <a
              href="mailto:contact@preconstructpro.ca"
              className="inline-flex items-center justify-center border border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg backdrop-blur-sm"
            >
              Get VIP Access
            </a>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl">
            <div>
              <p className="text-3xl font-bold text-white">13</p>
              <p className="text-sm text-gray-400 mt-1">Active Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">6</p>
              <p className="text-sm text-gray-400 mt-1">Cities</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">9k+</p>
              <p className="text-sm text-gray-400 mt-1">Suites Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
