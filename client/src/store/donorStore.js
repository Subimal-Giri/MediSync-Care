import { create } from 'zustand';

export const useDonorStore = create((set) => ({
  profile: null,
  donations: [],
  setProfile: (profile) => set({ profile }),
  setDonations: (donations) => set({ donations }),
}));
