import { create } from "zustand";

interface GameState {
  honey: number;
  flowers: number;
  waterPlant: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  honey: 0,
  flowers: 0,
  waterPlant: () =>
    set((state) => ({ flowers: state.flowers + 1 }))
}));
