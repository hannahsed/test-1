export const StatusBar = () => (
  <footer className="h-8 bg-black border-t border-gray-800 px-4 flex items-center gap-4 sm:gap-8 z-50 overflow-x-auto text-white min-w-0">
    <div className="flex items-center gap-2 text-[11px] font-mono text-white font-bold shrink-0">
      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.5)]" />
      WASM ENGINE: READY
    </div>
    <div className="text-[11px] font-mono text-white uppercase font-bold shrink-0">
      Mode: Deterministic
    </div>
    <div className="text-[11px] font-mono text-white uppercase font-bold shrink-0">
      Euler Tracking (χ): 2
    </div>
    <div className="text-[11px] font-mono text-white uppercase font-bold ml-auto shrink-0">
      MEM: 124MB / 4GB (WASM)
    </div>
  </footer>
);
