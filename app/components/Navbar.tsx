"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-gray-900 font-semibold text-lg tracking-tight">
              Preconstruct<span className="text-emerald-600">Pro</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors">
              Home
            </Link>
            <Link href="/projects" className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors">
              Projects
            </Link>
            <Link href="/projects?city=Toronto" className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors">
              Toronto
            </Link>
            <Link href="/projects?city=Burnaby" className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors">
              Vancouver / BC
            </Link>
            <Link href="/projects?type=Townhouse" className="text-gray-600 hover:text-emerald-600 text-sm font-medium transition-colors">
              Townhouses
            </Link>
            <a
              href="mailto:contact@preconstructpro.ca"
              className="bg-emerald-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              Register Interest
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-600 hover:text-gray-900"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link href="/" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-emerald-600 font-medium">Home</Link>
          <Link href="/projects" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-emerald-600 font-medium">All Projects</Link>
          <Link href="/projects?city=Toronto" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-emerald-600 font-medium">Toronto</Link>
          <Link href="/projects?city=Burnaby" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-emerald-600 font-medium">Vancouver / BC</Link>
          <Link href="/projects?type=Townhouse" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-emerald-600 font-medium">Townhouses</Link>
          <a
            href="mailto:contact@preconstructpro.ca"
            className="block bg-emerald-600 text-white px-4 py-2 rounded-md text-sm font-medium text-center hover:bg-emerald-700 transition-colors"
          >
            Register Interest
          </a>
        </div>
      )}
    </nav>
  );
}
