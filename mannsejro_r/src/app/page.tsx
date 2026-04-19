import Link from 'next/link';
import {
  Box,
  ArrowRight,
  Cpu,
  Eye,
  Grid3X3,
  Zap,
  Shield,
  Monitor,
} from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'WASM-Powered',
    description:
      'Native C++ computational geometry compiled to WebAssembly runs entirely in the browser. Zero server dependency.',
  },
  {
    icon: Shield,
    title: 'Deterministic',
    description:
      'Identical input always produces identical output. No randomness, no iteration — pure mathematical construction.',
  },
  {
    icon: Eye,
    title: 'Real-Time 3D Viewport',
    description:
      'WebGL 2.0 renderer with wireframe, solid shading, and UV check modes. Orbit, pan, and zoom with precision.',
  },
  {
    icon: Grid3X3,
    title: 'Quad-Dominant',
    description:
      'Produces pure quad meshes with controlled irregularity. Topology-aware field optimization ensures manifold output.',
  },
  {
    icon: Zap,
    title: 'Instant Feedback',
    description:
      'Parameter changes reflect in real-time via Zustand state management. No round-trips, no compilation delay.',
  },
  {
    icon: Monitor,
    title: 'Browser-Native',
    description:
      'Runs in any modern browser. No installation, no plugins, no desktop application. Open and mesh.',
  },
];

const stats = [
  { value: '< 2s', label: 'Remesh time (10k faces)' },
  { value: '0', label: 'Non-manifold artifacts' },
  { value: '100%', label: 'Quad-only topology' },
  { value: '∞', label: 'Euler characteristic (χ)' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="h-14 border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-50 bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Box className="w-5 h-5 text-black" />
          <span className="font-bold tracking-tight text-sm uppercase text-black">
            Mannsejro Web
          </span>
          <span className="font-mono text-[10px] bg-gray-100 px-1.5 py-0.5 rounded border border-gray-300 text-gray-600 ml-1 font-bold">
            v2.1
          </span>
        </div>
        <Link
          href="/workspace"
          className="bg-black text-white px-4 py-1.5 text-xs font-semibold rounded-md transition-all hover:bg-gray-900 active:scale-95 flex items-center gap-2"
        >
          Launch Workspace
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="flex-grow flex flex-col items-center justify-center px-6 py-16 sm:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 bg-gray-50 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-600">
              Week 1 — Foundation
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-black mb-6 leading-[1.1]">
            Deterministic
            <br />
            <span className="text-gray-400">Quad Remeshing</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Browser-native, deterministic quad remeshing platform for manifold
            geometry. Pure mathematical foundation — no randomness, no
            approximation, no compromise.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/workspace"
              className="group bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] rounded-lg transition-all hover:bg-gray-900 active:scale-[0.98] flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              Launch Workspace
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#features"
              className="px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] rounded-lg border border-gray-300 text-black hover:bg-gray-50 transition-all w-full sm:w-auto text-center"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Viewport Preview */}
        <div className="w-full max-w-4xl mx-auto mt-16 sm:mt-20">
          <div className="border-2 border-gray-200 rounded-xl bg-gray-50 p-1 shadow-sm">
            <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
              {/* Mock Toolbar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-gray-200" />
                  <div className="w-3 h-3 rounded-full bg-gray-200" />
                  <div className="w-3 h-3 rounded-full bg-gray-200" />
                </div>
                <div className="flex-1 flex justify-center gap-2">
                  <span className="px-3 py-1 bg-black text-white text-[10px] font-bold uppercase rounded">
                    Wireframe
                  </span>
                  <span className="px-3 py-1 border border-gray-200 text-[10px] font-bold uppercase rounded text-gray-500">
                    Solid
                  </span>
                  <span className="px-3 py-1 border border-gray-200 text-[10px] font-bold uppercase rounded text-gray-500">
                    UV Check
                  </span>
                </div>
              </div>
              {/* Mock Viewport */}
              <div className="relative aspect-[16/9] bg-white flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-[0.04] pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
                {/* Decorative wireframe mesh illustration */}
                <div className="relative z-10 w-48 h-48 sm:w-64 sm:h-64">
                  <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  >
                    {/* Grid of quads to suggest quad mesh */}
                    {Array.from({ length: 9 }, (_, row) =>
                      Array.from({ length: 9 }, (_, col) => (
                        <rect
                          key={`${row}-${col}`}
                          x={20 + col * 18}
                          y={20 + row * 18}
                          width={18}
                          height={18}
                          rx="0.5"
                        />
                      ))
                    )}
                    {/* Center highlight */}
                    <rect
                      x={72}
                      y={72}
                      width={56}
                      height={56}
                      rx="1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-gray-400"
                    />
                    {/* Diagonal feature lines */}
                    <line x1="0" y1="0" x2="200" y2="200" strokeWidth="0.3" className="text-gray-200" />
                    <line x1="200" y1="0" x2="0" y2="200" strokeWidth="0.3" className="text-gray-200" />
                  </svg>
                </div>
                {/* Viewport info */}
                <div className="absolute bottom-4 left-4 flex gap-4 text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest">
                  <span>WebGL 2.0</span>
                  <span>χ-Euler: 2</span>
                </div>
                <div className="absolute top-4 right-4 text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest">
                  Deterministic Geometry
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="w-full max-w-4xl mx-auto mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center py-6 px-4 border border-gray-100 rounded-lg bg-white"
            >
              <div className="text-2xl sm:text-3xl font-bold font-mono text-black">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-widest text-gray-500 mt-2 font-bold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-gray-100 py-20 sm:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">
              Architecture
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-black">
              Built for Precision
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group p-6 sm:p-8 border border-gray-200 rounded-xl hover:border-gray-400 transition-colors bg-white"
              >
                <feature.icon className="w-8 h-8 text-black mb-4" strokeWidth={1.5} />
                <h4 className="text-base font-bold text-black mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Footer */}
      <footer className="border-t border-gray-100 py-12 px-6 bg-white mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Box className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Mannsejro Web
            </span>
          </div>
          <div className="text-[11px] text-gray-400 font-mono">
            Pure mathematical foundation for manifold quad meshes
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono text-gray-400 uppercase">
            <span>Next.js 16</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>WASM</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>WebGL 2.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
