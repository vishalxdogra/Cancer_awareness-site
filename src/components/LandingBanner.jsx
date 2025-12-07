import React from "react";

export default function LandingBannerCrazy() {
  return (
    <header className="relative overflow-hidden rounded-2xl p-6 md:p-10 lg:p-12 mb-8 shadow-2xl">
      {/* Decorative animated gradient background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(236,72,153,0.15), rgba(139,92,246,0.12) 30%, rgba(45,212,191,0.08) 70%)",
          backdropFilter: "blur(6px)",
        }}
      />

      {/* floating decorative SVG ribbon & orbs */}
      <svg
        aria-hidden="true"
        className="absolute right-4 top-4 w-36 h-36 opacity-80 animate-float-slow"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0" stopColor="#EC4899" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <path
          d="M10 50 C 20 10, 80 10, 90 50 C 80 90, 20 90, 10 50 Z"
          fill="url(#g1)"
          opacity="0.18"
        />
      </svg>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Text / CTA */}
        <div className="space-y-5">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-600 via-purple-600 to-teal-500 animate-gradient-x">
              Cancer Awareness & Support
            </span>
          </h1>

          <p className="text-gray-700 dark:text-black-200 max-w-xl text-lg md:text-xl">
            A small step today can mean a lot tomorrow. Learn, support, and find
            resources — volunteer, donate, or simply share awareness.
          </p>

          <div className="flex flex-wrap gap-3 items-center">
            <button
              className="relative z-10 inline-flex items-center gap-3 bg-pink-600 hover:bg-pink-700 text-white font-semibold px-5 py-3 rounded-full shadow-lg transform-gpu hover:-translate-y-0.5 transition"
              aria-label="Join support group"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse-slow" />
              Join Support
            </button>

            <a
              href="#contact"
              className="inline-block text-sm font-medium text-pink-600 hover:underline"
            >
              Contact & Support →
            </a>
          </div>

          {/* small ribbon label */}
          <div className="mt-3 inline-flex items-center gap-2 text-sm text-gray-600">
            <svg
              className="w-5 h-5 text-pink-500"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 3v18l6-4 6 4V3z"
                fill="currentColor"
                opacity="0.95"
              />
            </svg>
            <span>Community-driven — donations & volunteers welcome</span>
          </div>
        </div>

        {/* Image with parallax hover + subtle shadow */}
        <div className="relative">
          <figure
            className="rounded-xl overflow-hidden shadow-2xl transform-gpu transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl"
            aria-hidden="false"
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1722945689852-0bcf3669b894?q=80&w=2026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Support and care - stethoscope on bed (representative)"
              className="w-full h-56 md:h-64 lg:h-72 object-cover transition-transform duration-700 will-change-transform hover:scale-105"
              style={{ transformOrigin: "center center" }}
            />
            {/* animated overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.0), rgba(236,72,153,0.04))",
                mixBlendMode: "soft-light",
              }}
            />
          </figure>

          {/* floating CTA badge */}
          <div className="absolute left-4 -bottom-4 bg-white rounded-full px-4 py-2 shadow-lg border border-gray-100">
            <div className="text-xs text-gray-500">Get Involved</div>
            <div className="text-sm font-semibold text-pink-600">Volunteer • Donate</div>
          </div>
        </div>
      </div>

      {/* Inline custom keyframes & utility styles */}
      <style>{`
        /* subtle float */
        @keyframes float-slow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }

        /* slow pulse for small dot */
        @keyframes pulse-slow {
          0% { transform: scale(1); opacity:1 }
          50% { transform: scale(1.6); opacity:0.6 }
          100% { transform: scale(1); opacity:1 }
        }
        .animate-pulse-slow { animation: pulse-slow 2.4s ease-in-out infinite; }

        /* moving gradient text */
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 6s linear infinite;
        }

        /* small accessibility tweak for reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .animate-float-slow, .animate-pulse-slow, .animate-gradient-x, .transition { animation: none !important; transition: none !important; }
        }
      `}</style>
    </header>
  );
}