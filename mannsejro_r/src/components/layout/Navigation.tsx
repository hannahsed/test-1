'use client';

import { Box, Share2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const Navigation = () => (
  <nav className="h-14 border-b border-gray-300 bg-white flex items-center justify-between px-4 sm:px-6 sticky top-0 z-50">
    <div className="flex items-center gap-4 sm:gap-6">
      <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors" aria-label="Back to home">
        <ArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-widest">Back</span>
      </Link>
      <div className="w-px h-5 bg-gray-300 hidden sm:block" />
      <div className="flex items-center gap-2 group cursor-default">
        <Box className="w-5 h-5 text-black" />
        <span className="font-bold tracking-tight text-sm uppercase text-black">Mannsejro Web</span>
        <span className="font-mono text-[10px] bg-gray-100 px-1.5 py-0.5 rounded border border-gray-300 text-gray-800 ml-1 font-bold">v2.1</span>
      </div>
    </div>
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-800 mr-2 sm:mr-4 hidden md:block">
        Edit Mode
      </div>
      <button className="p-2 hover:bg-gray-100 rounded-md transition-colors text-gray-800" aria-label="Share">
        <Share2 className="w-4 h-4" />
      </button>
      <button className="bg-black text-white px-3 sm:px-4 py-1.5 text-xs font-semibold rounded-md transition-all hover:bg-gray-900 active:scale-95">
        Export GLB
      </button>
    </div>
  </nav>
);
