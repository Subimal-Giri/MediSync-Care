import { create } from 'zustand';

export const useRequestStore = create((set) => ({
  bloodRequests: [],
  bedRequests: [],
  setBloodRequests: (bloodRequests) => set({ bloodRequests }),
  setBedRequests: (bedRequests) => set({ bedRequests }),
}));
