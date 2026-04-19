'use client';

import { useState } from 'react';

type ViewMode = 'wireframe' | 'solid' | 'uv';

export const Toolbar = () => {
  const [activeMode, setActiveMode] = useState<ViewMode>('wireframe');

  const modes: { key: ViewMode; label: string }[] = [
    { key: 'wireframe', label: 'Wireframe' },
    { key: 'solid', label: 'Solid' },
    { key: 'uv', label: 'UV Check' },
  ];

  return (
    <div className="absolute left-4 sm:left-6 top-4 sm:top-6 flex gap-2 z-20">
      {modes.map((mode) => (
        <button
          key={mode.key}
          onClick={() => setActiveMode(mode.key)}
          className={`px-3 sm:px-4 py-2 rounded-md text-xs font-bold uppercase transition-all shadow-sm ${
            activeMode === mode.key
              ? 'bg-black text-white border border-black'
              : 'bg-white border border-gray-300 text-black hover:bg-gray-100'
          }`}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
};
