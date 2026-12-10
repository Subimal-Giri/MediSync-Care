import { create } from 'zustand';

export const useReceiverStore = create((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
}));
