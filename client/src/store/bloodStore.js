import { create } from 'zustand';

export const useBloodStore = create((set) => ({
  inventory: [],
  setInventory: (inventory) => set({ inventory }),
}));
