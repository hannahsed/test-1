import { create } from 'zustand';

export interface RemeshState {
  targetQuads: number;
  adaptability: number;
  featureStrength: number;
  sharpness: number;
  evenness: number;
  setTargetQuads: (value: number) => void;
  setAdaptability: (value: number) => void;
  setFeatureStrength: (value: number) => void;
  setSharpness: (value: number) => void;
  setEvenness: (value: number) => void;
  resetParameters: () => void;
}

const DEFAULT_STATE = {
  targetQuads: 5000,
  adaptability: 0.5,
  featureStrength: 0.75,
  sharpness: 0.8,
  evenness: 0.62,
};

export const useRemeshStore = create<RemeshState>((set) => ({
  ...DEFAULT_STATE,
  setTargetQuads: (value) => set({ targetQuads: value }),
  setAdaptability: (value) => set({ adaptability: value }),
  setFeatureStrength: (value) => set({ featureStrength: value }),
  setSharpness: (value) => set({ sharpness: value }),
  setEvenness: (value) => set({ evenness: value }),
  resetParameters: () => set(DEFAULT_STATE),
}));
