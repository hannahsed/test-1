'use client';

import { Navigation } from '@/components/layout/Navigation';
import { Toolbar } from '@/components/layout/Toolbar';
import { StatusBar } from '@/components/layout/StatusBar';
import { ParameterPanel } from '@/components/ui/ParameterPanel';

export default function WorkspacePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-black selection:text-white overflow-hidden uppercase font-sans">
      <Navigation />

      <main className="flex flex-grow overflow-hidden">
        {/* Workspace Center / Viewer */}
        <section className="flex-grow relative bg-gray-100 flex items-center justify-center p-4 sm:p-8">
          <Toolbar />

          {/* Viewport Area */}
          <div className="w-full h-full border-2 border-gray-300 rounded-lg bg-white flex items-center justify-center relative overflow-hidden shadow-sm">
            {/* Grid Pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            <div className="text-center z-10 space-y-6 px-4">
              <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center bg-gray-50/50 backdrop-blur-sm">
                <div className="text-[11px] font-mono text-black font-bold uppercase leading-relaxed text-center">
                  [ Deterministic ]
                  <br />
                  Geometry Viewport
                  <br />
                  <span className="text-[9px] text-gray-500 mt-4 block">
                    Waiting for Input...
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest hidden sm:block">
                Drop .obj / .glb / .stl to begin
              </p>
            </div>

            {/* Viewport Info Overlay */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 flex gap-4 sm:gap-6 text-[10px] font-mono text-black font-bold uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-black shadow-[0_0_4px_rgba(0,0,0,0.5)]" />
                <span className="hidden sm:inline">Renderer: WebGL 2.0</span>
                <span className="sm:hidden">WebGL 2.0</span>
              </div>
              <div className="flex items-center gap-2">
                <span>χ-Euler: 2</span>
              </div>
            </div>

            {/* Top-right info */}
            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest">
              No Geometry Loaded
            </div>
          </div>
        </section>

        <ParameterPanel />
      </main>

      <StatusBar />
    </div>
  );
}
