'use client';

import { useRemeshStore } from '@/store/remeshStore';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayFormat?: (value: number) => string;
  onChange: (value: number) => void;
}

const Slider = ({ label, value, min, max, step, displayFormat, onChange }: SliderProps) => {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-[13px] font-bold text-black uppercase">
        <span>{label}</span>
        <span className="font-mono text-black">
          {displayFormat ? displayFormat(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1 bg-gray-200 rounded-full appearance-none cursor-pointer accent-black"
      />
    </div>
  );
};

export const ParameterPanel = () => {
  const {
    targetQuads,
    adaptability,
    featureStrength,
    sharpness,
    evenness,
    setTargetQuads,
    setAdaptability,
    setFeatureStrength,
    setSharpness,
    setEvenness,
    resetParameters,
  } = useRemeshStore();

  return (
    <aside className="w-[320px] border-l border-gray-300 bg-white flex flex-col h-[calc(100vh-3.5rem-2rem)] sticky top-14 overflow-y-auto hidden lg:flex">
      <div className="p-6 border-b border-gray-300 bg-white sticky top-0 z-10">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-600 mb-1">
          Core Parameters
        </h2>
        <p className="text-sm font-bold text-black">Geometric Foundation</p>
      </div>

      <div className="flex-grow p-6 space-y-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <Slider
              label="Target Quads"
              value={targetQuads}
              min={100}
              max={50000}
              step={100}
              displayFormat={(v) => v.toLocaleString()}
              onChange={setTargetQuads}
            />
            <Slider
              label="Adaptability"
              value={adaptability}
              min={0}
              max={1}
              step={0.01}
              displayFormat={(v) => v.toFixed(2)}
              onChange={setAdaptability}
            />
          </div>

          <div className="h-px bg-gray-200" />

          <div className="space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-600">
              Field Optimization
            </h3>
            <Slider
              label="Feature Strength"
              value={featureStrength}
              min={0}
              max={1}
              step={0.01}
              displayFormat={(v) => v.toFixed(2)}
              onChange={setFeatureStrength}
            />
            <Slider
              label="Sharpness"
              value={sharpness}
              min={0}
              max={1}
              step={0.01}
              displayFormat={(v) => v.toFixed(2)}
              onChange={setSharpness}
            />
            <Slider
              label="Evenness"
              value={evenness}
              min={0}
              max={1}
              step={0.01}
              displayFormat={(v) => v.toFixed(2)}
              onChange={setEvenness}
            />
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-gray-300 bg-white mt-auto">
        <button
          onClick={resetParameters}
          className="w-full bg-black text-white py-3.5 text-xs font-bold uppercase tracking-[0.1em] hover:bg-gray-900 transition-all rounded-lg active:scale-[0.98]"
        >
          Initialize Remesh
        </button>
      </div>
    </aside>
  );
};
