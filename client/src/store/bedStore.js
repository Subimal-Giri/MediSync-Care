import { create } from 'zustand';

export const useBedStore = create((set, get) => ({
  beds: [],
  setBeds: (beds) => set({ beds }),
  upsertBed: (bed) =>
    set({
      beds: get().beds.some((b) => b._id === bed._id || b.bedId === bed.bedId)
        ? get().beds.map((b) => (b._id === bed._id ? { ...b, ...bed } : b))
        : [...get().beds, bed],
    }),
}));
